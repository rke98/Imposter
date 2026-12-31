// Gedeelde kern: toestand, hulpjes, figuurtjes, en schermen die elk spel gebruikt.
// Een spel meldt zich aan met GAMES.push({...}); zie README.md voor de velden.
const GAMES = [];
const MIN = 2, MAX = 16, KEY = 'imposter-v1';

// ---------- Toestand ----------
let S = {
  v: 2, screen: 'home', game: null,
  players: [1, 2, 3, 4].map(id => ({ id, name: '' })),
  scores: {}, opt: {}, used: {}, known: {}, keep: {}, part: null, round: null
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const game = () => GAMES.find(g => g.id === S.game);
const opt = () => S.opt[S.game];

// ---------- Hulpjes ----------
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const cap = s => s.replace(/^(ij|.)/, c => c.toUpperCase()); // ook “IJsje”
const longest = s => Math.max(6, ...s.split(/[\s-]/).map(w => w.length));
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' en ' + a.at(-1);
const nameOf = p => p.name.trim() || 'Speler ' + (S.players.indexOf(p) + 1);
const byId = id => S.players.find(p => p.id === id);
const nm = id => nameOf(byId(id));
// Eerlijk toeval, zonder voorkeur voor lage getallen
const rnd = n => {
  const b = new Uint32Array(1), top = Math.floor(2 ** 32 / n) * n;
  do crypto.getRandomValues(b); while (b[0] >= top);
  return b[0] % n;
};
const shuffle = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
// Kiest iets dat nog niet aan bod kwam. Is alles geweest, dan begint de lijst opnieuw,
// behalve het laatste derde: zo komt niets kort na elkaar terug.
function fresh(items, key = x => x) {
  const used = S.used[S.game] ??= [];
  let pool = items.filter(x => !used.includes(key(x)));
  if (!pool.length) {
    const mine = used.filter(u => items.some(x => key(x) === u)), keep = mine.slice(mine.length - Math.floor(items.length / 3)); // niet slice(-n): bij n = 0 is dat alles
    S.used[S.game] = used.filter(u => !mine.includes(u) || keep.includes(u));
    pool = items.filter(x => !keep.includes(key(x)));
  }
  const x = pool[rnd(pool.length)];
  S.used[S.game].push(key(x));
  return x;
}
const scoreOf = id => S.scores[S.game]?.[id] || 0;
const addScore = (id, n) => { (S.scores[S.game] ??= {})[id] = scoreOf(id) + n; };

// ---------- Klok ----------
// round.timer = { left: seconden, end: tijdstip of null als de klok stilstaat }
const clockText = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, 0);
const clock = () => `<div class="clock" id="clock" role="timer">${clockText(S.round.timer.left)}</div>`;
let wake;
const letSleep = () => { wake?.release().catch(() => {}); wake = null; };
// Houdt het scherm aan. Stopt de klok terwijl de browser nog antwoordt, dan mag het scherm meteen weer uit.
const stayAwake = () => { try { navigator.wakeLock?.request('screen').then(w => { letSleep(); wake = w; if (!S.round?.timer?.end) letSleep(); }, () => {}); } catch {} };
const runClock = () => { const t = S.round.timer; t.end = Date.now() + t.left * 1000; t.begun = true; stayAwake(); };
const stopClock = () => { if (S.round?.timer) S.round.timer.end = null; letSleep(); };
// ---------- Stille seinen ----------
// Alleen de Tikkende bom maakt geluid, als dat aan staat (zie bom.js). Wat iedereen moet merken, komt als kleur over het hele scherm, en op Android ook als trilling.
const tril = patroon => { try { navigator.vibrate?.(patroon); } catch {} };
const SEIN = {
  goed: [40, 600], fout: [[70, 60, 70], 700], haast: [30, 700], // een gekleurde rand
  om: [[350, 150, 350], 1800, 'Tijd!'], boem: [[400, 80, 600], 1500, 'Boem!'] // een vol scherm, dat meteen ook tikken tegenhoudt
};
let seinWeg;
function sein(naam) {
  const [patroon, duur, woord = ''] = SEIN[naam], e = document.getElementById('sein');
  tril(patroon); clearTimeout(seinWeg);
  // Bij Kop op! staat de gsm dwars: het woord draait mee.
  e.className = ''; void e.offsetWidth; e.className = naam + (['rechts', 'links'].map(k => app.querySelector('.kop.' + k) ? ' ' + k : '').join(''));
  e.innerHTML = woord && `${naam === 'boem' ? poster('boem') : ''}<b>${woord}</b>`;
  seinWeg = setTimeout(() => { e.className = ''; e.innerHTML = ''; }, duur);
}
// De bom klopt sneller en het scherm kleurt roder met de tijd die voorbij is. Hoelang er nog rest, verklapt dat dus niet.
function lont(t) {
  const nu = Date.now();
  if (!(t.tik > nu - 400)) t.tik = nu;
  if (t.tik > nu) return;
  t.brandt = (t.brandt || 0) + 1; t.tik += Math.max(300, 950 - t.brandt * 11);
  tril(20); game().tik?.();
  app.querySelector('.hitte')?.style.setProperty('opacity', hitte(t));
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) app.querySelector('.bomb')?.animate([{ transform: `scale(${1.04 + hitte(t) * .07}) rotate(${t.brandt % 2 ? 4 : -4}deg)` }, { transform: 'none' }], 260);
}
const hitte = t => Math.min(1, (t.brandt || 0) / 68);
setInterval(() => {
  const t = S.round?.timer;
  if (!t?.end) return;
  if (t.tick) lont(t);
  const left = Math.max(0, Math.ceil((t.end - Date.now()) / 1000));
  if (left === t.left) return;
  t.left = left;
  if (!t.tick && left > 0 && left <= 5) sein('haast');
  if (!left) { stopClock(); sein(t.tick ? 'boem' : 'om'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); game().timeUp(); return render(); }
  const c = document.getElementById('clock'); if (c) c.textContent = clockText(left);
  save();
}, 100);

