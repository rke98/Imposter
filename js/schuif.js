// Spelers verschuiven op de startpagina: houd een gezicht vast en sleep het naar de plaats waar die persoon zit.
// Op een gsm begint het slepen pas na even vasthouden, zodat gewoon vegen de pagina nog altijd laat schuiven.
let sleep = null; // { li, id, vinger, x, y, x0, y0, los, wacht }: x en y zijn waar de vinger nu is, x0 en y0 waar hij begon; los wordt true zodra het gezicht loskomt
const rij = () => [...app.querySelectorAll('.cast li:has(.pak)')];
const vloeiend = (e, van, ms) => { if (!matchMedia('(prefers-reduced-motion:reduce)').matches) e.animate([{ transform: van }, { transform: 'none' }], { duration: ms, easing: 'ease-out' }); };

function pakOp() {
  const { li } = sleep;
  document.activeElement?.blur(); // het toetsenbord gaat dicht
  Object.assign(sleep, { los: true, px: sleep.x + scrollX - li.offsetLeft, py: sleep.y + scrollY - li.offsetTop });
  li.classList.add('sleept'); tril(25);
  requestAnimationFrame(sleepStap);
}
function sleepStap() {
  if (!sleep?.los) return;
  const { li, x, y, y0, px, py } = sleep;
  if (!li.isConnected) return void (sleep = null); // het scherm is intussen veranderd
  // Bij de rand schuift de pagina mee, zodat je ook in een grote groep overal raakt.
  // Dat gebeurt alleen als je ook echt naar die rand sleept, en niet als je er al vlakbij begon.
  const boven = y < y0 - 10 ? 80 - y : 0, onder = y > y0 + 10 ? y - app.querySelector('.dock').getBoundingClientRect().top + 60 : 0, duw = boven > 0 ? -boven : Math.max(0, onder);
  if (duw) scrollBy(0, Math.max(-14, Math.min(14, duw / 5)));
  const wx = x + scrollX - px, wy = y + scrollY - py, all = rij(), i = all.indexOf(li);
  const ver = all.map(e => Math.hypot(e.offsetLeft - wx, e.offsetTop - wy)), j = ver.indexOf(Math.min(...ver));
  if (j !== i) {
    // De anderen verhuizen en het vastgehouden gezicht blijft staan: anders verliest de browser de vinger.
    const was = all.map(e => [e.offsetLeft, e.offsetTop]);
    if (j > i) li.before(...all.slice(i + 1, j + 1)); else li.after(...all.slice(j, i));
    all.forEach((e, k) => { const dx = was[k][0] - e.offsetLeft, dy = was[k][1] - e.offsetTop; if (e !== li && (dx || dy)) vloeiend(e, `translate(${dx}px,${dy}px)`, 180); });
    tril(10);
  }
  li.style.transform = `translate(${wx - li.offsetLeft}px,${wy - li.offsetTop}px)`;
  requestAnimationFrame(sleepStap);
}
function laatLos() {
  if (!sleep) return;
  const { li, id, los, wacht } = sleep;
  clearTimeout(wacht); sleep = null;
  if (!los || !li.isConnected) return;
  const van = li.style.transform;
  S.players = rij().map(e => byId(+e.querySelector('.pak').dataset.id));
  render();
  if (van) vloeiend(app.querySelector(`.pak[data-id="${id}"]`).closest('li'), van, 160);
}

app.addEventListener('pointerdown', e => {
  const b = e.target.closest('.pak');
  if (!b || sleep || e.button || locked()) return;
  sleep = { li: b.closest('li'), id: b.dataset.id, vinger: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY };
  if (e.pointerType !== 'mouse') sleep.wacht = setTimeout(pakOp, 220);
});
addEventListener('pointermove', e => {
  if (e.pointerId !== sleep?.vinger) return;
  sleep.x = e.clientX; sleep.y = e.clientY;
  if (sleep.los || Math.hypot(e.clientX - sleep.x0, e.clientY - sleep.y0) < 8) return;
  if (e.pointerType === 'mouse') pakOp(); else laatLos(); // te vroeg bewogen: dit is gewoon vegen
});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (e.pointerId === sleep?.vinger) laatLos(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) laatLos(); });
app.addEventListener('touchmove', e => { if (sleep?.los && e.cancelable) e.preventDefault(); }, { passive: false });
app.addEventListener('contextmenu', e => { if (e.target.closest('.pak')) e.preventDefault(); });
// Met een toetsenbord: de pijltjes schuiven een plaats op.
app.addEventListener('keydown', e => {
  const b = e.target.closest('.pak'), stap = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
  if (!b || !stap || sleep) return;
  e.preventDefault();
  const p = byId(+b.dataset.id), i = S.players.indexOf(p), j = i + stap;
  if (j < 0 || j >= S.players.length) return;
  S.players.splice(i, 1); S.players.splice(j, 0, p);
  render(); app.querySelector(`.pak[data-id="${p.id}"]`).focus();
});
