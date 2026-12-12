import {
  DEFAULT_PROTOCOL_PARAMETERS, DEFAULT_V1_COST_MODEL_LIST,
  DEFAULT_V2_COST_MODEL_LIST, DEFAULT_V3_COST_MODEL_LIST,
  MeshWallet, OfflineFetcher, toMeshUtxo,
} from "@meshsdk/core";
import { addVKeyWitnessSetToTransaction } from "@meshsdk/core-cst";
import { expect, it } from "vitest";
import {
  balanceOf, buildHarvest, buildPlant, buildTopUp, parseAda, paymentAddress, potFor,
} from "./purchase.js";

class PreprodFixtures extends OfflineFetcher {
  override async fetchCostModels() {
    return [DEFAULT_V1_COST_MODEL_LIST, DEFAULT_V2_COST_MODEL_LIST, DEFAULT_V3_COST_MODEL_LIST];
  }
}

async function wallet() {
  const result = new MeshWallet({
    networkId: 0, key: { type: "mnemonic", words: MeshWallet.brew() as string[] },
  });
  await result.init();
  return result;
}

const funds = (address: string, ids: string[]) => ({
  changeAddress: address,
  utxos: ids.map((id) => ({
    input: { txHash: id.repeat(32), outputIndex: 0 },
    output: { address, amount: [{ unit: "lovelace", quantity: "50000000" }] },
  })),
});

it("evaluates a shared pot from planting to harvest", async () => {
  const owner = await wallet();
  const guest = await wallet();
  const ownerAddress = await owner.getChangeAddress();
  const ownerFunds = funds(ownerAddress, ["ac", "bd"]);
  const guestFunds = funds(await guest.getChangeAddress(), ["53", "64"]);
  const provider = new PreprodFixtures("preprod");
  provider.addProtocolParameters(DEFAULT_PROTOCOL_PARAMETERS);
  const pot = potFor({
    owner: paymentAddress(ownerAddress).keyHash, kind: "shared", goal: parseAda("10"),
    seed: ownerFunds.utxos[0].input,
  });
  const opened = await buildPlant(provider, "preprod", pot, ownerFunds, 5_000_000n);
  const witness = await owner.signTx(opened.tx, true, false);
  expect(addVKeyWitnessSetToTransaction(opened.tx, witness).length).toBeGreaterThan(opened.tx.length);

  expect(opened.outputs.map(toMeshUtxo).some(({ output }) =>
    output.address === ownerAddress && output.scriptRef,
  )).toBe(true);

  const held = opened.outputs.map(toMeshUtxo).find((utxo) => utxo.output.address === pot.address)!;
  expect(balanceOf(held)).toBe(5_000_000n);
  await expect(buildHarvest(provider, "preprod", pot, ownerFunds, held)).rejects.toThrow();

  const watered = await buildTopUp(provider, "preprod", pot, guestFunds, held, 5_000_000n);
  const grown = watered.outputs.map(toMeshUtxo).find((utxo) => utxo.output.address === pot.address)!;
  expect(balanceOf(grown)).toBe(10_000_000n);
  const harvested = await buildHarvest(provider, "preprod", pot, ownerFunds, grown);
  expect(harvested.redeemers).toHaveLength(2);
  expect(harvested.outputs.map(toMeshUtxo).some((utxo) =>
    utxo.output.address === ownerAddress && balanceOf(utxo) === 10_000_000n,
  )).toBe(true);
}, 20_000);

it("accepts up to four decimal places for new tADA amounts", () => {
  expect(parseAda("3.1234")).toBe(3123400);
  expect(parseAda("0.0001")).toBe(100);
  expect(() => parseAda("3.12345")).toThrow("amountPrecision");
});
