const words = {
  es: {
    title:"Mi jardín", tagline:"Plantá una meta de ahorro y mirá cómo crece con cada aporte.",
    wallet:"Billetera", connect:"Conectar Lace", disconnect:"Desconectar", language:"Idioma", sound:"Sonidos",
    plant:"Plantar una meta", permanent:"Permanente", nursery:"Semillero", shared:"Compartida",
    permanentDesc:"Retirás al llegar a la meta.", nurseryDesc:"Retirás cuando lo necesites.",
    sharedDesc:"Cualquiera aporta. Quien plantó retira al llegar a la meta.",
    name:"Nombre de la meta", goal:"Meta en tADA", deposit:"Aporte inicial", plantButton:"Plantar",
    pots:"Mis macetas", empty:"Tu próxima meta va a aparecer acá.",
    harvestHistory:"Cosechadas", harvestEmpty:"Tus plantas cosechadas aparecen acá.", returned:"Recuperaste",
    disconnected:"Billetera desconectada.", reconnect:"Desbloqueá Lace y autorizá el acceso para continuar.", openShare:"Abrir o recuperar una maceta",
    shareCode:"Código de maceta", add:"Agregar", placeholder:"Mi primer teclado", codePlaceholder:"Pegá el código",
    explorer:"Ver transacción", water:"Regar", harvest:"Cosechar", share:"Copiar código",
    available:"Saldo de la billetera (Preprod)", readingBalance:"Consultando saldo de la billetera…", walletBalanceUnavailable:"Saldo de la billetera sin verificar",
    contributionFits:"El saldo cubre el importe. Los fondos utilizables y la comisión se comprueban al preparar la transacción.",
    contributionShort:"El aporte debe dejar saldo para la comisión.",
    amountPrecision:"Ingresá un importe en tADA con hasta 4 decimales.",
    plantStyle:"Estilo de planta", lagoon:"Laguna · Margarita", sunrise:"Amanecer · Girasol", twilight:"Atardecer · Lavanda", randomPlant:"Al azar", mysteryReveal:"La especie se revela al confirmarse la plantación.",
    about:"Datos del contrato", script:"Dirección del script", contribution:"Aporte en tADA",
    walletInputsNotIndexed:"Blockfrost todavía no coincide con los fondos disponibles en Lace. Si acabás de plantar, esperá el cambio en Preprod y volvé a intentar.",
    blockfrostCredentials:"Blockfrost rechazó la clave. Revisá que tu ID de proyecto sea de Preprod.",
    blockfrostBusy:"Blockfrost alcanzó su límite de consultas. Esperá un poco y volvé a intentar.",
    blockfrostUnavailable:"AeroVault no pudo consultar Blockfrost. Volvé a intentar en un momento.",
    config:"Agregá un ID de Blockfrost Preprod a .env.local y reiniciá just frontend.",
    extension:"Este navegador no detecta Lace. Habilitá la extensión en este sitio y volvé a intentar.",
    connecting:"Abrí Lace y aceptá la solicitud de conexión.", refused:"Lace no autorizó la conexión. Desbloqueá la extensión y volvé a intentar.",
    serverUnavailable:"No se pudo consultar el servidor de AeroVault. Abrí la página desde just frontend.",
    connectedWithoutProvider:"Billetera conectada. Configurá Blockfrost para plantar, regar o cosechar.",
    connected:"Billetera conectada. Usá fondos de prueba en Preprod.",
    mainnet:"Cambiá la red de Lace a Cardano Preprod y volvé a conectar.",
    preparing:"Preparando la transacción…", approve:"Revisá la firma en Lace. Si se cerró la ventana, usá Reintentar firma.",
    retrySignature:"Reintentar firma",
    sending:"Enviando la transacción firmada a Preprod…", cancelTransaction:"Cancelar",
    signatureCancelled:"Operación cancelada. Si quedó una solicitud abierta en Lace, cerrala y volvé a intentar.",
    signatureTimedOut:"La operación venció. Si quedó abierta en la extensión, cerrala y volvé a intentar.",
    signatureDeclined:"Se rechazó la firma en Lace. Podés volver a intentarlo.",
    signatureReconnect:"Lace perdió la conexión o cambió de cuenta. Conectala de nuevo y volvé a intentar.",
    prepareAgain:"La transacción preparada venció. Volvé a intentar.",
    submitted:"Enviada a Preprod. Esperando confirmación…",
    confirmed:"Transacción confirmada.", rejected:"La red rechazó la operación. Revisá la transacción antes de reintentar.",
    waiting:"Esperando confirmación", harvested:"Cosechada", inactive:"Sin saldo confirmado",
    locked:"Retiro disponible al alcanzar la meta.", ready:"Lista para cosechar.",
    flexibleStatus:"Podés recuperar el saldo cuando quieras.", guest:"Podés aportar a esta meta.",
    privateStatus:"Conectá la billetera que plantó esta maceta.", choose:"Tipo de maceta",
    copied:"Código copiado. Quien lo abra podrá aportar, y el retiro queda a cargo de quien plantó.",
    copiedBackup:"Código copiado. Guardalo para recuperar esta maceta en otro navegador.",
    invalid:"El código de la maceta no es válido.",
    exportGarden:"Descargar copia del jardín", importGarden:"Importar copia",
    gardenImported:"Copia importada. El jardín se está actualizando desde Preprod.",
    gardenInvalid:"El archivo no es una copia válida de AeroVault.",
  },
  en: {
    title:"My garden", tagline:"Plant a savings goal and watch it grow with each deposit.",
    wallet:"Wallet", connect:"Connect Lace", disconnect:"Disconnect", language:"Language", sound:"Sounds",
    plant:"Plant a goal", permanent:"Permanent", nursery:"Nursery", shared:"Shared",
    permanentDesc:"Withdraw once you reach the goal.", nurseryDesc:"Withdraw whenever you need to.",
    sharedDesc:"Anyone can contribute. The owner withdraws at the goal.",
    name:"Goal name", goal:"Target in tADA", deposit:"First deposit", plantButton:"Plant",
    pots:"My pots", empty:"Your next goal will appear here.",
    harvestHistory:"Harvested", harvestEmpty:"Your harvested plants appear here.", returned:"Withdrawn",
    disconnected:"Wallet disconnected.", reconnect:"Unlock Lace and approve access to continue.", openShare:"Open or restore a pot",
    shareCode:"Pot code", add:"Add", placeholder:"My first keyboard", codePlaceholder:"Paste the code",
    explorer:"View transaction", water:"Water", harvest:"Harvest", share:"Copy code",
    available:"Wallet balance (Preprod)", readingBalance:"Checking wallet balance…", walletBalanceUnavailable:"Wallet balance unavailable",
    contributionFits:"Your balance covers the amount. Spendable funds and the fee are checked when preparing the transaction.",
    contributionShort:"The deposit must leave room for the fee.",
    amountPrecision:"Enter an amount in tADA with up to 4 decimal places.",
    plantStyle:"Plant style", lagoon:"Lagoon · Daisy", sunrise:"Sunrise · Sunflower", twilight:"Twilight · Lavender", randomPlant:"Random", mysteryReveal:"The species is revealed once planting confirms.",
    about:"Contract information", script:"Script address", contribution:"Deposit in tADA",
    walletInputsNotIndexed:"Blockfrost and Lace do not yet agree on available funds. If you just planted, wait for your change to appear on Preprod and try again.",
    blockfrostCredentials:"Blockfrost rejected the key. Check that your project ID is for Preprod.",
    blockfrostBusy:"Blockfrost reached its request limit. Wait a little and try again.",
    blockfrostUnavailable:"AeroVault could not reach Blockfrost. Try again in a moment.",
    config:"Add a Blockfrost Preprod project ID to .env.local and restart just frontend.",
    extension:"Lace was not detected. Enable the browser extension on this site and try again.",
    connecting:"Open Lace and approve the connection request.", refused:"Lace did not authorize the connection. Unlock the extension and try again.",
    serverUnavailable:"The AeroVault server did not respond. Open the page from just frontend.",
    connectedWithoutProvider:"Wallet connected. Configure Blockfrost to plant, water or harvest.",
    connected:"Wallet connected. Use test funds on Preprod.",
    mainnet:"Switch Lace to Cardano Preprod and reconnect.",
    preparing:"Preparing the transaction…", approve:"Review the signature in Lace. If the window closed, choose Retry signature.",
    retrySignature:"Retry signature",
    sending:"Submitting the signed transaction to Preprod…", cancelTransaction:"Cancel",
    signatureCancelled:"Operation canceled. If a request is still open in Lace, close it and try again.",
    signatureTimedOut:"The operation timed out. If it is still open in the extension, close it and try again.",
    signatureDeclined:"The signature was declined in Lace. You can try again.",
    signatureReconnect:"Lace disconnected or switched accounts. Connect it again and retry.",
    prepareAgain:"The prepared transaction expired. Try again.",
    submitted:"Sent to Preprod. Waiting for confirmation…",
    confirmed:"Transaction confirmed.", rejected:"The network rejected the operation. Review the transaction before trying again.",
    waiting:"Waiting for confirmation", harvested:"Harvested", inactive:"No confirmed balance",
    locked:"Withdrawals unlock at the goal.", ready:"Ready to harvest.",
    flexibleStatus:"You can withdraw whenever you need to.", guest:"You can contribute to this goal.",
    privateStatus:"Connect the wallet that planted this pot.", choose:"Pot type",
    copied:"Code copied. Anyone who opens it can contribute. The owner handles withdrawals.",
    copiedBackup:"Code copied. Save it to restore the pot in another browser.",
    invalid:"This pot code is invalid.",
    exportGarden:"Download garden backup", importGarden:"Import backup",
    gardenImported:"Backup imported. The garden is updating from Preprod.",
    gardenInvalid:"This file is not a valid AeroVault backup.",
  },
};
const $ = (id) => document.getElementById(id);
const methods = ["permanent","nursery","shared"];
const plantStyles = ["lagoon", "sunrise", "twilight"];
const plantStyle = (value) => plantStyles.includes(value) ? value : "lagoon";
const key = "aerogarden-pots-v1";
const savedWalletKey = "aerovault-wallet";
let rememberedWallet;
let lang = "es";
let garden = [];
try {
  rememberedWallet = localStorage.getItem(savedWalletKey);
  lang = localStorage.getItem("aerogarden-lang") === "en" ? "en" : "es";
  const raw = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(raw)) garden = raw.filter((pot) => pot?.config?.seed && typeof pot.name === "string");
} catch {}

