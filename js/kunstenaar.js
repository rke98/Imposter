// Tekenkleuren: goed zichtbaar op wit papier, en dezelfde tint als de mantel waar dat kan.
const pen = id => ({ 2: '#c98f00', 11: '#9a6cf0', 12: '#111111' })[id] || COL[(id - 1) % COL.length];
const line = pts => 'M' + pts.map(p => p.join(' ')).join('L') + (pts.length < 2 ? 'L' + pts[0].join(' ') : '');
const drawing = (r, live) => `<svg class="paper ${live ? 'live' : ''}" viewBox="0 0 1000 1000" role="img" aria-label="De tekening van de groep">${r.lines.map(l => `<path d="${line(l.pts)}" stroke="${pen(l.id)}"/>`).join('')}<path id="ink"/></svg>
<ul class="legend">${S.players.filter(p => r.lines.some(l => l.id === p.id)).map(p => `<li><i style="background:${pen(p.id)}"></i>${esc(nameOf(p))}</li>`).join('')}</ul>`;
const drawer = r => order(r)[r.turn % S.players.length];

GAMES.push(secretGame({
  id: 'kunstenaar', group: 'rol', name: 'De valse kunstenaar', min: 3, time: '10 minuten', single: true, afterCards: 'draw',
  pitch: 'Maak samen één tekening, elk één lijn. Eén speler weet niet wat het moet worden.',
  art: () => sprite('#e8590c', '<path d="M22 20C18 0 44-8 62-4c18 3 20 16 14 22-14-6-38-6-54 2z" fill="#240811"/><path d="M56-4l3-8" stroke="#240811" stroke-width="4" stroke-linecap="round"/>', 2, '', '<path d="M70 98 92 56" stroke="#8a4b2a" stroke-width="5" stroke-linecap="round"/><path d="M89 60l8-16 3 12-6 8z" fill="#1f6fd6"/><path d="M8 92c0-14 34-18 38-2 2 9-8 6-10 12-3 9-28 6-28-10z" fill="#fff3e6" stroke="#240811" stroke-width="2"/><circle cx="17" cy="90" r="4" fill="#d6247e"/><circle cx="28" cy="86" r="4" fill="#1f6fd6"/><circle cx="38" cy="90" r="4" fill="#f2b705"/>'),
  role: { one: 'valse kunstenaar', many: 'valse kunstenaars' },
  steps: [
    ['Bekijk je kaart', 'Geef de gsm door. Iedereen ziet wat jullie gaan tekenen. De valse kunstenaar ziet alleen de categorie.'],
    ['Teken om beurt één lijn', 'Trek één lijn zonder je vinger op te heffen en geef de gsm door. Iedereen kijkt mee en heeft zijn eigen kleur. Teken niet te duidelijk, anders weet de valse kunstenaar wat het is.'],
    POINT_STEP,
    ['Laatste kans', 'Is de valse kunstenaar ontmaskerd? Dan mag die nog raden wat de tekening voorstelt.']
  ],
  points: POINTS('valse kunstenaar'),
  defaults: { lines: 2 },
  options: () => choice('Hoeveel lijnen per speler?', 'lines', [[1], [2], [3]], 'Met 3 spelers is 3 lijnen het leukst.'),
  deal() {
    const [cat, word] = fresh(Object.entries(DRAW).flatMap(([c, ws]) => ws.map(w => [c, w])), x => x[1]);
    return { word, cat, hint: true, lines: [], per: opt().lines, drawn: false };
  },
  card: (r, evil) => evil ? ['Categorie: ' + r.cat, 'Jij bent de valse kunstenaar', 'Teken mee zonder op te vallen.'] : ['Categorie: ' + r.cat, cap(r.word), 'Teken niet te duidelijk.'],
  guessText: 'wat jullie moesten tekenen', showWord: 'Toon het woord', wordWas: 'Jullie moesten dit tekenen',
  scene: r => drawing(r),
  views: {
    draw() {
      const r = S.round, p = drawer(r), lap = Math.floor(r.turn / S.players.length) + 1;
      return `<div class="stage easel ${r.drawn ? 'drawn' : ''}" style="flex:1"><div class="in"><h1 tabindex="-1"><span style="color:${pen(p.id)}">●</span> ${esc(nameOf(p))} tekent</h1>
<p>Lijn ${lap} van ${r.per}. ${r.drawn ? 'Mooi! Geef de gsm door aan de volgende.' : 'Trek één lijn zonder je vinger op te heffen.'}</p>${drawing(r, !r.drawn)}</div></div>
${dock(go('passon', r.drawn ? (r.turn + 1 === S.players.length * r.per ? 'De tekening is klaar' : 'Klaar, geef door') : 'Teken eerst je lijn', !r.drawn), (r.drawn ? link('redo', 'Lijn opnieuw') : '') + LEAVE)}`;
    }
  },
  actions: {
    redo() { S.round.lines.pop(); S.round.drawn = false; },
    passon() { const r = S.round; r.drawn = false; if (++r.turn >= S.players.length * r.per) { r.turn = 0; S.screen = 'point'; } }
  }
}));

// Tekenen met vinger of muis; één lijn per beurt.
let stroke = null;
const at = e => {
  const b = stroke.svg.getBoundingClientRect();
  return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height].map(v => Math.round(Math.min(1, Math.max(0, v)) * 1000));
};
app.addEventListener('pointerdown', e => {
  const svg = e.target.closest?.('.paper.live');
  if (stroke && !stroke.svg.isConnected) stroke = null; // onderbroken lijn
  if (!svg || stroke || locked()) return;
  e.preventDefault();
  stroke = { svg, id: e.pointerId, pts: [] };
  try { svg.setPointerCapture(e.pointerId); } catch {}
  stroke.pts.push(at(e));
  const ink = svg.querySelector('#ink');
  ink.setAttribute('stroke', pen(drawer(S.round).id));
  ink.setAttribute('d', line(stroke.pts));
});
// Zonder dit ziet de browser een snelle lijn als scrollen en negeert hij de eerstvolgende tik.
app.addEventListener('touchstart', e => { if (e.target.closest?.('.paper.live')) e.preventDefault(); }, { passive: false });
app.addEventListener('pointermove', e => {
  if (stroke?.id !== e.pointerId) return;
  const p = at(e), q = stroke.pts.at(-1);
  if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 5) return;
  stroke.pts.push(p);
  stroke.svg.querySelector('#ink').setAttribute('d', line(stroke.pts));
});
for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, e => {
  if (stroke?.id !== e.pointerId) return;
  const { pts, svg } = stroke;
  stroke = null;
  if (!svg.isConnected || S.screen !== 'draw' || S.round.drawn) return;
  S.round.lines.push({ id: drawer(S.round).id, pts });
  S.round.drawn = true;
  render();
});
