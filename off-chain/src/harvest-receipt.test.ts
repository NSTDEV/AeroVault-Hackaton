import { expect, it } from "vitest";
import { scriptAddress, serializeAddressObj } from "@meshsdk/core";
import { harvestReceipt } from "./harvest-receipt.js";

const pot = { policyId: "ab".repeat(28), unit: "marker-unit" };
const stakedAddress = serializeAddressObj(scriptAddress(pot.policyId, "cd".repeat(28)), 0);
const hash = "ab".repeat(32);

it("recovers the actual amount of a previously harvested pot", async () => {
  const txInput = {
    address: stakedAddress,
    amount: [{ unit: pot.unit, quantity: "1" }, { unit: "lovelace", quantity: "10123400" }],
  };
  const responses: Record<string, unknown> = {
    [`assets/${pot.unit}/history?order=desc&count=1`]: [{ action: "burned", amount: "1", tx_hash: hash }],
    [`txs/${hash}`]: { valid_contract: true, block_time: 1780000000 },
    [`txs/${hash}/utxos`]: { inputs: [txInput], outputs: [] },
  };
  const get = async (path: string) => Response.json(responses[path]);
  expect(await harvestReceipt(get, pot)).toEqual({ hash, balance: 10123400, time: 1780000000 });
  responses[`txs/${hash}`] = { valid_contract: false };
  expect(await harvestReceipt(get, pot)).toBeNull();
  responses[`txs/${hash}`] = { valid_contract: true };
  responses[`txs/${hash}/utxos`] = { inputs: [txInput], outputs: [txInput] };
  expect(await harvestReceipt(get, pot, hash)).toBeNull();
  responses[`txs/${hash}/utxos`] = { inputs: [], outputs: [] };
  expect(await harvestReceipt(get, pot)).toBeNull();
});

it("keeps pending or never planted pots out of the harvest history", async () => {
  await expect(harvestReceipt(async () => new Response(null, { status: 404 }), pot)).resolves.toBeNull();
  await expect(harvestReceipt(async () => Response.json([{ action: "minted" }]), pot)).resolves.toBeNull();
});