// Papiersnippers voor een hoogtepunt: achter de figuren (feest), of één keer over het hele scherm (snips('val')).
const snips = (c = '') => `<div class="snips ${c}" aria-hidden="true">${Array.from({ length: 30 }, (_, i) =>
  `<i style="left:${(i * 37 + 3) % 97}%;top:${(i * 29) % 90}%;rotate:${i * 53}deg;background:${['#e3122c', K, '#fff', '#2f6bff'][i % 4]};--d:${(i * 7 % 20) / 20}s"></i>`).join('')}</div>`;
const feest = figs => `<div class="feest">${snips()}${figs}</div>`;
// Zonder namen heet iedereen “Speler 1”. Daarom vraagt de startpagina eerst de namen, tot er minstens één is ingevuld.
const introDock = () => {
  const short = game().min - S.players.length;
  if (short > 0) return dock(go('start', `Nog ${short} ${short > 1 ? 'spelers' : 'speler'} nodig`, true));
  return S.players.some(p => p.name.trim()) ? dock(go('start', 'Start')) : dock(go('names', 'Vul de namen in'), link('start', 'Start zonder namen'));
};
const crowd = () => `<div class="duo">${S.players.slice(0, 6).map(p => fig(p).replace('class="fig"', 'class="fig" style="width:min(27vw,110px)"')).join('')}</div>`;

