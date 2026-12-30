// De schijf: 0 is helemaal links, 100 helemaal rechts.
const BANDS = [[16, 2, '#f2b705'], [10, 3, '#e8590c'], [4, 4, '#b5153a']];
const spot = (v, R) => { const a = Math.PI * (1 - v / 100); return [500 + R * Math.cos(a), 500 - R * Math.sin(a)].map(n => n.toFixed(1)).join(' '); };
const wedge = (a, b, R, c) => `<path d="M500 500L${spot(Math.max(0, a), R)}A${R} ${R} 0 0 1 ${spot(Math.min(100, b), R)}Z" fill="${c}"/>`;
const points = r => { const d = Math.abs(r.val - r.target); return BANDS.reduce((n, [w, p]) => d <= w ? p : n, 0); };
const needle = v => `rotate(${v * 1.8 - 90} 500 500)`;
const dial = (r, { target, hand, live }) => `<svg class="dial ${live ? 'live' : ''}" viewBox="0 0 1000 540" role="img" aria-label="Schijf van ${esc(r.scale[0])} tot ${esc(r.scale[1])}">
<path d="M20 500a480 480 0 0 1 960 0z" fill="#240811"/><path d="M44 500a456 456 0 0 1 912 0z" fill="#fff"/>
${target ? BANDS.map(([w, , c]) => wedge(r.target - w, r.target + w, 456, c)).join('') + `<text x="${spot(r.target, 400).split(' ')[0]}" y="${+spot(r.target, 400).split(' ')[1] + 18}">4</text>` : ''}
${hand ? `<g id="needle" transform="${needle(r.val)}"><path d="M488 500L497 90h6l9 410z" fill="#240811"/><circle cx="500" cy="110" r="26" fill="#1f6fd6" stroke="#240811" stroke-width="8"/></g>` : ''}<path d="M430 500a70 70 0 0 1 140 0z" fill="#240811"/><path d="M0 500h1000v40H0z" fill="#240811"/></svg>
<div class="ends"><span>${esc(cap(r.scale[0]))}</span><span>${esc(cap(r.scale[1]))}</span></div>`;
const giver = r => S.players[(r.start + r.step) % S.players.length];
const newDial = r => { r.scale = fresh(SCALES, s => s[0]); r.target = 6 + rnd(89); r.val = 50; };

