import { randomUUID } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { posix } from "node:path";
import { BlockfrostProvider, toMeshUtxo } from "@meshsdk/core";
import { addVKeyWitnessSetToTransaction, deserializeValue } from "@meshsdk/core-cst";
import { fetchSpendableWalletInputs } from "./wallet-inputs.js";
import { harvestReceipt } from "./harvest-receipt.js";
import { indexedPot } from "./pot-index.js";
import {
  balanceOf, buildHarvest, buildPlant, buildTopUp, kinds,
  parseAda, paymentAddress, potFor, readPot,
} from "./purchase.js";

const projectId = (process.env.AV_BLOCKFROST_PROJECT_ID ?? "").trim();
const provider = /^preprod[a-z0-9]+$/i.test(projectId) ? new BlockfrostProvider(projectId) : null;
const renderUrl = process.env.RENDER_EXTERNAL_URL?.trim();
const publicOrigin = renderUrl ? new URL(renderUrl).origin : undefined;
const host = publicOrigin ? "0.0.0.0" : "127.0.0.1";
const port = Number((publicOrigin ? process.env.PORT : process.env.AV_PORT) || 4173);
const site = new URL("../../frontend/", import.meta.url);
const javascript = "text/javascript; charset=utf-8";
const files = new Map<string, [string, string]>([
  ["/", ["landing.html", "text/html; charset=utf-8"]],
  ["/garden", ["index.html", "text/html; charset=utf-8"]],
  ["/landing.css", ["landing.css", "text/css; charset=utf-8"]],
  ["/landing.js", ["landing.js", javascript]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", javascript]],
  ["/sounds.js", ["sounds.js", javascript]],
  ["/scroll.js", ["scroll.js", javascript]],
  ["/i18n/index.js", ["i18n/index.js", javascript]],
  ["/i18n/es.js", ["i18n/es.js", javascript]],
  ["/i18n/en.js", ["i18n/en.js", javascript]],
]);
const images = {
  "assets/backgrounds/garden.webp": "image/webp",
  "assets/backgrounds/garden-soft.webp": "image/webp",
  "assets/icons/garden-icons.webp": "image/webp",
  "assets/icons/favicon.ico": "image/x-icon",
  "assets/plants/plant-growth.webp": "image/webp",
  "assets/plants/plant-sunflower.webp": "image/webp",
  "assets/plants/plant-lavender.webp": "image/webp",
  "assets/cursors/cursor-aero.png": "image/png",
  "assets/cursors/cursor-activo.png": "image/png",
};

for (const [file, type] of Object.entries(images)) {
  files.set(`/${file}`, [file, type]);
  files.set(`/${posix.basename(file)}`, [file, type]);
}

type Pending = { tx: string; expires: number; busy: boolean };
const pending = new Map<string, Pending>();
const isHex = (value: unknown): value is string =>
  typeof value === "string" && value.length % 2 === 0 && /^[a-f\d]+$/i.test(value);

function json(res: ServerResponse, value: object, status = 200) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(value));
}

async function body(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 400_000) throw new Error("Request is too large.");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function blockfrostGet(path: string) {
  try {
    return await fetch(`https://cardano-preprod.blockfrost.io/api/v0/${path}`, {
      headers: { project_id: projectId },
      signal: AbortSignal.timeout(8_000),
    });
  } catch {
    throw new Error("blockfrostUnavailable");
  }
}

async function getConfirmation(hash: unknown): Promise<boolean | null> {
  if (typeof hash !== "string" || !/^[a-f\d]{64}$/.test(hash)) return null;
  const result = await blockfrostGet(`txs/${hash}`);
  if (result.status === 404) return null;
  if (!result.ok) throw new Error("Blockfrost could not confirm the transaction. Check your Preprod project ID.");
  const transaction = await result.json() as { valid_contract?: boolean };
  return transaction.valid_contract !== false;
}

function walletInputList(value: unknown): value is string[] {
  return Array.isArray(value) && value.length <= 120 && value.every(isHex);
}

function indexedWalletInputs(utxos: string[]) {
  return fetchSpendableWalletInputs(utxos.map(toMeshUtxo), blockfrostGet);
}

