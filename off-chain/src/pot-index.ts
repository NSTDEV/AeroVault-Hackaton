import { deserializeAddress, type UTxO } from "@meshsdk/core";
import { indexedRows } from "./wallet-inputs.js";

type IndexedPot = { unit: string; policyId: string };

export function holdsPotMarker(
  pot: IndexedPot,
  address: string | undefined,
  amount: UTxO["output"]["amount"],
) {
  if (!address || !amount.some(({ unit, quantity }) => unit === pot.unit && quantity === "1")) return false;
  try {
    return deserializeAddress(address).scriptHash === pot.policyId;
  } catch {
    return false;
  }
}

export async function indexedPot(
  get: (path: string) => Promise<Response>,
  pot: IndexedPot,
): Promise<UTxO | undefined> {
  const rows = await indexedRows(await get(`assets/${pot.unit}/utxos`));
  for (const row of rows) {
    if (!row.address || !holdsPotMarker(pot, row.address, row.amount)) continue;
    return {
      input: { txHash: row.tx_hash, outputIndex: row.output_index },
      output: {
        address: row.address,
        amount: row.amount,
        dataHash: row.data_hash ?? undefined,
        plutusData: row.inline_datum ?? undefined,
      },
    };
  }
  return undefined;
}