// ---------- Bouwstenen voor schermen ----------
const press = (a, v, on, label) => `<button class="opt" data-a="${a}" data-v="${esc(v)}" aria-pressed="${on}">${esc(label)}</button>`;
const choice = (title, key, vals, note = '', cur = opt()[key]) => `<section><h2>${title}</h2><div class="opts">${vals.map(([v, l]) => press('opt', key + ':' + JSON.stringify(v), cur === v, l ?? v)).join('')}</div>${note ? `<p class="note">${note}</p>` : ''}</section>`;
const go = (a, label, off) => `<button class="go" data-a="${a}" ${off ? 'disabled' : ''}>${label}</button>`;
const link = (a, label) => `<button class="link" data-a="${a}">${label}</button>`;
const dock = (main, links = '') => `<div class="dock"><div class="in">${main}${links ? `<p>${links}</p>` : ''}</div></div>`;
const LEAVE = link('rules', 'Uitleg') + link('stop', 'Stoppen');
const passTo = (p, line, a, label, extra = '') => `<div class="stage solo"><div class="in"><p>${line}</p>
<h1 class="fit" style="--n:${longest(nameOf(p))}" tabindex="-1">${esc(nameOf(p))}</h1>${extra}${fig(p)}</div></div>${dock(go(a, label), LEAVE)}`;
const steps = g => `<ol class="steps">${g.steps.map(([t, d]) => `<li><div><b>${t}</b>${d}</div></li>`).join('')}</ol><p class="note">${g.points}</p>`;
const ranking = (gain, evil = []) => `<ol class="rows">${[...S.players].sort((a, b) => scoreOf(b.id) - scoreOf(a.id)).map(p =>
  `<li>${fig(p, evil.includes(p.id))}<b>${esc(nameOf(p))}${evil.includes(p.id) ? ` <span class="tag">${game().role.one}</span>` : ''}${gain ? `<small>${gain[p.id] ? '+' + gain[p.id] : 'geen punten'} deze ronde</small>` : ''}</b><span class="num">${scoreOf(p.id)}</span></li>`).join('')}</ol>`;

const pickList = (ps, on) => `<ul class="pick">${ps.map(p => `<li><button data-a="pick" data-v="${p.id}" aria-pressed="${on.includes(p.id)}">${fig(p)}${esc(nameOf(p))}</button></li>`).join('')}</ul>`;

// De vier afdelingen van het hoofdscherm. Een onderdeel hoort bij een afdeling via zijn group.
const PARTS = [
  { id: 'spel', name: 'Spelletjes', line: 'Bluffen, raden en winnen', intro: 'Bluffen, raden en winnen. Bij elk spel lees je eerst de uitleg.', groups: [['rol', 'Zoek de verrader'], ['klok', 'Tegen de klok'], ['samen', 'Aanwijzen en aanvoelen']] },
  { id: 'praten', name: 'Praten', line: 'Vragen, keuzes en bekentenissen', intro: 'Wat jullie elkaar normaal niet vragen. Wat hier gezegd wordt, blijft hier.', groups: [['praten']] },
  { id: 'maken', name: 'Woord en beeld', line: 'Tekenen, fluisteren, liegen en schandalen', intro: 'Niemand ziet het geheel tot het te laat is. Talent is niet nodig, schaamte ook niet.', groups: [['maken']] },
  { id: 'beleven', name: 'Duistere zaken', line: 'Moord, een rechtbank, raadsels en geheime missies', intro: 'Er is een lijk, een kluis of een geheim. Meestal zijn jullie zelf verdacht.', groups: [['beleven']] }
];
const partOf = g => PARTS.find(p => p.groups.some(([id]) => id === g.group));
const how = g => partOf(g).id === 'spel' ? 'Zo speel je' : 'Zo werkt het';
const tile = (g, wide) => `<li${wide ? ' class="wide"' : ''}><button class="tile" data-look="${g.id}" data-a="open" data-v="${g.id}">${poster(g.id)}<span><span class="big" style="--n:${g.name.length > 10 ? longest(g.name) : g.name.length};--len:${g.name.length}">${g.name}</span><small>${g.min}+ spelers, ${g.time.replace(' tot ', '-').replace('minuten', 'min')}</small><span class="pitch">${g.pitch}</span></span></button></li>`;

