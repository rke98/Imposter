// Alle geluiden: geluid('goed'), geluid('boem') ... De app maakt ze zelf, zonder bestanden om te laden.
// Een luidspreker van een gsm geeft onder 400 Hz bijna niets weer: elk geluid heeft zijn kracht dus daarboven.
let klank, uitgang, ruisband;
// Lui gemaakt in een tik, want iPhones laten geluid pas toe als je iets aanraakt.
function klankAan() {
  try {
    // “Ook op stil” geldt als muziek afspelen: dan negeert een iPhone het stil-knopje, maar stopt andere muziek van die gsm.
    if (navigator.audioSession) navigator.audioSession.type = S.geluid === 'stil' ? 'playback' : 'ambient';
    if (!klank) {
      klank = new (window.AudioContext || window.webkitAudioContext)();
      uitgang = klank.createGain();
      const rem = klank.createDynamicsCompressor(); // houdt samenvallende geluiden luid zonder te kraken
      rem.threshold.value = -14; rem.ratio.value = 12; rem.attack.value = .002; rem.release.value = .12;
      const eind = klank.createGain(); eind.gain.value = .8;
      uitgang.connect(rem).connect(eind).connect(klank.destination);
      ruisband = klank.createBuffer(1, klank.sampleRate * 2, klank.sampleRate);
      const d = ruisband.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (klank.state !== 'running') return klank.resume();
  } catch {}
}
document.addEventListener('click', () => { if (S.geluid !== 'uit') klankAan(); }, true);
// Na een oproep of het wisselen van app staat het geluid soms nog stil.
document.addEventListener('visibilitychange', () => { if (!document.hidden && klank && S.geluid !== 'uit') klankAan(); });

// Een bron met een volume dat snel opkomt en uitsterft. t = begin in seconden vanaf nu.
function klankBron(bron, t, duur, luid, via) {
  const g = klank.createGain(), nu = klank.currentTime + .01 + t;
  g.gain.setValueAtTime(.0001, nu); g.gain.exponentialRampToValueAtTime(luid, nu + .004);
  g.gain.setValueAtTime(luid, nu + duur * .35); g.gain.exponentialRampToValueAtTime(.0001, nu + duur);
  (via ? bron.connect(via) : bron).connect(g).connect(uitgang);
  bron.start(nu); bron.stop(nu + duur + .02);
}
function toon(hz, t = 0, duur = .12, luid = .5, vorm = 'square', naar) {
  const o = klank.createOscillator(), nu = klank.currentTime + .01 + t;
  o.type = vorm; o.frequency.setValueAtTime(hz, nu);
  if (naar) o.frequency.exponentialRampToValueAtTime(naar, nu + duur);
  klankBron(o, t, duur, luid);
}
function ruis(hz, t = 0, duur = .1, luid = .8, naar, soort = 'bandpass') {
  const b = klank.createBufferSource(), f = klank.createBiquadFilter(), nu = klank.currentTime + .01 + t;
  b.buffer = ruisband; b.loop = true; f.type = soort; f.Q.value = soort === 'bandpass' ? 1.2 : .5; f.frequency.setValueAtTime(hz, nu);
  if (naar) f.frequency.exponentialRampToValueAtTime(naar, nu + duur);
  klankBron(b, t, duur, luid, f);
}
const KLANK = {
  tel: () => toon(880, 0, .13),
  start: () => { toon(1320, 0, .5, .45); toon(1760, 0, .5, .3); },
  goed: () => { toon(1047, 0, .1); toon(1568, .09, .28); },
  fout: () => { toon(620, 0, .16, .5, 'sawtooth', 520); toon(440, .15, .34, .6, 'sawtooth', 330); },
  verder: () => toon(740, 0, .1, .4),
  klik: () => { ruis(2600, 0, .03, .8); toon(1500, 0, .035, .3); },
  haast: () => toon(1175, 0, .09, .55),
  einde: () => { for (let i = 0; i < 3; i++) { toon(1175, i * .24, .11, .55); toon(880, i * .24 + .11, .11, .55); } },
  lont: () => { ruis(3200, 0, .035, 1); toon(1650, 0, .04, .55); },
  boem: () => {
    ruis(7000, 0, .12, 1, 2500, 'lowpass'); ruis(4200, .02, 1.7, 1, 350, 'lowpass'); ruis(1400, .02, 1.1, 1, 500);
    toon(520, 0, .7, .8, 'sawtooth', 70); toon(330, 0, 1.3, .7, 'square', 50);
  },
  winst: () => [784, 988, 1175, 1568].forEach((hz, i) => { const l = i === 3; toon(hz, i * .13, l ? .7 : .14, .45); toon(hz * 1.5, i * .13, l ? .7 : .14, .2, 'triangle'); }),
  hamer: () => [0, .28].forEach(t => { ruis(1500, t, .07, 1); toon(620, t, .12, .8, 'triangle', 380); }),
  onheil: () => [[622, 0, .22], [587, .28, .22], [440, .56, 1.1]].forEach(([hz, t, d]) => { toon(hz, t, d, .5, 'sawtooth'); toon(hz * 1.19, t, d, .35, 'sawtooth'); })
};
// wacht: seconden uitstel, om twee geluiden na elkaar te laten komen.
function geluid(naam, wacht = 0) {
  if (S.geluid === 'uit') return;
  const speel = () => { try { KLANK[naam](); } catch {} };
  if (wacht) return setTimeout(speel, wacht * 1000);
  const op = klankAan(), t0 = Date.now();
  // Slaapt het geluid nog, dan wachten we even op de gsm. Te laat is erger dan niet.
  if (op) op.then(() => { if (Date.now() - t0 < 600) speel(); }, () => {}); else speel();
}

// ---------- Het venster met de geluidsinstelling ----------
const GELUID = [['aan', 'Aan'], ['uit', 'Uit'], ['stil', 'Ook op stil']];
const luidspreker = () => `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 17h9L27 6v36L14 31H5z" fill="currentColor"/>${S.geluid === 'uit'
  ? '<path d="m33 18 11 12M44 18 33 30" stroke="currentColor" stroke-width="5" fill="none"/>' : '<path d="M33 17q5 7 0 14M39 11q10 13 0 26" stroke="currentColor" stroke-width="4.500" fill="none"/>'}</svg>`;
function toonGeluid() {
  const kan = GELUID.filter(([k]) => k !== 'stil' || navigator.audioSession); // alleen iPhones en iPads kennen dit
  document.getElementById('geluid-in').innerHTML = `<div class="opts">${kan.map(([k, t]) => `<button class="opt" data-geluid="${k}" aria-pressed="${S.geluid === k}">${t}</button>`).join('')}</div>
<p>${S.geluid === 'uit' ? 'De app maakt geen geluid.' : S.geluid === 'stil' ? 'Je hoort de app ook als de iPhone op stil staat. Speelt er muziek op deze gsm, dan stopt die zodra de app geluid maakt.' : kan.length > 2 ? 'Hoor je niets? Zet het volume hoger en de iPhone niet op stil. Muziek op deze gsm speelt gewoon door.' : 'Hoor je niets? Zet het mediavolume van de gsm hoger.'}</p>
${S.geluid === 'uit' ? '' : '<button class="link" data-geluid="test">Test het geluid</button>'}`;
  const d = document.getElementById('geluid'); if (!d.open) d.showModal(); pas();
}
document.getElementById('geluid').addEventListener('click', e => {
  const k = e.target.closest('[data-geluid]')?.dataset.geluid; if (!k) return;
  if (k !== 'test') { S.geluid = k; render(); toonGeluid(); document.querySelector(`[data-geluid="${k}"]`).focus(); }
  geluid('goed');
});
document.getElementById('geluid-ok').onclick = () => document.getElementById('geluid').close();
document.getElementById('rules-geluid').onclick = toonGeluid;
