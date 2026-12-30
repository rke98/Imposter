// Het gedrocht: hoofd, lijf en benen, elk door iemand anders, zonder elkaars deel te zien.
ART.monster = shape('M44-6 160-12 164 60 48 66z', '#fff') + shape('M30 70 146 64 150 134 34 140z', '#fff') + shape('M54 143 170 137 174 206 58 210z', '#fff')
  + shape('M66 60 60 26 74 8 80 22 102 10 124 18 134 2 146 24 146 56 122 58 120 64 90 66 88 59z', '#7b3fc4') + shape('M116 14 124 18 134 2 146 24 146 56 122 58 124 34z', '#4d2382') + '<circle cx="104" cy="32" r="13" fill="#fff"/><circle cx="107" cy="34" r="6" fill="#15110e"/>' + shape('M82 48 128 45 124 56 88 58z', K) + shape('M86 48 95 47.500 91 55zM102 47 111 46.500 107 54z', '#fff')
  + shape('M76 67 106 66 128 78 146 66 156 72 134 98 128 136 58 139 54 104 22 124 14 116 48 82z', '#e3122c') + shape('M106 66 128 78 146 66 156 72 134 98 128 136 104 137 112 100z', '#a50a20') + shape('M56 96 122 92 121 104 56 108zM57 118 122 114 121 126 58 130z', '#ffd21f')
  + shape('M82 142 98 141 100 176 122 186 120 198 84 200zM130 139 146 138 144 172 168 180 168 193 130 196z', K) + shape('M84 188 121 184 122 201 84 204zM130 183 168 179 170 196 130 200z', '#ff8a1f');

const MONSTER_DEEL = [
  { een: 'een hoofd', het: 'het hoofd', kort: 'Hoofd', tip: 'Eindig onderaan, bij de twee streepjes van de hals.' },
  { een: 'een lijf', het: 'het lijf', kort: 'Lijf', tip: 'Begin bij de hals bovenaan en eindig bij de heupen onderaan.' },
  { een: 'de benen', het: 'de benen', kort: 'Benen', tip: 'Begin bovenaan, bij de twee streepjes van de heupen.' }
];
const MONSTER_IDEE = [
  ['drie ogen', 'één gigantisch bloeddoorlopen oog', 'tanden als een zaag', 'een pornosnor', 'kapotte horens', 'een mislukte facelift', 'een slurf', 'een kroon die te klein is', 'een sigaar', 'een veel te lange tong', 'een blauw oog', 'opgespoten lippen', 'een neus als een kraan', 'een verband', 'een pruik die niet blijft zitten', 'wenkbrauwen die ruzie maken', 'een snavel', 'een zonnebril van de avond ervoor', 'wallen tot op de kin', 'twee monden'],
  ['zes armen', 'een bierbuik', 'vleugels die te klein zijn', 'een smoking', 'tentakels', 'een tatoeage van een ex', 'krabscharen', 'een openstaand hawaïhemd', 'heel veel borsthaar', 'een extra gezicht op de buik', 'een sixpack, van bier', 'één arm als hamer', 'een bh', 'stekels', 'een mes in de rug', 'een glas in elke hand', 'een navelpiercing', 'een derde tepel', 'een gouden ketting', 'ribben die eruit steken'],
  ['acht pootjes', 'netkousen', 'hoge hakken', 'kippenpoten', 'een staart', 'een string', 'één been en een wiel', 'zwemvliezen', 'sokken in sandalen', 'veel te lange tenen', 'een slakkenspoor', 'olifantenpoten', 'een broek op de enkels', 'behaarde knieën', 'een enkelband', 'jarretels', 'een houten been', 'een gipsbeen', 'een vissenstaart', 'knieën die achteruit buigen']
];
// Een naam bestaat uit drie delen, voor elk stuk van het monster één.
const MONSTER_NAAM = [
  ['Baron', 'Tante', 'Nonkel', 'Kapitein', 'Madame', 'Dokter', 'Escort', 'Graaf', 'Meester', 'Gravin', 'Opa', 'Oma', 'Koning', 'Ridder', 'Zuster', 'Professor', 'Generaal', 'Dictator', 'Keizerin', 'Neef', 'Buurvrouw', 'Pastoor', 'Inspecteur', 'Barones'],
  ['Slijm', 'Wiebel', 'Kwijl', 'Flap', 'Snot', 'Bibber', 'Pluis', 'Stink', 'Knor', 'Glibber', 'Drab', 'Snurk', 'Kwebbel', 'Schurft', 'Plak', 'Garnaal', 'Frituur', 'Zweet', 'Rammel', 'Puree', 'Hobbel', 'Smurrie', 'Jeuk', 'Boer', 'Zaag', 'Klots', 'Brokkel', 'Griezel', 'Schimmel', 'Knars'],
  ['teen', 'poot', 'knie', 'bil', 'hiel', 'been', 'staart', 'kuit', 'voet', 'dij', 'buik', 'nagel', 'stapper', 'hoef', 'sok', 'enkel', 'schoen', 'slof', 'vin', 'klauw']
];
const MONSTER_KLEUR = [['#15110e', 'Zwart'], ['#ffffff', 'Wit'], ['#e3122c', 'Rood'], ['#ffc400', 'Geel'], ['#1f6fd6', 'Blauw'], ['#2f9e44', 'Groen'], ['#9b4dd6', 'Paars']];
const MONSTER_DIK = [14, 34, 10]; // dun, dik, en de rand van een vlak
const MONSTER_H = 720; // een deel is 1000 breed en 720 hoog
const MONSTER_NAAD = [[425, 575], [330, 670]]; // de hals en de heupen, altijd op dezelfde plaats