let left = 3, timer;
const VIEW = {
  home: () => `<div class="home front"><header class="mast"><div class="in"><h1 tabindex="-1">Wat doen we vanavond?</h1></div></header>
<ul class="parts">${PARTS.map(p => `<li><button class="tile" data-look="${p.id}" data-a="part" data-v="${p.id}">${poster(p.id)}<span><span class="big" style="--n:10">${p.name}</span><span class="pitch">${p.line}</span></span></button></li>`).join('')}</ul>${GAMES.map(g => [g, g.banner?.()]).filter(([, b]) => b).map(([g, [t, s]]) => `<button class="loopt" data-look="${g.id}" data-a="open" data-v="${g.id}"><span class="big">${t}</span><span>${s}</span></button>`).join('')}
<button class="lucky" data-a="lucky"><svg viewBox="96 74 100 116" aria-hidden="true">${ART.steen}</svg><span><span class="big">Kies voor ons</span><span>De app pikt er iets uit${S.players.some(p => p.name.trim()) ? ` voor ${S.players.length} spelers` : ''}</span></span></button></div>`,

  list() {
    const p = PARTS.find(o => o.id === S.part);
    return `<div class="home"><header class="mast"><div class="in"><button class="link back" data-a="top">‹ Hoofdscherm</button><h1 tabindex="-1">${p.name}</h1><p>${p.intro}</p></div></header>
${p.groups.map(([id, title]) => { const gs = GAMES.filter(g => g.group === id); return `${title ? `<h2 class="shelf">${title}</h2>` : ''}<ul class="games">${gs.map((g, i) => tile(g, !i || (gs.length % 2 === 0 && i === gs.length - 1))).join('')}</ul>`; }).join('')}</div>`;
  },

  intro() {
    const g = game(), n = S.players.length;
    return `<div class="stage hero"><div class="in"><button class="link back" data-a="menu">‹ ${partOf(g).name}</button><h1 style="--n:${longest(g.name)}" tabindex="-1">${g.name}</h1><p>${g.pitch}</p></div>${poster(g.id)}</div>
<div class="body"><div class="in"><section><details id="how" ${S.known[g.id] ? '' : 'open'}><summary>${how(g)}</summary>${steps(g)}</details></section></div></div>
<div class="stage"><div class="in"><h2>Wie speelt er mee?</h2><p>Vul de namen in, in de volgorde waarin jullie zitten. Zit iemand ergens anders? Houd het gezicht even vast en sleep het naar de juiste plaats.</p>
<ul class="cast">${S.players.map((p, i) => `<li><button class="pak" data-id="${p.id}" aria-label="${esc(nameOf(p))}, plaats ${i + 1} van ${n}. Verplaats met de pijltjes.">${fig(p)}</button><input id="name-${p.id}" data-id="${p.id}" value="${esc(p.name)}" placeholder="Speler ${i + 1}" aria-label="Naam van speler ${i + 1}" maxlength="14" autocomplete="off" enterkeyhint="next">${n > MIN ? `<button class="x" data-a="del" data-v="${p.id}" aria-label="${esc(nameOf(p))} verwijderen"><span>×</span></button>` : ''}</li>`).join('')}
${n < MAX ? '<li><button class="add" data-a="add">Speler toevoegen</button></li>' : ''}</ul></div></div>
<div class="body"><div class="in">${g.options()}
${S.players.some(p => scoreOf(p.id)) ? `<section><h2>Scorebord</h2>${ranking()}<button class="link" data-a="reset">Scores wissen</button></section>` : ''}</div></div>
${introDock()}`;
  },

  // Aftellen en tegelijk wijzen
  count: () => `<div class="stage solo mid"><div class="in"><h1 class="count" tabindex="-1" aria-live="assertive">${left}</h1></div></div>`,
  now: () => `<div class="stage solo mid"><div class="in">${poster('wievanons', 'fig point')}<h1 class="count now" tabindex="-1">Wijs!</h1><p>${game().nowText?.() ?? 'Blijf wijzen en tel de vingers.'}</p></div></div>
${dock(go('counted', 'Vingers geteld'), link('recount', 'Opnieuw aftellen'))}`
};
function tick() {
  if (S.screen !== 'count') return;
  if (--left) { timer = setTimeout(tick, 1000); tril(30); } else { S.screen = 'now'; tril(200); }
  render();
}

// ---------- Vensters ----------
const dlg = document.getElementById('ask');
function ask(q, text, yes, fn) {
  document.getElementById('ask-no').hidden = false;
  document.getElementById('ask-q').textContent = q;
  document.getElementById('ask-t').textContent = text;
  const y = document.getElementById('ask-yes');
  y.textContent = yes;
  y.onclick = () => { dlg.close(); fn(); };
  dlg.showModal(); pas();
}
// Mededeling met alleen een knop om verder te gaan
const tell = (q, text, fn = () => {}) => { ask(q, text, 'Begrepen', fn); document.getElementById('ask-no').hidden = true; };
document.getElementById('ask-no').onclick = () => dlg.close();
document.getElementById('rules-ok').onclick = () => document.getElementById('rules').close();

