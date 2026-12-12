import {
  applyParamsToScript,
  builtinByteString,
  deserializeAddress,
  guard,
  mConStr0,
  mConStr1,
  mConStr2,
  mint,
  output,
  outputReference,
  resolvePlutusScriptAddress,
  resolveScriptHash,
  spend,
  stringToHex,
  TxBuilder,
  type IFetcher,
  type NetworkInput,
  type UTxO,
} from "@meshsdk/core";
import { Address } from "@meshsdk/core-cst";
import { bundledBlueprint, findValidator } from "./contract.js";

export const kinds = ["permanent", "nursery", "shared"] as const;
const marker = stringToHex("AEROGARDEN");
const version = "V3" as const;
const datum = { type: "inline", data: mConStr0([]) } as const;
export type PotConfig = {
  owner: string;
  goal: number;
  kind: (typeof kinds)[number];
  seed: { txHash: string; outputIndex: number };
};
export type Payer = { changeAddress: string; utxos: UTxO[] };

export function paymentAddress(value: string) {
  if (typeof value !== "string" || value.length > 200) throw new Error("Invalid wallet address.");
  const address = Address.fromString(value);
  if (!address || address.getNetworkId() !== 0) throw new Error("Use a Cardano testnet address.");
  const normalized = address.toBech32();
  const { pubKeyHash } = deserializeAddress(normalized);
  if (!pubKeyHash) throw new Error("Use an address controlled by a payment key.");
  return { address: normalized, keyHash: pubKeyHash };
}

export function parseAda(input: unknown) {
  if (typeof input !== "string" || !/^(?:0|[1-9]\d{0,5})(?:\.\d{1,4})?$/.test(input)) {
    throw new Error("amountPrecision");
  }
  const [whole, fraction = ""] = input.split(".");
  return Number(whole) * 1_000_000 + Number(fraction.padEnd(6, "0"));
}

export function readPot(value: unknown): PotConfig {
  const cfg = value as Partial<PotConfig> | null;
  if (!cfg || typeof cfg !== "object" || typeof cfg.owner !== "string" ||
      !/^[a-f\d]{56}$/.test(cfg.owner) ||
      typeof cfg.goal !== "number" || !Number.isSafeInteger(cfg.goal) ||
      cfg.goal < 2_000_000 || cfg.goal > 999_999_999_999 ||
      !cfg.kind || !kinds.includes(cfg.kind) ||
      !cfg.seed || typeof cfg.seed.txHash !== "string" ||
      !/^[a-f\d]{64}$/.test(cfg.seed.txHash) ||
      !Number.isSafeInteger(cfg.seed.outputIndex) || cfg.seed.outputIndex < 0 ||
      cfg.seed.outputIndex > 65535) {
    throw new Error("Invalid pot link.");
  }
  return { owner: cfg.owner, goal: cfg.goal, kind: cfg.kind, seed: {
    txHash: cfg.seed.txHash, outputIndex: cfg.seed.outputIndex,
  } };
}

export function potFor(config: PotConfig) {
  if (!bundledBlueprint) throw new Error("Run just build-on-chain first.");
  const mintCode = findValidator(bundledBlueprint, "garden.mint");
  const spendCode = findValidator(bundledBlueprint, "garden.spend");
  if (mintCode !== spendCode) throw new Error("The two Garden handlers must share the same script.");
  const code = applyParamsToScript(mintCode, [
    builtinByteString(config.owner),
    { int: BigInt(config.goal) },
    { int: BigInt(kinds.indexOf(config.kind)) },
    outputReference(config.seed.txHash, config.seed.outputIndex),
  ], "JSON");
  const script = { code, version };
  const policyId = resolveScriptHash(code, version);
  return {
    config, script, policyId, address: resolvePlutusScriptAddress(script, 0),
    unit: policyId + marker,
  };
}
type Pot = ReturnType<typeof potFor>;

export function balanceOf(input: UTxO) {
  return BigInt(input.output.amount.find(({ unit }) => unit === "lovelace")?.quantity ?? "0");
}

export async function currentPot(provider: IFetcher, pot: Pot) {
  const utxos = await provider.fetchAddressUTxOs(pot.address, pot.unit);
  return utxos.find((input) => input.output.amount.some(({ unit, quantity }) =>
    unit === pot.unit && quantity === "1",
  ));
}

export function buildPlant(
  provider: IFetcher, network: NetworkInput, pot: Pot, payer: Payer, initial: bigint,
) {
  const seed = payer.utxos.find(({ input }) =>
    input.txHash === pot.config.seed.txHash && input.outputIndex === pot.config.seed.outputIndex,
  );
  if (!seed || initial < 2_000_000n) throw new Error("A new pot needs at least 2 tADA.");
  return new TxBuilder({ network, provider }).build([
    guard.pubKey({ keyHash: pot.config.owner }),
    spend.pubKey({ utxo: seed }),
    mint.plutus({ script: pot.script, redeemer: { data: mConStr0([]) }, assets: { [marker]: 1n } }),
    output({ address: pot.address, value: { lovelace: initial, [pot.unit]: 1n }, datum }),
    output({ address: payer.changeAddress, value: {}, scriptRef: pot.script }),
  ], { payer });
}

export function buildTopUp(
  provider: IFetcher, network: NetworkInput, pot: Pot, payer: Payer, prev: UTxO, amount: bigint,
) {
  if (amount <= 0n) throw new Error("Enter a deposit above zero.");
  const ownerGuard = pot.config.kind === "shared" ? [] : [guard.pubKey({ keyHash: pot.config.owner })];
  return new TxBuilder({ network, provider }).build([
    ...ownerGuard,
    spend.plutus({ utxo: prev, script: pot.script, redeemer: { data: mConStr1([]) } }),
    output({ address: pot.address, value: { lovelace: balanceOf(prev) + amount, [pot.unit]: 1n }, datum }),
  ], { payer });
}

export function buildHarvest(
  provider: IFetcher, network: NetworkInput, pot: Pot, payer: Payer, prev: UTxO,
) {
  return new TxBuilder({ network, provider }).build([
    guard.pubKey({ keyHash: pot.config.owner }),
    spend.plutus({ utxo: prev, script: pot.script, redeemer: { data: mConStr2([]) } }),
    mint.plutus({ script: pot.script, redeemer: { data: mConStr2([]) }, assets: { [marker]: -1n } }),
    output({
      address: payer.changeAddress,
      value: { lovelace: balanceOf(prev) },
      datum: { type: "inline", data: mConStr0([prev.input.txHash, prev.input.outputIndex]) },
    }),
  ], { payer });
}