// Verdeling: eerst alle hoofden, dan alle lijven, dan alle benen. De gsm gaat gewoon de kring rond.
// De volgorde van de monsters verschuift per deel, zodat niemand twee keer aan hetzelfde monster werkt (behalve met 2).
function monsterVerdeling(n, m) {
  let best = null;
  for (let a = 0; a < m; a++) for (let b = 0; b < m; b++) {
    let bad = 0;
    for (let j = 0; j < m; j++) {
      const [h, l, p] = [j, m + (j + a) % m, 2 * m + (j + b) % m].map(t => t % n);
      bad += 10 * (h === l) + 10 * (l === p) + (h === p);
    }
    if (!best || bad < best.bad) best = { bad, a, b };
  }
  // turn -> [monster, deel]
  return Array.from({ length: 3 * m }, (_, t) => { const deel = Math.floor(t / m); return [(t % m - [0, best.a, best.b][deel] + m) % m, deel]; });
}
// Weinig, gemiddeld of veel: met veel spelers volstaat het dat iedereen één of twee keer tekent.
const monsterKeuzes = n => n === 2 ? [1, 2, 3] : [Math.ceil(n / 3), Math.ceil(2 * n / 3), n];
const monsterAantal = n => monsterKeuzes(n)[opt().size ?? (n === 2 ? 1 : n < 5 ? 2 : n < 8 ? 1 : 0)];
const monsterSpeler = r => S.players[(r.start + r.turn) % S.players.length];
const monsterNaam = r => {
  const used = r.monsters.map(m => m.name);
  let s; do s = MONSTER_NAAM[0][rnd(MONSTER_NAAM[0].length)] + ' ' + MONSTER_NAAM[1][rnd(MONSTER_NAAM[1].length)] + MONSTER_NAAM[2][rnd(MONSTER_NAAM[2].length)]; while (used.includes(s));
  return s;
};