GAMES.push({
  id: 'golf', group: 'samen', name: 'Golflengte', min: 3, time: '15 minuten',
  pitch: 'Eén hint, één schijf. Hoe goed kennen jullie elkaars gedachten?',
  art: () => sprite('#0f9d8a', HAT[5], -2, '', '<path d="M22 112a30 30 0 0 1 60 0z" fill="#fff" stroke="#240811" stroke-width="3"/><path d="M52 112 62 84a30 30 0 0 1 13 9z" fill="#e8590c"/><path d="M52 112 46 87" stroke="#240811" stroke-width="4" stroke-linecap="round"/>'),
  steps: [
    ['Kijk in het geheim', 'Eén speler ziet een schijf tussen twee uitersten, bijvoorbeeld van koud naar warm, met de plek die de groep moet vinden.'],
    ['Geef één hint', 'Verberg de schijf en zeg één hint die op die plek past. Zit het doel bijna bij warm, dan zeg je bijvoorbeeld “woestijn”. Gebruik geen getallen en niet de woorden op de schijf.'],
    ['Draai samen', 'De groep overlegt en sleept de wijzer naar de juiste plek. Wie de hint gaf, zwijgt en houdt een effen gezicht.'],
    ['Onthul', 'Hoe dichter bij het midden van het doel, hoe meer punten. Daarna geeft iemand anders de hint.']
  ],
  points: 'Jullie spelen samen. In de roos is 4 punten, vlak ernaast 3 en aan de rand 2. Daarbuiten krijg je niets.',
  defaults: { laps: 1 },
  options: () => choice('Hoe vaak geeft iedereen een hint?', 'laps', [[1, 'Eén keer'], [2, 'Twee keer'], [3, 'Drie keer']], `Dat zijn ${opt().laps * S.players.length} beurten.`),
  hide: { look: 'turn' },
  start() { S.round = { step: 0, total: opt().laps * S.players.length, start: rnd(S.players.length), pts: 0, log: [] }; newDial(S.round); S.screen = 'turn'; },
  views: {
    turn: () => passTo(giver(S.round), `Beurt ${S.round.step + 1} van ${S.round.total}. Geef de gsm aan`, 'look', 'Toon mijn schijf', '<p>De anderen kijken niet mee.</p>'),
    look: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Hier is het doel</h1><p>Bedenk één hint die op deze plek past. Geen getallen, en niet de woorden op de schijf.</p>${dial(S.round, { target: true })}</div></div>
${dock(go('covered', 'Verberg de schijf'), link('swap', 'Andere schaal'))}`,
    dial: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Waar past de hint?</h1><p><b>${esc(nameOf(giver(S.round)))}</b> zegt nu de hint en zwijgt daarna. Sleep samen de wijzer.</p>${dial(S.round, { hand: true, live: true })}
<input class="range" type="range" id="aim" min="0" max="100" value="${S.round.val}" aria-label="Wijzer van ${esc(S.round.scale[0])} naar ${esc(S.round.scale[1])}"></div></div>${dock(go('fixed', 'Zet de wijzer vast'), LEAVE)}`,
    reveal() {
      const r = S.round, n = points(r);
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">${['Helaas, ernaast', '', 'Op het randje: 2 punten', 'Heel dichtbij: 3 punten', 'In de roos: 4 punten!'][n]}</h1><p>Samen hebben jullie ${r.pts + n} ${r.pts + n === 1 ? 'punt' : 'punten'} na ${r.step + 1} ${r.step ? 'beurten' : 'beurt'}.</p>${dial(r, { target: true, hand: true })}</div></div>
${dock(go('next', r.step + 1 === r.total ? 'Naar de einduitslag' : 'Volgende beurt'), LEAVE)}`;
    },
    final() {
      const r = S.round, avg = r.pts / r.total;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${r.pts} van de ${r.total * 4} punten</h1><p style="margin-inline:auto">${avg >= 3 ? 'Jullie lezen elkaars gedachten.' : avg >= 2 ? 'Jullie zitten duidelijk op dezelfde golflengte.' : avg >= 1 ? 'Er is ontvangst, maar met wat ruis.' : 'Tijd om elkaar beter te leren kennen.'}</p>${crowd()}</div></div>
<div class="body"><div class="in"><section><h2>Alle beurten</h2><ol class="rows">${r.log.map(l => `<li>${fig(byId(l.id))}<b>${esc(nm(l.id))}<small>${esc(l.scale.join(' tot '))}</small></b><span class="num">${l.n}</span></li>`).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    look() { S.screen = 'look'; },
    swap() { newDial(S.round); },
    covered() { S.screen = 'dial'; },
    fixed() { S.screen = 'reveal'; },
    next() { const r = S.round, n = points(r); r.pts += n; r.log.push({ id: giver(r).id, scale: r.scale, n }); if (++r.step < r.total) { newDial(r); S.screen = 'turn'; } else S.screen = 'final'; }
  }
});

// De wijzer volgt de vinger op de schijf of de schuifbalk eronder.
function aim(v) {
  S.round.val = Math.round(Math.min(100, Math.max(0, v)));
  document.getElementById('needle').setAttribute('transform', needle(S.round.val));
  document.getElementById('aim').value = S.round.val;
  save();
}
let turning = null;
const turnTo = e => {
  const b = turning.svg.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = b.top + b.height * 500 / 540 - e.clientY;
  aim(y <= 0 ? (x < 0 ? 0 : 100) : 100 - Math.atan2(y, x) / Math.PI * 100);
};
app.addEventListener('pointerdown', e => {
  const svg = e.target.closest?.('.dial.live');
  if (!svg || locked()) return;
  e.preventDefault();
  turning = { svg, id: e.pointerId };
  try { svg.setPointerCapture(e.pointerId); } catch {}
  turnTo(e);
});
app.addEventListener('pointermove', e => { if (turning?.id === e.pointerId && turning.svg.isConnected) turnTo(e); });
for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, () => { turning = null; });
app.addEventListener('touchstart', e => { if (e.target.closest?.('.dial.live')) e.preventDefault(); }, { passive: false });
app.addEventListener('input', e => { if (e.target.id === 'aim') aim(+e.target.value); });
