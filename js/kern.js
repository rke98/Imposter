// Gedeelde kern: toestand, hulpjes, figuurtjes, en schermen die elk spel gebruikt.
// Een spel meldt zich aan met GAMES.push({...}); zie README.md voor de velden.
const GAMES = [];
const MIN = 3, MAX = 16, KEY = 'imposter-v1';

// ---------- Toestand ----------
let S = {
  v: 2, screen: 'home', game: null, nextId: 5,
  players: [1, 2, 3, 4].map(id => ({ id, name: '' })),
  scores: {}, opt: {}, used: {}, known: {}, round: null
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const game = () => GAMES.find(g => g.id === S.game);
const opt = () => S.opt[S.game];

// ---------- Hulpjes ----------
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const cap = s => s[0].toUpperCase() + s.slice(1);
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
    const mine = used.filter(u => items.some(x => key(x) === u)), keep = mine.slice(-Math.floor(items.length / 3));
    S.used[S.game] = used.filter(u => !mine.includes(u) || keep.includes(u));
    pool = items.filter(x => !keep.includes(key(x)));
  }
  const x = pool[rnd(pool.length)];
  S.used[S.game].push(key(x));
  return x;
}
const scoreOf = id => S.scores[S.game]?.[id] || 0;
const addScore = (id, n) => { (S.scores[S.game] ??= {})[id] = scoreOf(id) + n; };

// ---------- Geluid en klok ----------
let audio;
// iPhones laten geluid alleen toe als het in een tik begint; daarna mag de klok ook geluid maken.
const unlock = () => { try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== 'running') audio.resume(); } catch {} };
document.addEventListener('click', unlock, true);
function beep(freq = 660, ms = 120) {
  try {
    unlock();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.value = freq; g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + ms / 1000);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + ms / 1000);
  } catch {}
}
// round.timer = { left: seconden, end: tijdstip of null als de klok stilstaat }
const clockText = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, 0);
const clock = () => `<div class="clock" id="clock" role="timer">${clockText(S.round.timer.left)}</div>`;
let wake;
const runClock = () => {
  const t = S.round.timer; t.end = Date.now() + t.left * 1000; t.begun = true;
  try { navigator.wakeLock?.request('screen').then(w => wake = w, () => {}); } catch {}
};
const stopClock = () => { if (S.round?.timer) S.round.timer.end = null; wake?.release?.().catch(() => {}); wake = null; };
setInterval(() => {
  const t = S.round?.timer;
  if (!t?.end) return;
  const left = Math.max(0, Math.ceil((t.end - Date.now()) / 1000));
  if (left === t.left) return;
  t.left = left;
  if (t.tick) beep(left % 2 ? 190 : 150, 45); // een bom verklapt niet hoelang nog
  else if (left > 0 && left <= 5) beep(520, 90);
  if (!left) { stopClock(); beep(300, 700); dlg.close(); game().timeUp(); return render(); }
  const c = document.getElementById('clock'); if (c) c.textContent = clockText(left);
  save();
}, 200);