const latest = new Map();
const cards = new Map();
const archivedCards = new Map();
let gardenReady = false;
let providerStatus = "";
let wallet;
let walletBalance = null;
let balanceMessage = "readingBalance";
let balanceRevision = 0;
let pollTimer;
let polling = false;
let selected = "permanent";
let busy = false;
let transactionController;
let awaitingSignature = false;
let mysterySelected = false;
let status = "";
const t = (name) => words[lang][name] ?? name;
const potId = ({ config }) => `${config.seed.txHash}#${config.seed.outputIndex}`;
const transactionUrl = (hash) => `https://preprod.cardanoscan.io/transaction/${hash}`;
const ada = (amount) => new Intl.NumberFormat(lang, { maximumFractionDigits:4, roundingMode:"trunc" }).format(amount / 1_000_000);

function save() {
  try { localStorage.setItem(key, JSON.stringify(garden)); } catch {}
}
function say(message) {
  status = message;
  $("status").textContent = t(status);
}
function sync() {
  document.documentElement.lang = lang === "es" ? "es-AR" : "en";
  $("language").value = lang;
  $("language").setAttribute("aria-label", t("language"));
  const sound = $("sound");
  sound.hidden = !gardenAudio.available;
  sound.setAttribute("aria-label", t("sound"));
  sound.setAttribute("aria-pressed", String(gardenAudio.enabled));
  sound.title = t("sound");
  $("choices").setAttribute("aria-label", t("choose"));
  $("pot-name").placeholder = t("placeholder");
  $("share-code").placeholder = t("codePlaceholder");
  $("export-garden").disabled = !garden.length;
  for (const node of document.querySelectorAll("[data-t]")) node.textContent = t(node.dataset.t);
  for (const button of $("choices").children) {
    button.setAttribute("aria-pressed", String(button.dataset.kind === selected));
  }
  $("connect").hidden = !!wallet;
  $("connect").disabled = busy;
  $("disconnect").hidden = !wallet;
  $("disconnect").disabled = busy;
  const balance = $("wallet-balance");
  balance.hidden = !wallet;
  balance.textContent = walletBalance === null
    ? t(balanceMessage)
    : `${t("available")} · ${ada(walletBalance)} tADA`;
  updateContribution($("initial"), $("plant"), $("plant-funds"), !!wallet && gardenReady);
  syncSigningActions();
  $("provider-status").textContent = t(providerStatus);
  $("status").textContent = t(status);
  drawPots();
}
function limitDecimals(input) {
  if (/^\d+\.\d{5,}$/.test(input.value)) input.value = input.value.replace(/(\.\d{4})\d+$/, "$1");
  input.setCustomValidity(input.value && !/^\d+(?:\.\d{1,4})?$/.test(input.value) ? t("amountPrecision") : "");
}