async function route(req: IncomingMessage, res: ServerResponse) {
  const path = (req.url ?? "").split("?")[0];
  if (req.method === "GET" && files.has(path)) {
    const [file, type] = files.get(path)!;
    const content = await readFile(new URL(file, site));
    res.writeHead(200, { "Content-Type": type, "X-Content-Type-Options": "nosniff" });
    return res.end(content);
  }
  if (req.method === "GET" && path === "/api/config") return json(res, { ready: Boolean(provider) });
  if (req.method !== "POST" || !path.startsWith("/api/")) return json(res, { error: "Not found." }, 404);
  const origin = publicOrigin ?? `http://${req.headers.host}`;
  if (req.headers.origin && req.headers.origin !== origin) {
    return json(res, { error: "Open AeroVault at its own URL." }, 403);
  }
  const data = await body(req);

  if (path === "/api/wallet-balance") {
    try {
      if (!isHex(data.value)) throw new Error();
      const balance = Number(deserializeValue(data.value).coin());
      if (!Number.isSafeInteger(balance) || balance < 0) throw new Error();
      return json(res, { balance });
    } catch {
      return json(res, { error: "walletBalanceUnavailable" }, 400);
    }
  }

  if (!provider) return json(res, { error: "Set a Preprod key in AV_BLOCKFROST_PROJECT_ID." }, 503);

  if (path === "/api/state") {
    const pot = potFor(readPot(data.pot));
    const [input, confirmed] = await Promise.all([
      indexedPot(blockfrostGet, pot),
      getConfirmation(data.pendingHash),
    ]);
    const owner = data.address ? paymentAddress(data.address).keyHash === pot.config.owner : false;
    const receipt = !input && (data.pendingKind !== "plant" || confirmed === true)
      ? await harvestReceipt(blockfrostGet, pot,
        data.pendingKind === "harvest" && confirmed === true ? data.pendingHash : undefined)
      : null;
    return json(res, {
      balance: input ? Number(balanceOf(input)) : 0,
      live: Boolean(input),
      outTx: input?.input.txHash,
      address: pot.address,
      policyId: pot.policyId,
      owner, confirmed, receipt,
    });
  }

  if (path === "/api/build") {
    for (const [id, tx] of pending) if (tx.expires < Date.now()) pending.delete(id);
    if (pending.size >= 40) return json(res, { error: "Too many prepared transactions." }, 429);
    const action = data.action;
    if (!["plant", "topup", "harvest"].includes(action) || !walletInputList(data.utxos) || !data.utxos.length) {
      return json(res, { error: "Use a funded Preprod wallet with a separate collateral UTxO." }, 400);
    }
    const account = paymentAddress(data.address);
    const existing = action === "plant" ? undefined : potFor(readPot(data.pot));
    const [preprodUtxos, input] = await Promise.all([
      indexedWalletInputs(data.utxos),
      existing && indexedPot(blockfrostGet, existing),
    ]);
    if (!preprodUtxos.length) {
      return json(res, { error: "walletInputsNotIndexed" }, 409);
    }
    const payer = { changeAddress: account.address, utxos: preprodUtxos };
    if (action === "plant") {
      if (!kinds.includes(data.kind)) throw new Error("Pick a pot type.");
      const goal = parseAda(data.goal);
      const initial = parseAda(data.amount);
      const seed = preprodUtxos.find((input) =>
        input.output.address === account.address && balanceOf(input) >= BigInt(initial),
      ) ?? preprodUtxos.find((input) => balanceOf(input) >= BigInt(initial)) ?? preprodUtxos[0];
      const pot = potFor(readPot({ owner: account.keyHash, kind: data.kind, goal, seed: seed.input }));
      const tx = await buildPlant(provider, "preprod", pot, payer, BigInt(initial));
      const id = randomUUID();
      pending.set(id, { tx: tx.tx, expires: Date.now() + 300_000, busy: false });
      return json(res, { id, tx: tx.tx, pot: pot.config });
    }

    const pot = existing;
    if (!pot || !input) throw new Error("Wait for the pot to confirm or reopen its share link.");
    const owner = account.keyHash === pot.config.owner;
    if (!owner && (action === "harvest" || pot.config.kind !== "shared")) {
      throw new Error("This action requires the wallet that planted the pot.");
    }
    if (action === "harvest" && pot.config.kind !== "nursery" && balanceOf(input) < BigInt(pot.config.goal)) {
      throw new Error("The balance has not reached the goal.");
    }
    const tx = action === "topup"
      ? await buildTopUp(provider, "preprod", pot, payer, input, BigInt(parseAda(data.amount)))
      : await buildHarvest(provider, "preprod", pot, payer, input);
    const id = randomUUID();
    pending.set(id, { tx: tx.tx, expires: Date.now() + 300_000, busy: false });
    return json(res, { id, tx: tx.tx, pot: pot.config });
  }

  if (path === "/api/cancel") {
    const prepared = pending.get(data.id);
    if (prepared && !prepared.busy) pending.delete(data.id);
    return json(res, {});
  }

  if (path === "/api/submit") {
    const prepared = pending.get(data.id);
    if (!prepared || prepared.expires < Date.now() || prepared.busy || !isHex(data.witness)) {
      return json(res, { error: "prepareAgain" }, 400);
    }
    prepared.busy = true;
    try {
      const signed = addVKeyWitnessSetToTransaction(prepared.tx, data.witness);
      const hash = await provider.submitTx(signed);
      pending.delete(data.id);
      return json(res, { hash });
    } finally {
      prepared.busy = false;
    }
  }
  return json(res, { error: "Not found." }, 404);
}

createServer((req, res) => {
  route(req, res).catch((err: unknown) => {
    const message = err instanceof Error ? err.message : "Check your wallet.";
    const redacted = message.replaceAll(projectId || "\0", "[provider key]");
    console.error(redacted);
    if (!res.headersSent) json(res, { error: redacted }, 400);
    else res.end();
  });
}).listen(port, host, () => console.log(`AeroVault · ${publicOrigin ?? `http://${host}:${port}`}`));