// ---------- Tekeningen als svg ----------
const monsterLijn = l => { const c = MONSTER_KLEUR[l.c][0]; return `<path d="${l.d}" stroke="${c}" stroke-width="${MONSTER_DIK[l.w]}" fill="${l.w === 2 ? c : 'none'}"/>`; };
// Korte aanzetlijntjes aan de randen; ze lopen door over de vouw, dus de delen sluiten altijd aan.
const monsterNaden = deel => `<path class="naad" d="${[deel < 2 && [MONSTER_NAAD[deel], MONSTER_H - 46, MONSTER_H + 20], deel > 0 && [MONSTER_NAAD[deel - 1], -20, 46]].filter(Boolean).flatMap(([xs, a, b]) => xs.map(x => `M${x} ${a}V${b}`)).join('')}" stroke="${K}" stroke-width="14" fill="none"/>`;
const monsterStuk = (deel, lines) => `<g class="lijnen">${lines.map(monsterLijn).join('')}</g>${monsterNaden(deel)}`;
// open: hoeveel delen al te zien zijn; het laatste daarvan verliest net zijn kaft. Bij 4 beweegt er niets meer.
const monsterHeel = (m, open = 3) => `<svg class="monster-heel" viewBox="0 0 1000 ${3 * MONSTER_H}" role="img" aria-label="${open < 3 ? 'Een monster dat nog deels bedekt is' : esc(m.name)}"><path d="M0 0H1000V${3 * MONSTER_H}H0z" fill="#fff"/>
${m.parts.map((p, i) => i < open ? `<svg y="${i * MONSTER_H}" width="1000" height="${MONSTER_H}" viewBox="0 0 1000 ${MONSTER_H}">${monsterStuk(i, p.lines)}</svg>` : '').join('')}
<path d="M0 ${MONSTER_H}H1000M0 ${2 * MONSTER_H}H1000" stroke="#d9d4cf" stroke-width="4" stroke-dasharray="22 22"/>
${[0, 1, 2].filter(i => i >= open - 1).map(i => `<g class="${i < open ? 'los' : 'dicht'}"><path d="${['M-14-12 1012-20 1008 712-8 724z', 'M-8 724 1008 712 1014 1444-14 1434z', 'M-14 1434 1014 1444 1006 2176-12 2184z'][i]}" fill="${i === 1 ? '#3a322c' : K}"/><text x="500" y="${i * MONSTER_H + 420}" text-anchor="middle">${MONSTER_DEEL[i].kort}</text></g>`).join('')}</svg>`;

