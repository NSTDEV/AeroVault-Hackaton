import type { UTxO } from "@meshsdk/core";

type IndexedInput = {
  address?: string;
  tx_hash: string;
  output_index: number;
  amount: UTxO["output"]["amount"];
  reference_script_hash?: string | null;
  data_hash?: string | null;
  inline_datum?: string | null;
};

export async function indexedRows(response: Response): Promise<IndexedInput[]> {
  if (response.status === 404) return [];
  if ([401, 403].includes(response.status)) throw new Error("blockfrostCredentials");
  if (response.status === 429) throw new Error("blockfrostBusy");
  if (!response.ok) throw new Error("blockfrostUnavailable");
  return await response.json() as IndexedInput[];
}

export async function fetchSpendableWalletInputs(
  requested: UTxO[],
  get: (path: string) => Promise<Response>,
): Promise<UTxO[]> {
  const pending = new Map<string, Set<string>>();
  for (const { input, output } of requested) {
    if (output.scriptHash || output.scriptRef) continue;
    const refs = pending.get(output.address) ?? new Set<string>();
    refs.add(`${input.txHash}#${input.outputIndex}`);
    pending.set(output.address, refs);
  }

  const pageSize = 100;
  const spendable: UTxO[] = [];
  for (const [address, refs] of pending) {
    for (let page = 1; refs.size; page++) {
      const response = await get(`addresses/${encodeURIComponent(address)}/utxos?page=${page}&count=${pageSize}&order=desc`);
      const rows = await indexedRows(response);
      for (const row of rows) {
        if (!refs.delete(`${row.tx_hash}#${row.output_index}`) || row.reference_script_hash) continue;
        spendable.push({
          input: { txHash: row.tx_hash, outputIndex: row.output_index },
          output: {
            address,
            amount: row.amount,
            dataHash: row.data_hash ?? undefined,
            plutusData: row.inline_datum ?? undefined,
          },
        });
      }
      if (rows.length < pageSize) break;
    }
  }
  return spendable;
}