function updateContribution(input, button, hint, allowed) {
  const amount = Math.round(Number(input.value) * 1_000_000);
  const canCompare = allowed && walletBalance !== null && input.value !== "" && input.validity.valid;
  const short = canCompare && amount >= walletBalance;
  button.disabled = busy || !canCompare || short;
  hint.hidden = !canCompare;
  hint.dataset.short = String(short);
  hint.textContent = canCompare ? t(short ? "contributionShort" : "contributionFits") : "";
}

function createCard(record) {
  const card = $("pot-template").content.firstElementChild.cloneNode(true);
  const node = (selector) => card.querySelector(selector);
  const amount = node(".topup-value");
  node(".pot-funds").id = `pot-funds-${potId(record)}`;
  amount.setAttribute("aria-describedby", node(".pot-funds").id);
  amount.addEventListener("input", () => { limitDecimals(amount); updateCard(card, record); });
  node(".water").addEventListener("click", () => {
    const contribution = amount.value;
    if (amount.reportValidity()) act(() => transact("topup", record, { amount: contribution }));
  });
  node(".harvest").addEventListener("click", () => act(() => transact("harvest", record)));
  node(".share").addEventListener("click", () => act(async () => {
    const payload = JSON.stringify(portablePot(record));
    const code = btoa(String.fromCharCode(...new TextEncoder().encode(payload)));
    await navigator.clipboard.writeText(code);
    say(record.config.kind === "shared" ? "copied" : "copiedBackup");
  }));
  return card;
}

