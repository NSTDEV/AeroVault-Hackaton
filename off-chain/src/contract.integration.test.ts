import { existsSync } from "node:fs";

import { config as loadDotenv } from "dotenv";
import { MeshWallet, YaciProvider } from "@meshsdk/core";
import { describe, expect, it } from "vitest";

import { GiftCardContract, hasBundledBlueprint } from "./contract.js";
import { resolveNetwork } from "./node.js";

// End-to-end integration test: a full mint→lock→redeem round-trip against a
// real local devnet (Yaci DevKit). It is gated so it runs ONLY when a devnet is
// available and the on-chain blueprint has been built:
//
//   • INDEXER_URL — written to ../.env by `just -f test/Justfile dev`, or
//     exported by the testing component's ephemeral `just test`.
//   • a bundled blueprint — produced by the on-chain `just build`.
//
// Otherwise it skips, so `just test` stays green with no devnet. This file ends
// in `.test.ts`, so it is excluded from the library build (tsconfig) and never
// reaches the importable package — only the unit-tested `contract.ts` does.

for (const path of ["../.env", ".env.local", ".env"]) {
  if (existsSync(path)) loadDotenv({ path, override: false });
}

const indexerUrl = (process.env.INDEXER_URL ?? "").trim();
const adminUrl = (process.env.YACI_ADMIN_URL ?? "http://localhost:10000").trim();
const canRun = indexerUrl !== "" && hasBundledBlueprint();

// When set (by the end-to-end CI smoke test), a skip is a failure — but only
// once a devnet is actually live (INDEXER_URL set). The top-level `just test`
// also runs this suite standalone with no devnet (blank INDEXER_URL) before the
// devnet phase; that skip is expected and must stay green. So strict mode fails
// only when the devnet is up yet the round-trip still can't run (e.g. the
// on-chain blueprint wasn't bundled) — a real, actionable breakage.
const requireDevnet = (process.env.CARDANO_INIT_REQUIRE_DEVNET ?? "").trim() !== "";

if (requireDevnet && indexerUrl !== "" && !hasBundledBlueprint()) {
  describe("GiftCard round-trip on a Yaci devnet", () => {
    it("must run under CARDANO_INIT_REQUIRE_DEVNET (devnet is live)", () => {
      throw new Error(
        "Devnet is live but no bundled blueprint — build the on-chain component first.",
      );
    });
  });
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Poll `fn` until `ok(result)` or we run out of tries. */
async function poll<T>(
  fn: () => Promise<T>,
  ok: (v: T) => boolean,
  tries = 60,
  ms = 1000,
): Promise<T> {
  let last!: T;
  for (let i = 0; i < tries; i++) {
    last = await fn();
    if (ok(last)) return last;
    await wait(ms);
  }
  throw new Error("timed out waiting for the devnet to reach the expected state");
}

/**
 * Wait until a submitted tx is on-chain (its outputs are queryable). The
 * indexer returns 404 for a not-yet-included tx, so tolerate errors and retry.
 */
async function confirmed(
  provider: YaciProvider,
  txHash: string,
  tries = 60,
  ms = 1000,
): Promise<void> {
  for (let i = 0; i < tries; i++) {
    try {
      const utxos = await provider.fetchUTxOs(txHash);
      if (utxos.length > 0) return;
    } catch {
      // not indexed yet — keep waiting
    }
    await wait(ms);
  }
  throw new Error(`tx ${txHash} was not confirmed on the devnet in time`);
}

async function fundWallet(provider: YaciProvider, address: string, amounts: number[]) {
  const endpoint = `${adminUrl.replace(/\/$/, "")}/local-cluster/api/addresses/topup`;
  for (const adaAmount of amounts) {
    const isFunded = async () => (await provider.fetchAddressUTxOs(address)).some((utxo) =>
      utxo.output.amount.some(({ unit, quantity }) =>
        unit === "lovelace" && quantity === String(adaAmount * 1_000_000),
      ),
    );

    for (let attempt = 1; ; attempt++) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, adaAmount }),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.text();
      if (response.ok) break;
      if (response.status !== 500 || attempt === 3) {
        throw new Error(`Yaci faucet: ${adaAmount} ADA top-up failed (HTTP ${response.status}): ${result}`);
      }
      await wait(2_000 * attempt);
      if (await isFunded()) break;
    }

    // Wait for this output before asking the faucet to spend again.
    await poll(isFunded, Boolean);
  }
}

