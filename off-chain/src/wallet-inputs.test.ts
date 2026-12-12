import { expect, it, vi } from "vitest";
import type { UTxO } from "@meshsdk/core";
import { fetchSpendableWalletInputs } from "./wallet-inputs.js";

const amount = [{ unit: "lovelace", quantity: "20000000" }];

function input(txHash: string, outputIndex: number, scriptHash?: string): UTxO {
  return { input: { txHash, outputIndex }, output: { address: "addr_test1_fixture", amount, scriptHash } };
}

it("keeps the indexed change even when planting added a reference script at the same address", async () => {
  const change = input("aa".repeat(32), 2);
  const ref = input(change.input.txHash, 1, "cc".repeat(28));
  const spent = input("bb".repeat(32), 0);
  const get = vi.fn(async () => Response.json([
    { tx_hash: ref.input.txHash, output_index: 1, reference_script_hash: ref.output.scriptHash, amount },
    { tx_hash: change.input.txHash, output_index: 2, amount },
  ]));

  expect(await fetchSpendableWalletInputs([spent, ref, change], get)).toEqual([change]);
  expect(get).toHaveBeenCalledTimes(1);
  expect(get).toHaveBeenCalledWith("addresses/addr_test1_fixture/utxos?page=1&count=100&order=desc");
});

it("reports provider errors separately from an address with no indexed funds", async () => {
  const wallet = [input("aa".repeat(32), 2)];
  await expect(fetchSpendableWalletInputs(wallet, async () => new Response(null, { status: 403 })))
    .rejects.toThrow("blockfrostCredentials");
  await expect(fetchSpendableWalletInputs(wallet, async () => new Response(null, { status: 429 })))
    .rejects.toThrow("blockfrostBusy");
  await expect(fetchSpendableWalletInputs(wallet, async () => new Response(null, { status: 404 })))
    .resolves.toEqual([]);
});
