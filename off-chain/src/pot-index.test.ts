import { scriptAddress, serializeAddressObj } from "@meshsdk/core";
import { expect, it, vi } from "vitest";
import { indexedPot } from "./pot-index.js";

it("reads the marked pot with one lookup even when its stake address changes", async () => {
  const pot = { policyId: "a1".repeat(28), unit: "marker" };
  const amount = [{ unit: pot.unit, quantity: "1" }, { unit: "lovelace", quantity: "5000000" }];
  const address = serializeAddressObj(scriptAddress(pot.policyId, "c2".repeat(28)), 0);
  const wrong = serializeAddressObj(scriptAddress("b1".repeat(28)), 0);
  const tx_hash = "d1".repeat(32);
  const get = vi.fn(async () => Response.json([
    { address: wrong, amount, tx_hash, output_index: 0 },
    { address, amount, tx_hash, output_index: 1, inline_datum: "d87980" },
  ]));
  expect(await indexedPot(get, pot)).toEqual({
    input: { txHash: tx_hash, outputIndex: 1 },
    output: { address, amount, plutusData: "d87980" },
  });
  expect(get).toHaveBeenCalledTimes(1);
  expect(get).toHaveBeenCalledWith("assets/marker/utxos");
});
