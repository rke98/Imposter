// Koppelt de bediening en start het spel, met wat op dit toestel bewaard is.
app.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || (locked() && b.dataset.a !== 'pause')) return;
  const { a, v } = b.dataset;
  (game()?.actions?.[a] || DO[a]).call(game()?.actions, v);
  render();
  if (a === 'names') { const i = app.querySelector('.cast input'); i.focus({ preventScroll: true }); i.closest('.stage').scrollIntoView(); }
  else if (a === 'add') document.getElementById('name-' + S.players.at(-1).id)?.focus();
  else if (v && ['opt', 'cat', 'pick', 'mark', 'fix', 'strike', 'judge'].includes(a)) app.querySelector(`[data-a="${a}"][data-v="${CSS.escape(v)}"]`)?.focus({ preventScroll: true });
});
app.addEventListener('input', e => {
  const w = e.target.dataset.w;
  if (w) { S.round.draft[w] = e.target.value; return save(); }
  const p = byId(+e.target.dataset.id); if (!p) return;
  p.name = e.target.value; save();
  const main = app.querySelector('.dock .go').dataset.a;
  if (S.screen === 'intro' && (main === 'names') === S.players.some(o => o.name.trim())) app.querySelector('.dock').outerHTML = introDock();
});
app.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
  const all = [...app.querySelectorAll('input')], n = all[all.indexOf(e.target) + 1];
  n ? n.focus() : e.target.blur();
});
app.addEventListener('toggle', e => { if (e.target.id === 'how') { S.known[S.game] = !e.target.open; save(); } }, true);
// Schermen met een geheim, en waarheen ze terugvallen. Een spel vult aan met hide: { scherm: scherm }.
function conceal() {
  const to = { card: 'pass', ...game()?.hide }[S.screen];
  if (to) S.screen = to;
  return !!to;
}
// Een open kaart gaat dicht zodra het scherm vergrendelt of je van app wisselt.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  if (conceal()) render();
  if (S.screen === 'play') { stopClock(); render(); }
});
// Na het ontgrendelen blijft het scherm weer aan zolang de klok loopt.
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.round?.timer?.end) stayAwake(); });

// Versie 1 kende alleen Imposter: namen, punten en instellingen gaan mee.
const upgrade = d => ({
  ...S, screen: 'intro', game: 'imposter',
  players: d.players.map(({ id, name }) => ({ id, name })),
  scores: { imposter: Object.fromEntries(d.players.map(p => [p.id, p.score || 0])) },
  opt: { imposter: { traitors: d.traitors || 1, hint: !!d.hint, cats: d.cats || CATS } },
  used: { imposter: d.used || [] }
});
try { history.scrollRestoration = 'manual'; } catch {} // elk scherm begint bovenaan, ook na herladen
function boot() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(KEY)); } catch {}
  const blank = S;
  if (d?.players?.length >= MIN) S = d.v === 2 ? { ...S, ...d } : upgrade(d);
  for (const k of ['scores', 'opt', 'used', 'known', 'keep']) S[k] ||= blank[k];
  for (const g of GAMES) S.opt[g.id] = { ...g.defaults, ...S.opt[g.id] };
  const o = S.opt.imposter;
  o.cats = (o.cats || []).filter(c => WORDS[c]);
  // Nieuwe categorie: één keer aanzetten voor wie alles aan had staan.
  if (!o.cats.length || (!S.known.nacht && CATS.every(c => o.cats.includes(c) || c === 'Na middernacht'))) o.cats = CATS;
  S.known.nacht = true;
  if (!DIL_SOORT.some(([k]) => k === S.opt.dilemma.soort)) S.opt.dilemma.soort = 'alles'; // de soorten kregen andere namen
  if (S.round?.timer) S.round.timer.end = null;
  if (S.screen === 'list' && !PARTS.some(p => p.id === S.part)) S.screen = 'home';
  conceal();
  if (S.screen === 'count') S.screen = game()?.pointScreen;
  try { render(); } catch {
    // Onleesbare ronde: namen en punten blijven, het spel begint opnieuw.
    S.round = null; DO.top(); render();
  }
}
boot();
// Werkt ook zonder internet, en vanaf het beginscherm. Lukt dat niet, dan speelt alles gewoon verder.
addEventListener('load', () => navigator.serviceWorker?.register('sw.js').catch(() => {}));
// Er staat een nieuwe versie klaar. Midden in een spel wacht die tot de volgende keer dat de app opent.
navigator.serviceWorker?.addEventListener('message', e => { if (e.data === 'nieuw' && S.screen === 'home' && !document.querySelector('dialog[open]')) location.reload(); });
