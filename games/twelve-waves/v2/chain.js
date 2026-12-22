// High scores on Nervos CKB, straight from the browser. No server.
//
// A score is one cell. The player's own lock guards it, so only they can replace it or take its CKB back.
// Its type script is AlwaysSuccess with the board id as args, which lets anyone find every score with one search.
// Data: version (1 byte), score (4 bytes, big-endian), wave (1 byte), name (up to 12 bytes, UTF-8).
// The chain proves who posted a score, not that they earned it: the game runs on the player's device.
let ccc, client, board, signer, lock;
export const NODES = {
  testnet: ['https://testnet.ckb.dev/', 'https://testnet.ckbapp.dev/'],
  mainnet: ['https://mainnet.ckb.dev/', 'https://mainnet.ckbapp.dev/'],
};
export const explorer = net => net === 'mainnet' ? 'https://explorer.nervos.org' : 'https://testnet.explorer.nervos.org';
export const FAUCET = 'https://faucet.nervos.org';
export const NAME_BYTES = 12;

const hex = b => '0x' + [...b].map(x => x.toString(16).padStart(2, '0')).join('');
const unhex = h => Uint8Array.from((h.slice(2).match(/../g) || []).map(x => parseInt(x, 16)));
export function trimName(s) {
  let out = '';
  for (const ch of s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '').trim()) {
    if (new TextEncoder().encode(out + ch).length > NAME_BYTES) break;
    out += ch;
  }
  return out;
}
export function encode({ score, wave, name }) {
  const n = new TextEncoder().encode(trimName(name)), b = new Uint8Array(6 + n.length);
  b[0] = 1; new DataView(b.buffer).setUint32(1, Math.min(score, 0xffffffff)); b[5] = Math.min(255, wave); b.set(n, 6);
  return hex(b);
}
export function decode(h) {
  const b = unhex(h);
  if (b[0] !== 1 || b.length < 6 || b.length > 6 + NAME_BYTES) return null;
  return { score: new DataView(b.buffer).getUint32(1), wave: b[5], name: trimName(new TextDecoder().decode(b.slice(6))) || 'Anonymous' };
}

async function answers(url) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 6000);
  try {
    const r = await fetch(url, { method: 'POST', signal: stop.signal, headers: { 'content-type': 'application/json' }, body: '{"id":1,"jsonrpc":"2.0","method":"get_tip_block_number","params":[]}' });
    return !!(await r.json()).result;
  } catch { return false; } finally { clearTimeout(t); }
}
// Checks that a CKB node can be reached before loading the 1 MB wallet library.
export async function open(cfg) {
  if (client) return;
  let url;
  for (const u of NODES[cfg.network]) if (await answers(u)) { url = u; break; }
  if (!url) throw Object.assign(new Error('No CKB node can be reached from this page.'), { offline: true });
  ({ ccc } = await import('./vendor/ccc-1.3.10.min.js'));
  const c = cfg.network === 'mainnet' ? new ccc.ClientPublicMainnet({ url }) : new ccc.ClientPublicTestnet({ url });
  board = await ccc.Script.fromKnownScript(c, ccc.KnownScript.AlwaysSuccess, hex(new TextEncoder().encode(cfg.boardId)));
  client = c;
}

const boardKey = () => ({ script: board, scriptType: 'type', scriptSearchMode: 'exact', withData: true });
// Best score per player, highest first.
export async function top(limit = 25) {
  const best = new Map();
  let seen = 0;
  for await (const cell of client.findCellsOnChain(boardKey(), 'desc', 100)) {
    const s = decode(cell.outputData), id = cell.cellOutput.lock.hash();
    if (s && !(best.get(id)?.score >= s.score)) best.set(id, { ...s, address: ccc.Address.fromScript(cell.cellOutput.lock, client).toString(), mine: !!lock && cell.cellOutput.lock.eq(lock) });
    if (++seen >= 2000) break;
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

export async function wallets(onUpdate) {
  const c = new ccc.SignersController();
  await c.refresh(client, list => onUpdate(list.map(w => ({
    name: w.name, icon: w.icon,
    signers: w.signers.map(s => ({ name: s.name, link: s.signer instanceof ccc.SignerOpenLink || s.signer instanceof ccc.SignerAlwaysError, raw: s.signer })),
  }))), { name: 'Twelve Waves of Christmas', icon: new URL('/favicon-32x32.png', location.href).href });
  return () => c.disconnect();
}
export async function connect(raw) {
  await raw.connect();
  if (!(await raw.isConnected())) throw new Error('The wallet did not connect.');
  signer = raw;
  const a = await raw.getRecommendedAddressObj();
  lock = a.script;
  return a.toString();
}
export const connected = () => !!signer;
export async function disconnect() { const s = signer; signer = lock = undefined; await s?.disconnect(); }

async function mine() {
  const out = [];
  for await (const cell of client.findCellsOnChain({ script: lock, scriptType: 'lock', scriptSearchMode: 'exact', filter: { script: board }, withData: true }, 'asc', 50)) if (cell.cellOutput.type?.eq(board)) out.push(cell);
  return out;
}
// Builds the transaction first, so the player sees the real cost before the wallet opens.
export async function prepare(entry) {
  const old = await mine(), best = Math.max(0, ...old.map(c => decode(c.outputData)?.score || 0));
  if (best >= entry.score) throw Object.assign(new Error(`Your saved score of ${best.toLocaleString()} is already as good or better.`), { kept: true });
  const tx = ccc.Transaction.from({ outputs: [{ lock, type: board }], outputsData: [encode(entry)] });
  old.forEach(c => tx.addInput(c));
  return finish(tx, old, tx.outputs[0].capacity);
}
// Deletes the player's score and returns the CKB it was holding.
export async function prepareReclaim() {
  const old = await mine();
  if (!old.length) throw new Error('This wallet has no score saved here.');
  const tx = ccc.Transaction.from({});
  old.forEach(c => tx.addInput(c));
  return finish(tx, old, 0n);
}
async function finish(tx, old, held) {
  await tx.addCellDepsOfKnownScripts(client, ccc.KnownScript.AlwaysSuccess);
  try {
    await tx.completeInputsByCapacity(signer);
    await tx.completeFeeBy(signer);
  } catch (e) {
    if (e instanceof ccc.ErrorTransactionInsufficientCapacity) throw Object.assign(new Error(`This wallet needs about ${ckb(e.amount)} more CKB.`), { poor: true });
    throw e;
  }
  const before = old.reduce((n, c) => n + c.cellOutput.capacity, 0n);
  return { tx, held: ckb(held), before: ckb(before), fee: ckb(await tx.getFee(client)) };
}
const ckb = n => { const v = Number(ccc.fixedPointToString(n)); return v >= 1 ? Math.ceil(v).toLocaleString() : v.toPrecision(2); };
export const send = p => signer.sendTransaction(p.tx);