// ---------- Figuurtjes ----------
const COL = ['#1f6fd6', '#f2b705', '#7b3fc4', '#0f9d8a', '#e8590c', '#d6247e', '#3d4a5c', '#69a81e', '#8a4b2a', '#16a3d9', '#c2a3ff', '#ffffff', '#c1121f', '#1b4332', '#ff8fab', '#5c677d'];
const HAT = [
  '<path d="M50 16C36 14 34 4 42-6c4 8 18 8 22 20z" fill="C"/>',
  '<path d="M33-14h34l-3 32H36z" fill="#240811"/><path d="M35 6h30l-1 7H36z" fill="#b5153a"/><path d="M22 16h56v6H22z" fill="#240811"/>',
  '<path d="M30 20 27-4l12 10L50-9 61 6 73-4l-3 24z" fill="#ffd23f"/><path d="M50-9 61 6 73-4l-3 24H50z" fill="#dc9f00"/>',
  '<path d="M27 32 22 0l20 16zM73 32 78 0 58 16z" fill="C"/>',
  '<path d="M30 20C28-6 72-6 70 20z" fill="#5b3420"/><path d="M50 0C64 0 71 6 70 20H50z" fill="#40220f"/><path d="M20 18h60v6H20z" fill="#40220f"/>',
  '<path d="M18 22Q50-2 82 22 50 14 18 22z" fill="#240811"/><path d="M62 12C70-12 88-14 92-8 86-4 78 8 66 14z" fill="#8ff0cf"/>'
];
// mood: '' gewoon, 'evil' ontmaskerd. extra: losse svg erbovenop.
function sprite(c, hat, look = 0, mood = '', extra = '') {
  const eyes = mood === 'evil'
    ? '<path d="M35 40l13 6c-1 6-11 6-13-6zM65 40l-13 6c1 6 11 6 13-6z" fill="#fff"/><circle cx="43" cy="45.5" r="2" fill="#b5153a"/><circle cx="57" cy="45.5" r="2" fill="#b5153a"/><path d="M39 55q11 9 22 0-2 10-11 10t-11-10z" fill="#fff"/>'
    : `<ellipse cx="42" cy="46" rx="5.5" ry="7" fill="#fff"/><ellipse cx="58" cy="46" rx="5.5" ry="7" fill="#fff"/><circle cx="${42 + look}" cy="47" r="3" fill="#240811"/><circle cx="${58 + look}" cy="47" r="3" fill="#240811"/>`;
  return `<svg class="fig" viewBox="0 -18 100 142" aria-hidden="true"><ellipse cx="54" cy="119" rx="46" ry="5" fill="#240811" opacity=".25"/>
<path d="M50 14C28 14 22 36 22 52 13 72 8 96 6 119q44 6 88 0C92 96 87 72 78 52 78 36 72 14 50 14z" fill="${c}"/>
<path d="M50 14c22 0 28 22 28 38 9 20 14 44 16 67q-14 2-28 3C72 92 70 66 62 60z" fill="#240811" opacity=".22"/>
<path d="M27 50C18 72 14 94 12 113" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/>
<ellipse cx="50" cy="48" rx="20" ry="22" fill="#240811"/>${eyes}<circle cx="50" cy="76" r="5" fill="#ffd23f" stroke="#240811" stroke-width="2"/>
${hat.replaceAll('"C"', `"${c}"`)}${extra}</svg>`;
}
const fig = (p, evil) => { const i = p.id - 1; return sprite(COL[i % COL.length], HAT[(i + Math.floor(i / 12)) % HAT.length], [-2.5, 2.5, 0, 2, -2][i % 5], evil ? 'evil' : ''); };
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