function paintGrowth(element, percent, style) {
  const mystery = style === "mystery";
  element.dataset.plantStyle = mystery ? "mystery" : plantStyle(style);
  const placeholder = element.querySelector(".mystery-plant");
  if (placeholder) placeholder.hidden = !mystery;
  element.dataset.growth = percent === 100 ? "bloom" : percent >= 65 ? "bud" : percent >= 25 ? "leaves" : "seed";
  element.style.setProperty("--plant-scale", (.82 + percent * .0024).toFixed(3));
}

function updateCard(card, record) {
  const state = latest.get(potId(record));
  const node = (selector) => card.querySelector(selector);
  const { config, pending } = record;
  const balance = state?.live ? state.balance : (pending?.kind === "harvest" ? record.lastBalance ?? 0 : 0);
  const percent = Math.min(100, 100 * balance / config.goal);
  const owner = Boolean(state?.owner && wallet);
  const live = Boolean(state?.live);
  const open = config.kind === "nursery" || balance >= config.goal;

  node(".kind").textContent = t(config.kind);
  node("h3").textContent = record.name;
  node(".balance").textContent = `${ada(balance)} / ${ada(config.goal)} tADA`;
  node("progress").value = percent;
  node("progress").setAttribute("aria-label", t("goal"));
  node(".growth-percent").textContent = `${Math.floor(percent)}%`;
  paintGrowth(node(".plant-visual"), percent, record.plantStyle);
  node(".pot-status").textContent = t(pending ? "waiting" :
    !live ? "inactive" : !owner ? (config.kind === "shared" ? "guest" : "privateStatus") :
    config.kind === "nursery" ? "flexibleStatus" : open ? "ready" : "locked");
  node(".deposit-label").textContent = t("contribution");
  const amount = node(".topup-value");
  const water = node(".water");
  water.textContent = t("water");
  const mayWater = !pending && !!wallet && gardenReady && live && (owner || config.kind === "shared");
  amount.disabled = !mayWater;
  updateContribution(amount, water, node(".pot-funds"), mayWater);
  const harvest = node(".harvest");
  harvest.textContent = t("harvest");
  harvest.disabled = busy || !!pending || !gardenReady || !live || !owner || !open;

  node(".share").hidden = !live;
  node(".share").textContent = t("share");
  node(".contract").hidden = !state?.policyId;
  node(".contract summary").textContent = t("about");
  node(".addr-label").textContent = t("script");
  node(".addr").textContent = state?.address ?? "";
  node(".policy").textContent = state?.policyId ?? "";
}