// ---------- Bediening die elk spel deelt ----------
const leave = () => { stopClock(); S.round = null; S.screen = 'intro'; };
const DO = {
  top() { S.game = null; S.part = null; S.screen = 'home'; },
  part(v) { S.part = v; S.screen = 'list'; },
  open(v) { S.game = v; S.part = partOf(game()).id; S.screen = 'intro'; },
  menu() { S.part = partOf(game()).id; S.game = null; S.screen = 'list'; },
  // Iets willekeurigs dat past bij het aantal spelers, en niet twee keer na elkaar hetzelfde
  lucky() { const fit = GAMES.filter(g => g.min <= S.players.length && g.id !== S.lucky && !g.banner?.()); S.lucky = fit[rnd(fit.length)].id; DO.open(S.lucky); },
  names() {}, // start.js zet de cursor in het eerste vakje
  // Het nummer bepaalt gezicht en stiftkleur (16 stuks): neem het laagste dat nog vrij is, dan lijken er geen twee op elkaar.
  add() { let id = 1; while (S.players.some(p => (p.id - id) % MAX === 0)) id++; S.players.push({ id, name: '' }); },
  del(v) {
    const p = byId(+v), has = Object.values(S.scores).some(s => s[p.id]);
    const away = () => { S.players = S.players.filter(o => o !== p); for (const s of Object.values(S.scores)) delete s[p.id]; };
    if (!has) return away();
    ask(`${nameOf(p)} verwijderen?`, 'De punten van deze speler verdwijnen ook.', 'Verwijderen', () => { away(); render(); });
  },
  opt(v) { const i = v.indexOf(':'); opt()[v.slice(0, i)] = JSON.parse(v.slice(i + 1)); },
  reset() { ask('Scores wissen?', `Iedereen begint bij ${game().name} terug op nul.`, 'Wissen', () => { delete S.scores[S.game]; render(); }); },
  start() {
    const names = S.players.map(p => nameOf(p).toLowerCase()), dup = S.players.find((p, i) => names.indexOf(names[i]) !== i);
    if (dup) return ask(`Er zijn twee spelers met de naam ${nameOf(dup)}`, 'Geef iedereen een andere naam, anders weet niemand wie aan de beurt is.', 'Naam aanpassen', () => { S.screen = 'intro'; render(); document.getElementById('name-' + dup.id).focus(); });
    S.known[S.game] = true;
    game().start();
  },
  rules() {
    document.getElementById('rules-in').innerHTML = `<h2>${game().name}: ${how(game()).toLowerCase()}</h2>${steps(game())}`;
    const d = document.getElementById('rules'); d.showModal(); pas(); d.scrollTop = 0;
  },
  stop() {
    if (app.querySelector('[data-a="home"]')) return leave(); // een eindscherm: er is niets meer te verliezen
    ask('Wil je stoppen?', 'Wat nu bezig is, vervalt.', 'Stoppen', () => { leave(); render(); });
  },
  home: leave,
  count() { clearTimeout(timer); left = 3; S.screen = 'count'; tril(30); timer = setTimeout(tick, 1000); },
  recount() { S.screen = game().pointScreen; },
  counted() { S.round.accused = []; S.screen = game().accuseScreen; },
  run() { runClock(); lock(400); }, // op dezelfde plek verschijnt een andere knop
  pause() { stopClock(); }
};

// ---------- Terugknop van de gsm ----------
// Terug gaat één scherm hoger in plaats van de app te sluiten; midden in een spel vraagt de app het eerst.
let trapped = false;
function trap() {
  if (trapped || S.screen === 'home') return;
  try { history.pushState({ app: 1 }, ''); trapped = true; } catch {}
}
try { trapped = !!history.state?.app; } catch {}
window.addEventListener('popstate', () => {
  trapped = false;
  const open = document.querySelector('dialog[open]');
  if (open) open.close();
  else if (S.screen === 'list') DO.top();
  else if (S.screen === 'intro') DO.menu();
  else if (S.screen !== 'home') (game().actions?.stop || DO.stop)();
  render(); trap();
});