let left = 3, timer;
const VIEW = {
  home: () => `<div class="stage home"><div class="in"><h1 tabindex="-1">Kies een spel</h1><p>Eén gsm voor de hele groep. Bij elk spel staat eerst de uitleg.</p>
${[['rol', 'Wie is het?'], ['klok', 'Tegen de klok'], ['samen', 'Lachen en raden']].map(([id, title]) => `<h2 class="shelf">${title}</h2><ul class="games">${GAMES.filter(g => g.group === id).map(g => `<li><button class="tile" data-look="${g.id}" data-a="open" data-v="${g.id}">${g.art()}<span><span class="big">${g.name}</span>${g.pitch}<small>${g.min} tot ${MAX} spelers, ${g.time}</small></span></button></li>`).join('')}</ul>`).join('')}</div></div>`,

  intro() {
    const g = game(), n = S.players.length, short = g.min - n;
    return `<div class="stage"><div class="in"><button class="link back" data-a="menu">‹ Alle spellen</button><h1 tabindex="-1">${g.name}</h1><p>${g.pitch}</p></div></div>
<div class="body"><div class="in"><section><details id="how" ${S.known[g.id] ? '' : 'open'}><summary>Zo speel je</summary>${steps(g)}</details></section></div></div>
<div class="stage"><div class="in"><h2>Wie speelt er mee?</h2><p>Zet de spelers in de volgorde waarin jullie zitten.</p>
<ul class="cast">${S.players.map((p, i) => `<li>${fig(p)}<input id="name-${p.id}" data-id="${p.id}" value="${esc(p.name)}" placeholder="Speler ${i + 1}" aria-label="Naam van speler ${i + 1}" maxlength="14" autocomplete="off" enterkeyhint="next">${n > MIN ? `<button class="x" data-a="del" data-v="${p.id}" aria-label="${esc(nameOf(p))} verwijderen"><span>×</span></button>` : ''}</li>`).join('')}
${n < MAX ? '<li><button class="add" data-a="add">Speler toevoegen</button></li>' : ''}</ul></div></div>
<div class="body"><div class="in">${g.options()}
${S.players.some(p => scoreOf(p.id)) ? `<section><h2>Scorebord</h2>${ranking()}<button class="link" data-a="reset">Scores wissen</button></section>` : ''}</div></div>
${dock(go('start', short > 0 ? `Nog ${short} ${short > 1 ? 'spelers' : 'speler'} nodig` : 'Start', short > 0))}`;
  },

  // Aftellen en tegelijk wijzen
  count: () => `<div class="stage solo mid"><div class="in"><h1 class="count" tabindex="-1" aria-live="assertive">${left}</h1></div></div>`,
  now: () => `<div class="stage solo mid"><div class="in"><h1 class="count now" tabindex="-1">Wijs!</h1><p>${game().nowText?.() ?? 'Blijf wijzen en tel de vingers.'}</p></div></div>
${dock(go('counted', 'Vingers geteld'), link('recount', 'Opnieuw aftellen'))}`
};
function tick() {
  if (S.screen !== 'count') return;
  if (--left) { timer = setTimeout(tick, 1000); beep(); } else { S.screen = 'now'; beep(990, 500); }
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
  dlg.showModal();
}
// Mededeling met alleen een knop om verder te gaan
const tell = (q, text, fn = () => {}) => { ask(q, text, 'Begrepen', fn); document.getElementById('ask-no').hidden = true; };
document.getElementById('ask-no').onclick = () => dlg.close();
document.getElementById('rules-ok').onclick = () => document.getElementById('rules').close();

// ---------- Bediening die elk spel deelt ----------
const leave = () => { stopClock(); S.round = null; S.screen = 'intro'; };
const DO = {
  open(v) { S.game = v; S.screen = 'intro'; },
  menu() { S.game = null; S.screen = 'home'; },
  add() { S.players.push({ id: S.nextId++, name: '' }); },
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
    document.getElementById('rules-in').innerHTML = `<h2>Zo speel je ${game().name}</h2>${steps(game())}`;
    const d = document.getElementById('rules'); d.showModal(); d.scrollTop = 0;
  },
  stop() { ask('Dit spel stoppen?', 'Wat nu bezig is, vervalt.', 'Stoppen', () => { leave(); render(); }); },
  home: leave,
  count() { clearTimeout(timer); left = 3; S.screen = 'count'; beep(); timer = setTimeout(tick, 1000); },
  recount() { S.screen = game().pointScreen; },
  counted() { S.round.accused = []; S.screen = game().accuseScreen; },
  run() { runClock(); lock(400); }, // op dezelfde plek verschijnt een andere knop
  pause() { stopClock(); }
};

// ---------- Tekenen op het scherm ----------
let shown = '', lockedUntil = 0;
const locked = () => performance.now() < lockedUntil;
const lock = ms => { lockedUntil = performance.now() + ms; };
function render() {
  const key = [S.game, S.screen, S.round?.turn, S.round?.step].join();
  document.body.dataset.look = S.game || 'imposter';
  app.innerHTML = (VIEW[S.screen] || game().views[S.screen])();
  save();
  if (key !== shown) {
    // Kort slot: een dubbele tik mag de kaart van de volgende speler niet openen.
    if (shown) { lock(400); app.querySelector('h1')?.focus({ preventScroll: true }); }
    scrollTo(0, 0);
    shown = key;
  }
}