GAMES.push({
  id: 'monster', group: 'maken', name: 'Het gedrocht', min: 2, time: '10 tot 20 minuten',
  pitch: 'Teken elk een stuk van hetzelfde lijf, zonder te weten wat er al staat.',
  steps: [
    ['Teken jouw deel', 'Een monster bestaat uit een hoofd, een lijf en benen. De app zegt welk deel jij tekent. Je mag zoveel lijnen trekken als je wilt, met je vinger, in elke kleur.'],
    ['Sluit aan op de streepjes', 'De app zet zelf twee streepjes waar de hals en de heupen komen. Teken daar naartoe, dan past alles straks aan elkaar.'],
    ['Geef de gsm door', 'Tik op “Klaar, vouw dicht” en jouw deel verdwijnt. Niemand weet wat de anderen tekenden. Meestal zijn er meerdere monsters tegelijk onderweg.'],
    ['Vouw het monster open', 'Leg de gsm in het midden. Hoofd, lijf en benen komen een voor een tevoorschijn, en je ziet wie wat tekende.']
  ],
  points: 'Je hoeft niet te kunnen tekenen. Hoe slechter, hoe beter het monster.',
  defaults: { size: null },
  options() {
    const n = S.players.length, ks = monsterKeuzes(n), m = monsterAantal(n), lo = Math.floor(3 * m / n), hi = Math.ceil(3 * m / n), keep = S.keep.monster || [];
    return choice('Hoeveel monsters?', 'size', ks.map((k, i) => [i, String(k)]), `Met ${n} spelers tekent iedereen ${lo === hi ? lo : `${lo} of ${hi}`} keer.`, ks.indexOf(m))
      + (keep.length ? `<section><h2>Jullie galerij</h2><p>${keep.length === 1 ? 'Er hangt één monster' : `Er hangen ${keep.length} monsters`} van eerdere rondes.</p><div class="opts monster-knop"><button class="opt" data-a="museum">Bekijk de galerij</button></div>${link('burn', 'Galerij leegmaken')}</section>` : '');
  },
  hide: { sketch: 'turn' },
  start() {
    const n = S.players.length, m = monsterAantal(n);
    S.round = { turn: 0, step: 0, start: rnd(n), plan: monsterVerdeling(n, m), monsters: Array.from({ length: m }, () => ({ name: '', parts: [null, null, null] })), lines: [], c: 0, w: 0, idea: '', open: 0, best: null };
    S.screen = 'turn';
  },
  views: {
    turn() {
      const r = S.round, [, deel] = r.plan[r.turn], busy = r.lines.length;
      return passTo(monsterSpeler(r), 'Geef de gsm aan', 'sketch', busy ? 'Teken verder' : 'Begin te tekenen', `<p>${busy ? 'Je tekening is bewaard.' : `Jij tekent ${MONSTER_DEEL[deel].een}.`} De anderen kijken niet mee.</p><p class="monster-teller">Tekening ${r.turn + 1} van ${r.plan.length}</p>`);
    },
    sketch() {
      const r = S.round, [, deel] = r.plan[r.turn], d = MONSTER_DEEL[deel], n = r.lines.length;
      return `<div class="stage monster-teken"><div class="in"><h1 tabindex="-1">Teken ${d.het}</h1><p class="monster-tip">${r.idea ? `Idee: ${r.idea}.` : d.tip}</p>
<svg class="monster-blad" viewBox="0 0 1000 ${MONSTER_H}" role="img" aria-label="Tekenblad voor ${d.het}">${monsterStuk(deel, r.lines)}</svg>
<div class="monster-kleuren" role="group" aria-label="Kleur">${MONSTER_KLEUR.map(([c, name], i) => `<button data-a="ink" data-v="${i}" aria-pressed="${r.c === i}" aria-label="${name}"><i style="background:${c}"></i></button>`).join('')}</div>
<div class="monster-diktes" role="group" aria-label="Soort lijn">${['Dun', 'Dik', 'Gevuld'].map((l, i) => `<button data-a="nib" data-v="${i}" aria-pressed="${r.w === i}"><svg viewBox="0 0 44 24" aria-hidden="true"><path d="${i < 2 ? 'M6 15Q15 3 23 12T38 9' : 'M6 14 14 4 30 3 39 12 30 21 12 20z'}" fill="${i < 2 ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="${[3, 8, 2][i]}" stroke-linecap="round" stroke-linejoin="round"/></svg>${l}</button>`).join('')}</div></div></div>
${dock(go('fold', n ? 'Klaar, vouw dicht' : 'Teken eerst iets', !n), n ? link('undo', 'Laatste lijn weg') + link('clean', 'Alles weg') : link('idea', r.idea ? 'Ander idee' : 'Geef me een idee'))}`;
    },
    show() {
      const r = S.round, m = r.monsters[r.step], many = r.monsters.length > 1, last = r.step + 1 === r.monsters.length, full = r.open > 2;
      return `<div class="stage monster-toon">${r.open === 3 ? snips('val') : ''}<div class="in"><h1 class="${r.open === 3 ? 'naam' : ''}" style="--n:${full ? longest(m.name) : 12}" tabindex="-1">${full ? esc(m.name) : many ? `Monster ${r.step + 1} van ${r.monsters.length}` : 'Jullie monster'}</h1>
<div class="monster-vouw">${monsterHeel(m, r.open)}<ul>${m.parts.map((p, i) => `<li class="${i === r.open - 1 ? 'nieuw' : ''}">${i < r.open ? `${fig({ id: p.id })}<b>${esc(p.by)}</b><small>${MONSTER_DEEL[i].kort}</small>` : '<span class="big" aria-hidden="true">?</span>'}</li>`).join('')}</ul></div></div></div>
${full ? dock(go(many ? 'onward' : 'start', !many ? 'Nog een keer' : last ? 'Naar de galerij' : 'Volgend monster'), link('rename', 'Andere naam') + (many ? '' : link('home', 'Spelers en instellingen')))
        : dock(go('unfold', r.open ? `Toon ${MONSTER_DEEL[r.open].het}` : 'Toon het hoofd'), LEAVE)}`;
    },
    gallery() {
      const r = S.round;
      return `<div class="stage monster-zaal"><div class="in"><h1 tabindex="-1">Jullie galerij</h1><p>${r.best === null ? 'Welk monster is het mooiste? Tik het samen aan.' : `${esc(r.monsters[r.best].name)} wint de schoonheidsprijs.`}</p>
<ul>${r.monsters.map((m, i) => `<li><button data-a="mark" data-v="${i}" aria-pressed="${r.best === i}">${monsterHeel(m, 4)}<span class="big" style="--n:${longest(m.name)}">${esc(m.name)}</span><small>${esc(list([...new Set(m.parts.map(p => p.by))]))}</small>${r.best === i ? '<span class="tag">Het mooiste</span>' : ''}</button></li>`).join('')}</ul></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    sketch() { S.screen = 'sketch'; },
    ink(v) { monsterStop(); S.round.c = +v; },
    nib(v) { monsterStop(); S.round.w = +v; },
    idea() { const r = S.round; r.idea = fresh(MONSTER_IDEE[r.plan[r.turn][1]]); },
    undo() { monsterStop(); S.round.lines.pop(); lock(200); },
    clean() { monsterStop(); ask('Alles weg?', 'Je begint opnieuw met een leeg blad.', 'Wissen', () => { S.round.lines = []; render(); }); },
    fold() {
      monsterStop();
      const r = S.round, p = monsterSpeler(r), [i, deel] = r.plan[r.turn];
      if (!r.lines.length) return;
      r.monsters[i].parts[deel] = { id: p.id, by: nameOf(p), lines: r.lines };
      r.lines = []; r.idea = ''; r.c = 0; r.w = 0;
      if (++r.turn < r.plan.length) { S.screen = 'turn'; return; }
      r.monsters.forEach(m => { m.name = monsterNaam(r); });
      r.turn = 0; S.screen = 'show';
      monsterBewaar(r.monsters);
    },
    unfold() { const r = S.round; r.open++; lock(500); [330, 440, 660].slice(0, r.open).forEach((f, i) => setTimeout(beep, i * 110, f, 150)); },
    rename() { const r = S.round, m = r.monsters[r.step], old = m.name; r.open = 4; m.name = monsterNaam(r); const k = S.keep.monster?.find(o => o.name === old); if (k) k.name = m.name; },
    onward() { const r = S.round; if (r.step + 1 < r.monsters.length) { r.step++; r.open = 0; } else S.screen = 'gallery'; },
    mark(v) { S.round.best = S.round.best === +v ? null : +v; },
    museum() { S.round = { turn: 0, step: 0, monsters: S.keep.monster, best: null }; S.screen = 'gallery'; },
    burn() { ask('Galerij leegmaken?', 'Alle bewaarde monsters verdwijnen van deze gsm.', 'Leegmaken', () => { delete S.keep.monster; render(); }); }
  }
});
// De laatste monsters blijven hangen, zolang ze samen niet te veel opslag innemen.
function monsterBewaar(nieuw) {
  const all = [...nieuw, ...(S.keep.monster || [])].slice(0, 18);
  while (all.length > 1 && JSON.stringify(all).length > 6e5) all.pop();
  S.keep.monster = JSON.parse(JSON.stringify(all));
}

// ---------- Tekenen met de vinger ----------
let monsterHaal = null; // de lijn waar nu aan getrokken wordt
const monsterPunt = e => {
  const b = monsterHaal.svg.getBoundingClientRect(), v = (e.clientX - b.left) / b.width * 1000, w = (e.clientY - b.top) / b.height * MONSTER_H;
  // Een lijn mag van het blad lopen en terugkomen; wat erbuiten valt, zie je niet.
  return [Math.round(Math.min(1080, Math.max(-80, v))), Math.round(Math.min(MONSTER_H + 80, Math.max(-80, w)))];
};
// Laat punten weg die niets toevoegen (Douglas-Peucker). Een vol blad wordt iets ruwer bewaard.
function monsterDun(pts, tol) {
  const keep = new Set([0, pts.length - 1]), todo = [[0, pts.length - 1]];
  while (todo.length) {
    const [a, b] = todo.pop(), [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = Math.hypot(dx, dy);
    let far = 0, at = 0;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i][0] - ax, py = pts[i][1] - ay, t = len ? Math.min(1, Math.max(0, (px * dx + py * dy) / (len * len))) : 0;
      const d = Math.hypot(px - t * dx, py - t * dy);
      if (d > far) { far = d; at = i; }
    }
    if (far > tol) { keep.add(at); todo.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep.has(i));
}
const monsterPad = pts => 'M' + pts[0].join(' ') + 'l' + (pts.length < 2 ? '1 0' : pts.slice(1).map((p, i) => (p[0] - pts[i][0]) + ' ' + (p[1] - pts[i][1])).join(' '));
// Rondt de lopende lijn af en bewaart ze, ook als de vinger nog op het scherm staat.
function monsterStop() {
  const h = monsterHaal;
  monsterHaal = null;
  if (!h || S.game !== 'monster' || S.screen !== 'sketch') return;
  const r = S.round, size = r.lines.reduce((n, l) => n + l.d.length, 0);
  r.lines.push({ c: h.c, w: h.w, d: monsterPad(monsterDun(h.pts, 2 + size / 12000)) });
  h.path.setAttribute('d', r.lines.at(-1).d);
  save();
  return r.lines.length;
}
// Kijkt naar de plaats, niet naar e.target: vlak bij de rand kiest de browser soms liever een knop ernaast.
// Net naast het blad beginnen mag ook, dan komt de lijn vanaf de rand binnen.
const monsterBlad = e => {
  const svg = app.querySelector('.monster-blad'), b = svg?.getBoundingClientRect();
  return b && e.clientX > b.left - 14 && e.clientX < b.right + 14 && e.clientY > b.top - 6 && e.clientY <= b.bottom ? svg : null;
};
app.addEventListener('pointerdown', e => {
  const svg = monsterBlad(e);
  if (!svg || (e.pointerType === 'mouse' && e.button)) return;
  if (monsterHaal) { if (!e.isPrimary) return; monsterStop(); } // een tweede vinger telt niet mee
  e.preventDefault();
  const r = S.round, path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  monsterHaal = { svg, path, id: e.pointerId, c: r.c, w: r.w, pts: [] };
  try { svg.setPointerCapture(e.pointerId); } catch {}
  monsterHaal.pts.push(monsterPunt(e));
  monsterHaal.d = 'M' + monsterHaal.pts[0].join(' ');
  const kleur = MONSTER_KLEUR[r.c][0];
  for (const [k, v] of Object.entries({ d: monsterPad(monsterHaal.pts), stroke: kleur, 'stroke-width': MONSTER_DIK[r.w], fill: r.w === 2 ? kleur : 'none' })) path.setAttribute(k, v);
  svg.querySelector('.lijnen').append(path);
});
// Anders ziet de browser een snelle lijn als scrollen.
app.addEventListener('touchstart', e => { if (e.cancelable && monsterBlad(e.changedTouches[0])) e.preventDefault(); }, { passive: false });
app.addEventListener('pointermove', e => {
  const h = monsterHaal;
  if (h?.id !== e.pointerId) return;
  const all = e.getCoalescedEvents?.() || [], n = h.pts.length;
  for (const o of all.length ? all : [e]) {
    const p = monsterPunt(o), q = h.pts.at(-1);
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 4) continue;
    h.pts.push(p); h.d += 'L' + p.join(' ');
  }
  if (h.pts.length > n) h.path.setAttribute('d', h.d);
});
for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, e => { if (monsterHaal?.id === e.pointerId && monsterStop() === 1) render(); });
// Herladen, vergrendelen of draaien midden in een lijn: wat er al staat, blijft.
for (const type of ['pagehide', 'orientationchange']) window.addEventListener(type, () => { if (monsterStop() === 1) render(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) monsterStop(); });
