// ---------- Geluid ----------
// Alleen de bom maakt geluid, en alleen als het aan staat. De rest van de app raakt het geluid van de gsm nooit aan.
// Een luidspreker van een gsm geeft onder 400 Hz bijna niets weer: tik en knal zitten dus daarboven.
let bomKlank, bomStilte;
const bomSoort = soort => { if (navigator.audioSession) navigator.audioSession.type = soort; }; // alleen iPhones en iPads kennen dit
// Moet in een tik gebeuren: een gsm laat geluid pas toe als je iets aanraakt.
function bomAan() {
  bomUit();
  if (!opt().geluid) return;
  try {
    bomSoort('ambient'); // speelt samen met muziek uit een andere app
    const k = new (window.AudioContext || window.webkitAudioContext)(), rem = k.createDynamicsCompressor(), eind = k.createGain(), ruis = k.createBuffer(1, k.sampleRate * 2, k.sampleRate), d = ruis.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    rem.threshold.value = -14; rem.ratio.value = 12; rem.attack.value = .002; rem.release.value = .12; // luid zonder te kraken
    eind.gain.value = .8; rem.connect(eind).connect(k.destination);
    bomKlank = { k, uit: rem, ruis };
    k.resume().catch(() => {});
    bomSluit();
  } catch { bomUit(); }
}
// Na de laatste tik of knal laat de app het geluid van de gsm weer helemaal los.
const bomSluit = () => { clearTimeout(bomStilte); bomStilte = setTimeout(bomUit, 2500); };
function bomUit() {
  clearTimeout(bomStilte);
  if (!bomKlank) return;
  bomKlank.k.close().catch(() => {}); bomKlank = null; bomSoort('auto');
}
// soort: een golfvorm, of een filter waar ruis door gaat. van en naar in Hz, t en duur in seconden.
function bomToon(soort, van, naar, t, duur, luid) {
  const { k, uit, ruis } = bomKlank, nu = k.currentTime + .01 + t, g = k.createGain(), filter = /pass$/.test(soort);
  const bron = filter ? k.createBufferSource() : k.createOscillator(), f = filter ? k.createBiquadFilter() : bron;
  if (filter) { bron.buffer = ruis; bron.loop = true; bron.connect(f); }
  f.type = soort; f.frequency.setValueAtTime(van, nu); f.frequency.exponentialRampToValueAtTime(naar, nu + duur);
  g.gain.setValueAtTime(.0001, nu); g.gain.exponentialRampToValueAtTime(luid, nu + .004);
  g.gain.setValueAtTime(luid, nu + duur * .35); g.gain.exponentialRampToValueAtTime(.0001, nu + duur);
  f.connect(g).connect(uit); bron.start(nu); bron.stop(nu + duur + .02);
}
const BOMGELUID = {
  tik: [['bandpass', 3200, 3200, 0, .035, 1], ['square', 1650, 1650, 0, .04, .55]],
  boem: [['lowpass', 7000, 2500, 0, .12, 1], ['lowpass', 4200, 350, .02, 1.7, 1], ['bandpass', 1400, 500, .02, 1.1, 1], ['sawtooth', 520, 70, 0, .7, .8], ['square', 330, 50, 0, 1.3, .7]]
};
function bomSpeel(naam) {
  if (bomKlank?.k.state !== 'running') return; // te laat is erger dan niet
  try { BOMGELUID[naam].forEach(a => bomToon(...a)); bomSluit(); } catch {}
}

