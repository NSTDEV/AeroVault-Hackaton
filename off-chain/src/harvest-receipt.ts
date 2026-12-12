import { holdsPotMarker } from "./pot-index.js";

type AssetHistory = { action: string; amount: string; tx_hash: string };
type Transaction = { valid_contract?: boolean; block_time?: number };
type TransactionInput = {
  address: string;
  collateral?: boolean;
  reference?: boolean;
  amount: { unit: string; quantity: string }[];
};

export type HarvestReceipt = { hash: string; balance: number; time: number | null };

async function read<T>(get: (path: string) => Promise<Response>, path: string): Promise<T | null> {
  const response = await get(path);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(response.status === 429 ? "blockfrostBusy" : "blockfrostUnavailable");
  return await response.json() as T;
}

export async function harvestReceipt(
  get: (path: string) => Promise<Response>,
  pot: { unit: string; policyId: string },
  confirmedHash?: string,
): Promise<HarvestReceipt | null> {
  let hash = confirmedHash;
  if (!hash) {
    const history = await read<AssetHistory[]>(get, `assets/${pot.unit}/history?order=desc&count=1`);
    const entry = history?.[0];
    if (entry?.action !== "burned" || entry.amount !== "1") return null;
    hash = entry.tx_hash;
  }
  if (!/^[a-f\d]{64}$/.test(hash)) return null;
  const [transaction, outputs] = await Promise.all([
    read<Transaction>(get, `txs/${hash}`),
    read<{ inputs: TransactionInput[]; outputs: TransactionInput[] }>(get, `txs/${hash}/utxos`),
  ]);
  if (!transaction || transaction.valid_contract === false || !outputs) return null;
  if (outputs.outputs.some((output) => output.amount.some(({ unit }) => unit === pot.unit))) return null;
  const consumed = outputs.inputs.find((input) => !input.collateral && !input.reference &&
    holdsPotMarker(pot, input.address, input.amount));
  const balance = Number(consumed?.amount.find(({ unit }) => unit === "lovelace")?.quantity);
  if (!Number.isSafeInteger(balance) || balance <= 0) return null;
  return { hash, balance, time: transaction.block_time ?? null };
}