function drawHarvest(record, id) {
  let card = archivedCards.get(id);
  if (!card) {
    card = $("harvest-template").content.firstElementChild.cloneNode(true);
    archivedCards.set(id, card);
  }
  const receipt = record.receipt;
  const balance = receipt?.balance ?? record.lastBalance;
  card.querySelector("h3").textContent = record.name;
  card.querySelector(".kind").textContent = t(record.config.kind);
  card.querySelector(".balance").textContent = balance === undefined
    ? t("harvested")
    : `${t("returned")} · ${ada(balance)} tADA`;
  const time = card.querySelector("time");
  time.hidden = !receipt?.time;
  if (receipt?.time) {
    const date = new Date(receipt.time * 1000);
    time.dateTime = date.toISOString();
    time.textContent = new Intl.DateTimeFormat(lang, { dateStyle:"medium" }).format(date);
  }
  const link = card.querySelector(".harvest-tx");
  link.hidden = !receipt?.hash;
  if (receipt?.hash) link.href = transactionUrl(receipt.hash);
  link.textContent = t("explorer");
  paintGrowth(card.querySelector(".plant-visual"), balance === undefined ? 0 : Math.min(100, balance * 100 / record.config.goal), record.plantStyle);
  return card;
}

function drawPots() {
  const active = $("pots");
  const archive = $("harvest-pots");
  const harvested = [];
  let activeCount = 0;
  for (const record of garden) {
    const id = potId(record);
    if (record.harvested) {
      cards.get(id)?.remove();
      cards.delete(id);
      harvested.push(record);
      continue;
    }

    let card = cards.get(id);
    if (!card) {
      card = createCard(record);
      cards.set(id, card);
      active.insertBefore(card, active.children[activeCount] ?? null);
    }
    activeCount++;
    updateCard(card, record);
  }
  harvested.sort((a, b) => (b.receipt?.time ?? 0) - (a.receipt?.time ?? 0));
  for (const [index, record] of harvested.entries()) {
    const card = drawHarvest(record, potId(record));
    if (archive.children[index] !== card) archive.insertBefore(card, archive.children[index] ?? null);
  }
  $("empty").hidden = activeCount > 0;
  $("harvest-empty").hidden = harvested.length > 0;
  $("harvest-count").textContent = String(harvested.length);
}
async function request(path, data, signal) {
  const response = await fetch(path, data ? {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data), signal,
  } : { signal });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}
async function refreshPot(record, connection = wallet, address) {
  const pending = record.pending;
  if (address === undefined) address = connection ? await connection.getChangeAddress() : null;
  const state = await request("/api/state", {
    pot: record.config, address, pendingHash: pending?.hash, pendingKind: pending?.kind,
  }, AbortSignal.timeout(24000));
  if (wallet !== connection || record.pending !== pending) return;

  const id = potId(record);
  latest.set(id, state);
  if (state.receipt) {
    if (record.plantStyle === "mystery") revealPlant(record);
    record.harvested = true;
    record.receipt = state.receipt;
    delete record.pending;
    latest.delete(id);
    save();
    if (pending?.kind === "harvest") {
      if (!busy) say("confirmed");
      void gardenAudio.play("confirmed");
    }
    return;
  }

  if (state.live && record.lastBalance !== state.balance) {
    record.lastBalance = state.balance;
    save();
  }
  if (!pending) {
    if (state.live && record.plantStyle === "mystery") revealPlant(record);
    return;
  }
  if (state.confirmed === false) {
    delete record.pending;
    save();
    if (!busy) say("rejected");
    return;
  }
  if (pending.kind !== "harvest" && (state.outTx === pending.hash ||
      (state.confirmed === true && state.live && (pending.previous === undefined || state.outTx !== pending.previous)))) {
    if (pending.kind === "plant" && record.plantStyle === "mystery") revealPlant(record);
    delete record.pending;
    save();
    if (!busy) say("confirmed");
    void gardenAudio.play("confirmed");
  }
}
async function refreshBalance(connection) {
  const revision = balanceRevision;
  try {
    const value = await connection.getBalance();
    const result = await request("/api/wallet-balance", { value }, AbortSignal.timeout(5000));
    if (connection === wallet && revision === balanceRevision) {
      walletBalance = result.balance;
      balanceMessage = "readingBalance";
    }
  } catch {
    if (connection === wallet && revision === balanceRevision) {
      walletBalance = null;
      balanceMessage = "walletBalanceUnavailable";
    }
  }
}