GAMES.push({
  id: 'bom', group: 'klok', name: 'Tikkende bom', min: 3, time: '10 minuten',
  pitch: 'Noem iets dat past en geef de gsm door voor hij ontploft.',
  steps: [
    ['Lees de opdracht', 'Bijvoorbeeld “Iets in een koelkast”. Wie de gsm krijgt, steekt de lont aan en begint.'],
    ['Noem en geef door', 'Zeg iets dat past en geef de gsm dan pas aan je linkerbuur, met het scherm naar boven zodat iedereen de bom ziet. Wat al gezegd is, telt niet meer. Twijfelt de groep aan een antwoord? Dan moet je iets anders zeggen.'],
    ['Boem!', 'Hoe langer de lont brandt, hoe sneller de bom tikt en hoe roder het scherm. Wanneer hij ontploft, weet niemand. Wie de gsm dan vasthoudt, krijgt de bom.'],
    ['Volgende ronde', 'Tik aan wie de bom kreeg. Die speler begint de volgende ronde.']
  ],
  points: 'Elke ontploffing is een strafpunt. Wie op het einde de minste bommen heeft, wint.',
  defaults: { n: 8, fuse: 'normaal', geluid: true },
  options: () => choice('Hoeveel rondes?', 'n', [[5], [8], [12]])
    + choice('Hoelang brandt de lont?', 'fuse', [['kort', 'Kort: 10 tot 30 seconden'], ['normaal', 'Normaal: 20 tot 60 seconden']])
    + choice('Mag de bom geluid maken?', 'geluid', [[true, 'Ja'], [false, 'Nee']], opt().geluid ? `${navigator.audioSession ? 'Zet de iPhone niet op stil. ' : ''}Muziek uit een andere app speelt gewoon door.` : 'Je ziet de bom dan alleen kloppen.'),
  start() { S.round = { step: 0, total: opt().n, q: fresh(BOMB), accused: [], hits: [], first: S.players[rnd(S.players.length)].id }; S.screen = 'question'; },
  tik: () => bomSpeel('tik'),
  timeUp() { bomSpeel('boem'); S.screen = 'boom'; },
  prop: () => poster('boem'),
  views: {
    question() {
      const r = S.round;
      return `<div class="stage solo"><div class="in"><p>Ronde ${r.step + 1} van ${r.total}. Geef de gsm aan <b>${esc(nm(r.first))}</b>.</p><h1 class="question" style="--n:${longest(r.q)}" tabindex="-1">${esc(r.q)}</h1>${fig(byId(r.first))}</div></div>
${dock(go('light', 'Steek de lont aan'), link('swap', 'Andere opdracht') + LEAVE)}`;
    },
    // Pauze staat bovenaan: onderaan zou je erop tikken bij het doorgeven.
    play: () => S.round.timer.end ? `<div class="stage solo mid lont"><i class="hitte" style="opacity:${hitte(S.round.timer)}"></i><p class="corner">${link('pause', 'Pauze')}</p><div class="in"><h1 class="question" style="--n:${longest(S.round.q)}" tabindex="-1">${esc(S.round.q)}</h1>${poster('bom', 'fig bomb')}<p class="role">Zeg iets en geef door!</p></div></div>` : pauseView(`<p class="corner"><button class="link" data-a="opt" data-v="geluid:${!opt().geluid}">Geluid ${opt().geluid ? 'uit' : 'aan'}zetten</button></p>`),
    boom() {
      const r = S.round, n = r.accused.length;
      return `<div class="stage" style="flex:1"><div class="in"><h1 class="question" tabindex="-1">Boem!</h1><p>Wie had de gsm vast?</p>${pickList(S.players, r.accused)}</div></div>
${dock(go('next', !n ? 'Duid eerst iemand aan' : r.step + 1 === r.total ? 'Naar de einduitslag' : 'Volgende ronde', !n))}`;
    },
    final() {
      const r = S.round, of = p => r.hits.filter(h => h === p.id).length, all = [...S.players].sort((a, b) => of(a) - of(b)), top = all.filter(p => of(p) === of(all[0]));
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${esc(list(top.map(nameOf)))} ${top.length > 1 ? 'winnen' : 'wint'}!</h1><div class="duo ${top.length > 2 ? 'small' : ''}">${top.map(p => fig(p)).join('')}</div></div></div>
<div class="body"><div class="in"><section><h2>Aantal bommen</h2><ol class="rows">${all.map(p => `<li>${fig(p)}<b>${esc(nameOf(p))}</b><span class="num">${of(p)}</span></li>`).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { S.round.q = fresh(BOMB); },
    light() {
      const [min, span] = opt().fuse === 'kort' ? [10, 21] : [20, 41];
      S.round.timer = { left: min + rnd(span), end: null, tick: true };
      S.round.accused = [];
      bomAan(); runClock(); S.screen = 'play';
    },
    run() { bomAan(); DO.run(); },
    pause() { bomUit(); DO.pause(); lock(400); }, // waar “Pauze” stond, staat nu de geluidsknop
    pick(v) { S.round.accused = [+v]; },
    next() {
      const r = S.round, id = r.accused[0];
      r.hits.push(id); r.first = id; r.accused = []; r.timer = null;
      if (++r.step < r.total) { r.q = fresh(BOMB); S.screen = 'question'; } else S.screen = 'final';
    }
  }
});
