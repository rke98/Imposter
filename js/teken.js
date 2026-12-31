// Het tekenblad van Het gedrocht, Van kwaad tot erger en De robotfoto: vrij tekenen met de vinger, in kleur.
// Een spel dat het gebruikt, heeft een scherm “sketch” en bewaart in S.round: lines, c (kleur) en w (soort lijn).
const TEKEN_KLEUR = [['#15110e', 'Zwart'], ['#ffffff', 'Wit'], ['#e3122c', 'Rood'], ['#ffc400', 'Geel'], ['#1f6fd6', 'Blauw'], ['#2f9e44', 'Groen'], ['#9b4dd6', 'Paars']];
const TEKEN_DIK = [14, 34, 10]; // dun, dik, en de rand van een vlak
const tekenLijn = l => { const c = TEKEN_KLEUR[l.c][0]; return `<path d="${l.d}" stroke="${c}" stroke-width="${TEKEN_DIK[l.w]}" fill="${l.w === 2 ? c : 'none'}"/>`; };
const tekenBlad = (lines, h, label, extra = '') => `<svg class="teken-blad" style="--r:${1000 / h}" viewBox="0 0 1000 ${h}" role="img" aria-label="${label}"><g class="lijnen">${lines.map(tekenLijn).join('')}</g>${extra}</svg>`;
const tekenGerei = r => `<div class="teken-kleuren" role="group" aria-label="Kleur">${TEKEN_KLEUR.map(([c, name], i) => `<button data-a="ink" data-v="${i}" aria-pressed="${r.c === i}" aria-label="${name}"><i style="background:${c}"></i></button>`).join('')}</div>
<div class="teken-diktes" role="group" aria-label="Soort lijn">${['Dun', 'Dik', 'Gevuld'].map((l, i) => `<button data-a="nib" data-v="${i}" aria-pressed="${r.w === i}"><svg viewBox="0 0 44 24" aria-hidden="true"><path d="${i < 2 ? 'M6 15Q15 3 23 12T38 9' : 'M6 14 14 4 30 3 39 12 30 21 12 20z'}" fill="${i < 2 ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="${[3, 8, 2][i]}" stroke-linecap="round" stroke-linejoin="round"/></svg>${l}</button>`).join('')}</div>`;
// Een tekening om naar te kijken
const tekenPrent = (lines, h = 1000, c = '') => `<svg class="teken-prent ${c}" viewBox="0 0 1000 ${h}" role="img" aria-label="Een tekening"><path d="M0 0H1000V${h}H0z" fill="#fff"/>${lines.map(tekenLijn).join('')}</svg>`;
const TEKEN_ACTIES = {
  ink(v) { tekenStop(); S.round.c = +v; },
  nib(v) { tekenStop(); S.round.w = +v; },
  undo() { tekenStop(); S.round.lines.pop(); lock(200); },
  clean() { tekenStop(); ask('Alles weg?', 'Je begint opnieuw met een leeg blad.', 'Wissen', () => { S.round.lines = []; render(); }); }
};
// Tekenen tegen de klok. Kom je terug na een onderbreking, dan krijg je nog minstens tien tellen.
const tekenKlok = (r, sec) => { if (!sec) { r.timer = null; return; } r.timer = { left: Math.max(10, r.timer?.left ?? sec), end: null }; runClock(); };
const tekenSchoon = r => { stopClock(); r.timer = null; r.lines = []; r.c = 0; r.w = 0; };

// ---------- Tekenen met de vinger ----------
let tekenHaal = null; // de lijn waar nu aan getrokken wordt
const tekenPunt = e => {
  const b = tekenHaal.svg.getBoundingClientRect(), v = (e.clientX - b.left) / b.width * 1000, h = tekenHaal.svg.viewBox.baseVal.height, w = (e.clientY - b.top) / b.height * h;
  // Een lijn mag van het blad lopen en terugkomen; wat erbuiten valt, zie je niet.
  return [Math.round(Math.min(1080, Math.max(-80, v))), Math.round(Math.min(h + 80, Math.max(-80, w)))];
};
// Laat punten weg die niets toevoegen (Douglas-Peucker). Een vol blad wordt iets ruwer bewaard.
function tekenDun(pts, tol) {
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
const tekenPad = pts => 'M' + pts[0].join(' ') + 'l' + (pts.length < 2 ? '1 0' : pts.slice(1).map((p, i) => (p[0] - pts[i][0]) + ' ' + (p[1] - pts[i][1])).join(' '));
// Rondt de lopende lijn af en bewaart ze, ook als de vinger nog op het scherm staat.
function tekenStop() {
  const h = tekenHaal;
  tekenHaal = null;
  if (!h || S.screen !== 'sketch' || !S.round?.lines) return;
  const r = S.round, size = r.lines.reduce((n, l) => n + l.d.length, 0);
  r.lines.push({ c: h.c, w: h.w, d: tekenPad(tekenDun(h.pts, 2 + size / 12000)) });
  h.path.setAttribute('d', r.lines.at(-1).d);
  save();
  return r.lines.length;
}
// Kijkt naar de plaats, niet naar e.target: vlak bij de rand kiest de browser soms liever een knop ernaast.
// Net naast het blad beginnen mag ook, dan komt de lijn vanaf de rand binnen.
const tekenVlak = e => {
  const svg = app.querySelector('.teken-blad'), b = svg?.getBoundingClientRect();
  return b && e.clientX > b.left - 14 && e.clientX < b.right + 14 && e.clientY > b.top - 6 && e.clientY <= b.bottom ? svg : null;
};
app.addEventListener('pointerdown', e => {
  const svg = tekenVlak(e);
  if (!svg || (e.pointerType === 'mouse' && e.button)) return;
  if (tekenHaal) { if (!e.isPrimary) return; tekenStop(); } // een tweede vinger telt niet mee
  e.preventDefault();
  const r = S.round, path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  tekenHaal = { svg, path, id: e.pointerId, c: r.c, w: r.w, pts: [] };
  try { svg.setPointerCapture(e.pointerId); } catch {}
  tekenHaal.pts.push(tekenPunt(e));
  tekenHaal.d = 'M' + tekenHaal.pts[0].join(' ');
  const kleur = TEKEN_KLEUR[r.c][0];
  for (const [k, v] of Object.entries({ d: tekenPad(tekenHaal.pts), stroke: kleur, 'stroke-width': TEKEN_DIK[r.w], fill: r.w === 2 ? kleur : 'none' })) path.setAttribute(k, v);
  svg.querySelector('.lijnen').append(path);
});
// Anders ziet de browser een snelle lijn als scrollen.
app.addEventListener('touchstart', e => { if (e.cancelable && tekenVlak(e.changedTouches[0])) e.preventDefault(); }, { passive: false });
app.addEventListener('pointermove', e => {
  const h = tekenHaal;
  if (h?.id !== e.pointerId) return;
  const all = e.getCoalescedEvents?.() || [], n = h.pts.length;
  for (const o of all.length ? all : [e]) {
    const p = tekenPunt(o), q = h.pts.at(-1);
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 4) continue;
    h.pts.push(p); h.d += 'L' + p.join(' ');
  }
  if (h.pts.length > n) h.path.setAttribute('d', h.d);
});
for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, e => { if (tekenHaal?.id === e.pointerId && tekenStop() === 1) render(); });
// Herladen, vergrendelen of draaien midden in een lijn: wat er al staat, blijft.
for (const type of ['pagehide', 'orientationchange']) window.addEventListener(type, () => { if (tekenStop() === 1) render(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) tekenStop(); });