function scheduleRefresh(delay) {
  clearTimeout(pollTimer);
  if (!gardenReady || document.hidden || (!wallet && garden.every((record) => record.receipt))) return;
  pollTimer = setTimeout(pollGarden, delay ?? (garden.some((record) => record.pending) ? 5000 : 20000));
}

async function pollGarden() {
  if (polling || busy || document.hidden) return scheduleRefresh();
  polling = true;
  const connection = wallet;
  const watched = garden.filter((record) => !record.receipt);
  const wasPending = watched.some((record) => record.pending);
  try {
    const address = connection && watched.length ? await connection.getChangeAddress() : null;
    await Promise.allSettled([
      connection && refreshBalance(connection),
      ...watched.map((record) => refreshPot(record, connection, address)),
    ]);
  } catch {
    // Keep the last confirmed garden while the wallet is temporarily unavailable.
  } finally {
    polling = false;
    sync();
    scheduleRefresh(wasPending ? 5000 : undefined);
  }
}

document.addEventListener("visibilitychange", () => scheduleRefresh(0));

async function act(fn) {
  if (busy) return;
  busy = true;
  sync();
  try { await fn(); }
  catch (error) { say(error?.message || error?.info || String(error)); }
  finally { transactionController = undefined; busy = false; sync(); scheduleRefresh(0); }
}
function abortable(promise, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(signal.reason); return; }
    const onAbort = () => reject(signal.reason);
    signal.addEventListener("abort", onAbort, { once:true });
    Promise.resolve(promise).then(resolve, reject).finally(() => signal.removeEventListener("abort", onAbort));
  });
}

function syncSigningActions() {
  $("signing-actions").hidden = !transactionController;
  $("retry-signature").hidden = !awaitingSignature;
}

const retrySignature = Symbol("retry-signature");
$("retry-signature").addEventListener("click", () => {
  transactionController?.abort(retrySignature);
});
$("cancel-transaction").addEventListener("click", () => {
  transactionController?.abort(new Error("signatureCancelled"));
});

async function prepareSignature(action, record, data) {
  const connection = wallet;
  const controller = new AbortController();
  transactionController = controller;
  syncSigningActions();
  say("preparing");

  let prepared;
  let witness;
  let signed = false;
  const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(105000)]);
  try {
    const [address, utxos] = await abortable(Promise.all([connection.getChangeAddress(), connection.getUtxos()]), signal);
    prepared = await request("/api/build", { action, pot: record?.config, address, utxos, ...data }, signal);
    signal.throwIfAborted();
    awaitingSignature = true;
    syncSigningActions();
    say("approve");
    witness = await abortable(connection.signTx(prepared.tx, true), signal);
    signal.throwIfAborted();
    if (typeof witness !== "string" || !witness) throw new Error("signatureDeclined");
    signed = true;
  } catch (error) {
    if (controller.signal.aborted) throw controller.signal.reason;
    if (signal.aborted) throw new Error("signatureTimedOut");
    const code = Number(error?.code);
    if (code === 2) throw new Error("signatureDeclined");
    if (code === -3 || code === -4) {
      clearWallet();
      throw new Error("signatureReconnect");
    }
    throw error;
  } finally {
    if (prepared && !signed) {
      void request("/api/cancel", { id: prepared.id }, AbortSignal.timeout(5000)).catch(() => {});
    }
    transactionController = undefined;
    awaitingSignature = false;
    syncSigningActions();
  }
  return { prepared, witness };
}