(canRun ? describe : describe.skip)("GiftCard round-trip on a Yaci devnet", () => {
  it("mints + locks a gift card, then redeems it", async () => {
    const provider = new YaciProvider(indexerUrl, adminUrl);

    // A fresh throwaway wallet — no seed phrase needed, the devnet faucet funds
    // it. (brew() returns the mnemonic words; tolerate string or string[].)
    const brewed = MeshWallet.brew();
    const words = Array.isArray(brewed) ? brewed : String(brewed).split(" ");
    const wallet = new MeshWallet({
      networkId: 0,
      fetcher: provider,
      submitter: provider,
      key: { type: "mnemonic", words },
    });
    await wallet.init();
    const address = await wallet.getChangeAddress();

    // Fund from the faucet: a small UTxO usable as collateral + a large one to
    // spend. NOTE: Yaci's topup amount is in ADA, not lovelace. Wait until both
    // UTxOs are indexed before building a transaction.
    await fundWallet(provider, address, [10, 10000]);

    const network = await resolveNetwork(
      {
        network: "preview",
        networkId: 0,
        provider: { kind: "yaci", url: indexerUrl, adminUrl },
        mnemonic: words,
      },
      provider,
    );
    const contract = new GiftCardContract({ provider, network, wallet });

    // Create: mint a unique token and lock 5 ADA at the redeem script address.
    const create = await contract.createGiftCard("IntegrationGift", {
      lovelace: 5_000_000n,
    });
    await create.sign();
    await create.submit();
    await confirmed(provider, create.txHash);

    const giftUtxo = await contract.getGiftCardUtxo(create.txHash);
    expect(giftUtxo, "the create tx should produce a gift-card UTxO").toBeDefined();

    // Redeem: burn the token and release the locked assets back to the wallet.
    const redeem = await contract.redeemGiftCard(giftUtxo!);
    await redeem.sign();
    await redeem.submit();
    await confirmed(provider, redeem.txHash);
    expect(redeem.txHash).toMatch(/^[0-9a-f]{64}$/);
  }, 180_000);
});

(canRun ? describe : describe.skip)("AeroGarden on Yaci", () => {
  it("plants, funds and harvests a shared pot using two wallets", async () => {
    const garden = await import("./purchase.js");
    const provider = new YaciProvider(indexerUrl, adminUrl);
    const newWallet = async () => {
      const words = MeshWallet.brew() as string[];
      const wallet = new MeshWallet({
        networkId: 0, fetcher: provider, submitter: provider,
        key: { type: "mnemonic", words },
      });
      await wallet.init();
      const changeAddress = await wallet.getChangeAddress();
      await fundWallet(provider, changeAddress, [10, 50]);
      const payer = async () => ({
        changeAddress, utxos: await provider.fetchAddressUTxOs(changeAddress),
      });
      return { wallet, words, changeAddress, payer };
    };
    const owner = await newWallet();
    const guest = await newWallet();
    const network = await resolveNetwork({
      network: "preview", networkId: 0, mnemonic: owner.words,
      provider: { kind: "yaci", url: indexerUrl, adminUrl },
    }, provider);
    const ownerFunds = await owner.payer();
    const seed = ownerFunds.utxos.find((utxo) => garden.balanceOf(utxo) > 5_000_000n)!.input;
    const pot = garden.potFor({
      owner: garden.paymentAddress(owner.changeAddress).keyHash,
      kind: "shared", goal: 10_000_000, seed,
    });
    async function submit(tx: Awaited<ReturnType<typeof garden.buildPlant>>, wallet: MeshWallet) {
      const signed = await wallet.signTx(tx.tx, true, true);
      await provider.submitTx(signed);
      await confirmed(provider, tx.txHash);
    }
    const opened = await garden.buildPlant(provider, network, pot, ownerFunds, 5_000_000n);
    await submit(opened, owner.wallet);
    const planted = await poll(() => garden.currentPot(provider, pot),
      (utxo) => Boolean(utxo && garden.balanceOf(utxo) === 5_000_000n));

    const watered = await garden.buildTopUp(provider, network, pot, await guest.payer(), planted!, 5_000_000n);
    await submit(watered, guest.wallet);
    const grown = await poll(() => garden.currentPot(provider, pot),
      (utxo) => Boolean(utxo && garden.balanceOf(utxo) === 10_000_000n));

    const harvested = await garden.buildHarvest(provider, network, pot, await owner.payer(), grown!);
    await submit(harvested, owner.wallet);
    await poll(() => garden.currentPot(provider, pot), (utxo) => !utxo);
    const outputs = await provider.fetchUTxOs(harvested.txHash);
    expect(outputs.some((utxo) =>
      utxo.output.address === owner.changeAddress && garden.balanceOf(utxo) === 10_000_000n,
    )).toBe(true);
  }, 180_000);
});