// ---------- Tekst die altijd past ----------
// Tekst krimpt tot het langste woord op één regel past, en een kaartje tot alles erop staat.
// Zo klopt het ook met lange namen, met grotere tekst (een instelling van de gsm) of met een ander lettertype.
const binnen = e => { const c = getComputedStyle(e); return e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); };
function pas() {
  const bereik = document.createRange(), vak = [];
  document.body.classList.add('meet'); // scheve en bewegende blokken staan recht tijdens het meten
  for (const e of document.querySelectorAll('#app *,dialog[open] *')) {
    const tekst = [...e.childNodes].filter(n => n.nodeType === 3 && n.data.trim());
    if (!tekst.length || e.closest('svg') || /^(INPUT|TEXTAREA)$/.test(e.tagName)) continue;
    let blok = e; while (getComputedStyle(blok).display === 'inline') blok = blok.parentElement;
    if (blok.clientWidth) vak.push({ e, tekst, blok });
  }
  for (const { e } of vak) { e.dataset.vol ??= e.style.fontSize; e.style.fontSize = e.dataset.vol; e.style.overflowWrap = 'normal'; }
  for (let i = 0; i < 4; i++) {
    const krap = [];
    for (const { e, tekst, blok } of vak) {
      const plek = Math.min(binnen(blok), binnen(blok.parentElement)), px = parseFloat(getComputedStyle(e).fontSize);
      if (px <= 12) continue;
      const breed = Math.max(...tekst.flatMap(n => { bereik.selectNodeContents(n); return [...bereik.getClientRects()].map(r => r.width); }));
      if (breed > plek - .5) krap.push([e, Math.max(12, Math.floor(px * (plek - .5) / breed * 10 - 2) / 10)]);
    }
    if (!krap.length) break;
    for (const [e, px] of krap) e.style.fontSize = px + 'px';
  }
  for (const { e } of vak) e.style.overflowWrap = '';
  for (const e of app.querySelectorAll('.card,.kop-vak')) {
    const vel = e.querySelector('.kop-midden') || e.firstElementChild, h = e.querySelector('h1'), vol = () => vel.scrollHeight > vel.clientHeight + 1;
    e.classList.remove('ruim');
    let px = parseFloat(getComputedStyle(h).fontSize);
    while (vol() && px > 26) h.style.fontSize = (px = Math.max(26, px * .94)) + 'px';
    if (vol()) e.classList.add('ruim'); // dan groeit het kaartje zelf
  }
  document.body.classList.remove('meet');
}
let pasBreed = innerWidth;
addEventListener('resize', () => { if (innerWidth !== pasBreed) { pasBreed = innerWidth; pas(); } });
app.addEventListener('toggle', pas, true);
document.fonts?.ready.then(pas); document.fonts?.addEventListener?.('loadingdone', pas);

// ---------- Tekenen op het scherm ----------
let shown = '', lockedUntil = 0;
const locked = () => performance.now() < lockedUntil;
const lock = ms => { lockedUntil = performance.now() + ms; };
function render() {
  const key = [S.part, S.game, S.screen, S.round?.turn, S.round?.step].join();
  document.body.dataset.look = S.game || 'home';
  document.body.dataset.screen = S.screen;
  app.innerHTML = (game()?.views?.[S.screen] || VIEW[S.screen])();
  // Blijft er onderaan ruimte over, dan komt daar de prent van het spel.
  const room = app.querySelector('.stage[style*="flex:1"]');
  if (room) room.insertAdjacentHTML('beforeend', `<div class="prop">${game().prop?.() ?? poster(S.game)}</div>`);
  pas();
  save();
  if (key !== shown) {
    // Kort slot: een dubbele tik mag de kaart van de volgende speler niet openen.
    if (shown) { lock(400); app.querySelector('h1')?.focus({ preventScroll: true }); }
    scrollTo(0, 0);
    shown = key;
    trap();
  }
}