async function transact(action, record, data = {}, style) {
  const name = action === "plant" ? $("pot-name").value.trim() : "";
  void gardenAudio.play(action);
  let signed;
  while (!signed) {
    try {
      signed = await prepareSignature(action, record, data);
    } catch (error) {
      if (error !== retrySignature) throw error;
    }
  }

  const { prepared, witness } = signed;
  say("sending");
  const { hash } = await request("/api/submit", { id:prepared.id, witness });
  $("transaction").href = transactionUrl(hash);
  $("transaction").hidden = false;

  if (!record) {
    record = { name, config: prepared.pot, plantStyle: style === "mystery" ? style : plantStyle(style) };
    garden.unshift(record);
  }
  record.pending = { hash, kind: action, previous: latest.get(potId(record))?.outTx };
  balanceRevision++;
  walletBalance = null;
  balanceMessage = "readingBalance";
  save();
  say("submitted");
}
function rememberWallet(name) {
  rememberedWallet = name;
  try {
    if (name) localStorage.setItem(savedWalletKey, name);
    else localStorage.removeItem(savedWalletKey);
  } catch {}
}

function clearWallet() {
  wallet = undefined;
  balanceRevision++;
  walletBalance = null;
  balanceMessage = "readingBalance";
  for (const state of latest.values()) state.owner = false;
}

async function connectWallet(name, extension) {
  if (!extension) { say("extension"); return; }
  let connection;
  try { connection = await extension.enable(); }
  catch (error) {
    if (Number(error?.code) === -3) throw new Error(t("refused"));
    throw error;
  }
  if (await connection.getNetworkId() !== 0) { say("mainnet"); return; }
  wallet = connection;
  rememberWallet(name);
  say(gardenReady ? "connected" : "connectedWithoutProvider");
}

async function restoreWallet() {
  if (!rememberedWallet || wallet || busy) return;
  const extension = window.cardano?.[rememberedWallet];
  if (typeof extension?.isEnabled !== "function") return;
  const name = rememberedWallet;
  try {
    const allowed = await extension.isEnabled();
    if (wallet || busy || rememberedWallet !== name) return;
    if (!allowed) { say("reconnect"); return; }
    await act(async () => {
      try { await connectWallet(name, extension); }
      catch { say("reconnect"); }
    });
  } catch {
    if (!wallet && !busy && rememberedWallet === name) say("reconnect");
  }
}

$("connect").addEventListener("click", () => act(async () => {
  void gardenAudio.play("select");
  clearWallet();
  const extension = findWallet();
  say("connecting");
  await connectWallet($("wallet").value, extension);
}));
$("disconnect").addEventListener("click", () => {
  clearWallet();
  rememberWallet(null);
  say("disconnected");
  sync();
  scheduleRefresh(0);
});
$("sound").addEventListener("click", () => { gardenAudio.toggle(); sync(); });
$("language").addEventListener("change", () => {
  lang = $("language").value;
  try { localStorage.setItem("aerogarden-lang", lang); } catch {}
  sync();
});
$("choices").addEventListener("click", (event) => {
  const button = event.target.closest("[data-kind]");
  if (!button || button.dataset.kind === selected) return;
  void gardenAudio.play("select");
  selected = button.dataset.kind;
  sync();
});
$("goal").addEventListener("input", () => limitDecimals($("goal")));
$("initial").addEventListener("input", () => {
  const input = $("initial");
  limitDecimals(input);
  updateContribution(input, $("plant"), $("plant-funds"), !!wallet && gardenReady);
});
function setMystery(enabled) {
  mysterySelected = enabled;
  $("random-plant").setAttribute("aria-pressed", String(enabled));
  $("random-result").hidden = !enabled;
}

function revealPlant(record) {
  record.plantStyle = plantStyles[Math.floor(Math.random() * plantStyles.length)];
  save();
}

$("random-plant").addEventListener("click", () => {
  const checked = document.querySelector("#plant-options :checked");
  if (checked) checked.checked = false;
  setMystery(true);
  void gardenAudio.play("select");
});
$("plant-options").addEventListener("change", () => setMystery(false));
$("plant-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if ($("plant").disabled || !$("pot-name").value.trim()) return;
  const style = mysterySelected ? "mystery" : document.querySelector("#plant-options :checked")?.value;
  act(() => transact("plant", null, { kind:selected, goal:$("goal").value, amount:$("initial").value }, style));
});
function portablePot(record) {
  return { config: record.config, name: record.name, plantStyle:
    record.plantStyle === "mystery" ? "mystery" : plantStyle(record.plantStyle) };
}

function readPortablePot(record) {
  const config = record?.config;
  const name = record?.name;
  if (typeof name !== "string" || name.length < 1 || name.length > 38 ||
      !methods.includes(config?.kind) || typeof config.owner !== "string" || !/^[a-f\d]{56}$/.test(config.owner) ||
      !Number.isSafeInteger(config.goal) || config.goal < 2_000_000 || config.goal > 999_999_999_999 ||
      typeof config.seed?.txHash !== "string" || !/^[a-f\d]{64}$/.test(config.seed.txHash) ||
      !Number.isInteger(config.seed.outputIndex) || config.seed.outputIndex < 0 || config.seed.outputIndex > 65535) {
    throw new Error("invalid");
  }
  return portablePot(record);
}

$("export-garden").addEventListener("click", () => {
  const data = JSON.stringify({ format:"aerovault-garden-v1", pots:garden.map(portablePot) }, null, 2);
  const url = URL.createObjectURL(new Blob([data], { type:"application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "AeroVault-jardin.json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$("import-garden").addEventListener("click", () => $("garden-file").click());
$("garden-file").addEventListener("change", async (event) => {
  const input = event.currentTarget;
  const file = input.files[0];
  input.value = "";
  if (!file) return;
  try {
    if (file.size > 1_000_000) throw new Error();
    const data = JSON.parse(await file.text());
    if (data?.format !== "aerovault-garden-v1" || !Array.isArray(data.pots)) throw new Error();
    const incoming = data.pots.map(readPortablePot);
    const existing = new Set(garden.map(potId));
    for (const record of incoming) {
      const id = potId(record);
      if (existing.has(id)) continue;
      garden.push(record);
      existing.add(id);
    }
    save();
    say("gardenImported");
  } catch {
    say("gardenInvalid");
  }
  sync();
  scheduleRefresh(0);
});

$("import-form").addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    let record;
    try {
      const bytes = Uint8Array.from(atob($("share-code").value.trim()), (char) => char.charCodeAt(0));
      record = readPortablePot(JSON.parse(new TextDecoder().decode(bytes)));
    } catch { throw new Error(t("invalid")); }
    await refreshPot(record);
    if (!garden.some((item) => potId(item) === potId(record))) garden.unshift(record);
    $("share-code").value = "";
    save();
  });
});
function findWallet() {
  const picker = $("wallet");
  const previous = picker.value;
  const namespace = window.cardano ?? {};
  const providers = new Map(Object.entries(namespace).filter(([, extension]) =>
    typeof extension?.enable === "function",
  ));
  if (typeof namespace.lace?.enable === "function") providers.set("lace", namespace.lace);
  const names = [...providers.keys()].sort((a, b) => Number(b === "lace") - Number(a === "lace"));
  picker.replaceChildren(...names.map((name) => new Option(providers.get(name).name ?? name, name)));
  const preferred = previous || rememberedWallet;
  picker.value = providers.has(preferred) ? preferred : (names[0] ?? "");
  picker.hidden = names.length < 2;
  return providers.get(picker.value);
}

async function setupProvider() {
  try {
    const config = await request("/api/config", undefined, AbortSignal.timeout(12000));
    gardenReady = config.ready === true;
    providerStatus = gardenReady ? "" : "config";
    if (gardenReady && status === "connectedWithoutProvider") say("connected");
    scheduleRefresh(0);
  } catch {
    providerStatus = "serverUnavailable";
  }
  sync();
}

findWallet();
sync();
void setupProvider();
if (document.readyState === "complete") void restoreWallet();
else window.addEventListener("load", restoreWallet, { once:true });
