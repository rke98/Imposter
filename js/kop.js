// Kop op!: de rader houdt de gsm tegen het voorhoofd, de anderen helpen.
// Kantelen naar de grond is juist, naar het plafond is overslaan. Geeft de gsm geen beweging door, dan komen er knoppen.
const KOP_HOE = {
  zeg: ['Omschrijven', 'Zeg alles wat je wilt, behalve het woord of een stukje ervan.'],
  beeld: ['Uitbeelden', 'Alleen gebaren. Geen woorden en geen geluid.'],
  een: ['Eén woord', 'Iedereen mag per kaartje maar één woord roepen.'],
  geluid: ['Geluiden', 'Alleen geluiden. Geen woorden en geen gebaren.']
};
const KOP_OORDEEL = [
  [0, ['Nul. Je voorhoofd heeft meer gedaan dan je hersenen.', 'Niets. Zelfs de gsm schaamt zich.']],
  [3, ['Voorzichtig begonnen, en zo ook geëindigd.', 'Het hoofd was aanwezig, de rest volgt later.']],
  [7, ['Degelijk. Er zit leven in dat hoofd.', 'Niet slecht voor iemand die niets kon zien.']],
  [12, ['Indrukwekkend. En een beetje eng.', 'Zo snel denkt hier verder niemand.']],
  [99, ['Bovenmenselijk. Controleer de spiegels.', 'Dit kan niet zonder valsspelen.']]
];
const kopWie = r => S.players[(r.start + r.turn) % S.players.length];
const kopGoed = r => r.done.filter(c => c.ok).length;
const kopKaart = r => {
  const s = r.stapel === 'alles' ? KOPPEN[rnd(KOPPEN.length)] : KOPPEN.find(k => k.id === r.stapel);
  r.woord = fresh(s.kaarten);
};

// ---------- De kantelsensor ----------
// meet: er kwam een echte meting binnen. los: de gsm stond weer recht sinds de vorige kaart.
const KOP = { meet: false, los: false, stand: 'rechts', geweigerd: false, tel: 0 };
function kopKantel(e) {
  if (S.game !== 'kop' || !['aftel', 'play'].includes(S.screen)) return removeEventListener('deviceorientation', kopKantel);
  if (e.beta == null || e.gamma == null) return;
  // Hoeveel wijst het scherm (uit), de rechterkant (x) en de bovenkant (y) van de gsm omhoog? Van -1 tot 1.
  const b = e.beta * Math.PI / 180, g = e.gamma * Math.PI / 180;
  const uit = Math.cos(b) * Math.cos(g), x = -Math.cos(b) * Math.sin(g), y = Math.sin(b);
  const nieuw = !KOP.meet, stand = Math.abs(uit) > .5 ? KOP.stand : Math.abs(y) > Math.abs(x) ? 'recht' : x > 0 ? 'rechts' : 'links';
  KOP.meet = true;
  if (stand !== KOP.stand) { KOP.stand = stand; app.querySelector('.kop')?.classList.remove('recht', 'rechts', 'links'); app.querySelector('.kop')?.classList.add(stand); pas(); }
  const r = S.round;
  if (S.screen !== 'play' || !r.timer.end || opt().tik) return;
  if (nieuw) render(); // de knoppen zijn niet meer nodig
  if (Math.abs(uit) < .4) { KOP.los = true; if (r.flits && performance.now() > KOP.tot) kopVerder(); }
  else if (Math.abs(uit) > .7 && KOP.los && !r.flits) { KOP.los = false; kopKlaar(uit < 0); render(); }
}
// Een kaart is afgehandeld: eerst een vol gekleurd scherm, daarna pas het volgende woord.
function kopKlaar(ok) {
  const r = S.round;
  r.done.push({ woord: r.woord, ok }); r.flits = ok ? 'goed' : 'weg';
  KOP.tot = performance.now() + 450;
  tril(ok ? 60 : [30, 60, 30]); // zo merkt ook de rader dat het kantelen telt
  if (!KOP.meet || opt().tik) setTimeout(() => { if (S.round === r && r.flits && r.timer?.end) kopVerder(); }, 500);
}
function kopVerder() { S.round.flits = null; kopKaart(S.round); render(); }
function kopTel() {
  const beurt = ++KOP.tel;
  KOP.meet = KOP.los = false;
  addEventListener('deviceorientation', kopKantel);
  S.round.tel = 5; S.screen = 'aftel'; tril(30);
  const tik = () => {
    if (beurt !== KOP.tel || S.screen !== 'aftel') return;
    const r = S.round;
    if (--r.tel) { tril(30); setTimeout(tik, 1000); }
    else { tril(200); kopKaart(r); r.done = []; r.flits = null; r.timer = { left: opt().seconds, end: null }; runClock(); S.screen = 'play'; }
    render();
  };
  setTimeout(tik, 1000);
}
const kopVak = (klas, boven, midden, onder = '') => `<div class="kop ${KOP.stand} ${klas}"><div class="kop-vak"><div class="kop-rand">${boven}</div><div class="kop-midden">${midden}</div><div class="kop-voet">${onder}</div></div></div>`;

GAMES.push({
  id: 'kop', group: 'klok', name: 'Kop op!', min: 2, time: '10 tot 30 minuten',
  pitch: 'Gsm tegen je voorhoofd. Iedereen ziet het woord, behalve jij.',
  steps: [
    ['Kies een stapel', 'Wie raadt, kiest zelf waar het over gaat: beesten, moordwapens, foute films of erger.'],
    ['Gsm tegen je voorhoofd', 'Hou de gsm dwars, met het scherm naar de anderen. Na vijf tellen verschijnt het eerste woord.'],
    ['Raad erop los', 'De anderen omschrijven het woord of beelden het uit. Bij de instellingen kies je hoe.'],
    ['Kantel', 'Juist? Kantel het scherm naar de grond. Geen idee? Kantel het naar het plafond. Hou de gsm daarna weer recht, dan komt het volgende woord. Is de tijd om, dan staat er groot “Tijd!” en roept de groep “stop”. Een iPhone vraagt één keer of de app beweging mag meten: kies “Sta toe”.']
  ],
  points: 'Elk geraden woord is 1 punt. Overslaan kost niets, behalve tijd en aanzien.',
  defaults: { hoe: 'zeg', seconds: 60, rondes: 1, tik: false },
  options: () => choice('Wat doet de groep?', 'hoe', [...Object.entries(KOP_HOE).map(([k, [t]]) => [k, t]), ['wissel', 'Elke beurt anders']], KOP_HOE[opt().hoe]?.[1] ?? 'De app kiest per beurt: omschrijven, uitbeelden, één woord of geluiden.')
    + choice('Hoelang duurt een beurt?', 'seconds', [[45, '45 seconden'], [60, '60 seconden'], [90, '90 seconden']])
    + choice('Hoeveel beurten per speler?', 'rondes', [[1], [2], [3]])
    + choice('Juist of overslaan?', 'tik', [[false, 'Gsm kantelen'], [true, 'Op een knop tikken']], opt().tik ? 'Iemand naast de rader tikt.' : 'Werkt kantelen niet op jouw gsm? Dan verschijnen er vanzelf knoppen.'),
  hide: { aftel: 'klaar' },
  start() {
    S.round = { start: rnd(S.players.length), turn: 0, step: 0, done: [], punten: Object.fromEntries(S.players.map(p => [p.id, 0])), beste: null };
    this.actions.beurt();
  },
  timeUp() {
    const r = S.round;
    if (!r.flits) r.done.push({ woord: r.woord, ok: false, laat: true });
    r.flits = null; S.screen = 'check';
  },
  views: {
    geef: () => { const r = S.round, n = S.players.length * opt().rondes; return passTo(kopWie(r), `Beurt ${r.turn + 1} van ${n}. Geef de gsm aan`, 'kies', 'Kies een stapel', `<p>De groep mag alleen: <b>${KOP_HOE[r.hoe][0].toLowerCase()}</b>.</p>`); },
    kies: () => `<div class="stage"><div class="in"><h1 tabindex="-1">Waar gaat het over?</h1><p>${esc(nameOf(kopWie(S.round)))} kiest.</p>
<ul class="stapels"><li class="alles"><button data-a="stapel" data-v="alles"><b>Alles door elkaar</b>Voor wie niet kan kiezen</button></li>${KOPPEN.map(s => `<li><button data-a="stapel" data-v="${s.id}"><b>${s.naam}</b>${s.over}</button></li>`).join('')}</ul></div></div>${dock('', LEAVE)}`,
    klaar() {
      const r = S.round, [t, d] = KOP_HOE[r.hoe], tik = opt().tik || KOP.geweigerd;
      return `<div class="stage" style="flex:1"><div class="in"><p>${r.stapel === 'alles' ? 'Alles door elkaar' : KOPPEN.find(s => s.id === r.stapel).naam}</p><h1 tabindex="-1">Klaar, ${esc(nameOf(kopWie(r)))}?</h1>
<ul class="kop-uitleg"><li><b>De groep: ${t.toLowerCase()}</b>${d}</li><li><b>Jij: gsm tegen je voorhoofd</b>${tik ? 'Hou de gsm dwars, scherm naar de anderen. Iemand naast je tikt op “Juist” of “Overslaan”.' : 'Hou de gsm dwars, scherm naar de anderen. Juist? Kantel naar de grond. Overslaan? Kantel naar het plafond.' + (window.DeviceOrientationEvent?.requestPermission ? ' Vraagt je gsm om beweging te meten? Kies “Sta toe”.' : '')}</li></ul></div></div>
${dock(go('begin', 'Start'), link('kies', 'Andere stapel') + LEAVE)}`;
    },
    aftel: () => kopVak('', '', `<p>Gsm tegen je voorhoofd</p><h1 class="getal" tabindex="-1" aria-live="assertive">${S.round.tel}</h1>`, link('klaar', 'Wacht even')),
    play() {
      const r = S.round;
      if (!r.timer.end) return pauseView();
      if (r.flits) return kopVak(r.flits, '', `<h1 style="--n:10" tabindex="-1">${r.flits === 'goed' ? 'Juist!' : 'Volgende!'}</h1>${KOP.meet && !opt().tik ? '<p>Hou de gsm weer recht</p>' : ''}`);
      return kopVak('', `${clock()}<span>${KOP_HOE[r.hoe][0]}</span><span class="tel">${kopGoed(r)}</span>`, `<h1 style="--n:${longest(r.woord)}" tabindex="-1">${esc(r.woord)}</h1>`,
        KOP.meet && !opt().tik ? link('pause', 'Pauze') : `<button class="go no" data-a="res" data-v="weg">Overslaan</button><button class="go" data-a="res" data-v="goed">Juist</button>`);
    },
    check() {
      const r = S.round, n = kopGoed(r), z = KOP_OORDEEL.find(([m]) => n <= m)[1];
      return `<div class="stage"><div class="in"><h1 tabindex="-1">${esc(nameOf(kopWie(r)))} raadde er ${n}</h1><p>${z[r.turn % z.length]}</p></div></div>
<div class="body"><div class="in"><section><h2>Klopt dit?</h2><p style="margin-bottom:12px">Tik op een woord om het te verbeteren.</p>${r.done.map((c, i) => `<button class="fix" data-a="fix" data-v="${i}"><span>${esc(c.woord)}</span><span class="${c.ok ? 'tag' : ''}">${c.ok ? 'Juist' : c.laat ? 'Te laat' : 'Overgeslagen'}</span></button>`).join('')}</section></div></div>
${dock(go('next', r.turn + 1 < S.players.length * opt().rondes ? 'Volgende speler' : 'Naar de uitslag'), LEAVE)}`;
    },
    final() {
      const r = S.round, max = Math.max(...Object.values(r.punten)), top = S.players.filter(p => r.punten[p.id] === max), b = r.beste;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${!max ? 'Niemand raadde iets' : top.length === S.players.length ? 'Iedereen even slim' : `${esc(list(top.map(nameOf)))} ${top.length > 1 ? 'winnen' : 'wint'}!`}</h1>
${b ? `<p style="margin-inline:auto">Beste beurt: ${esc(nm(b.id))}, ${b.n} juist met “${b.naam}”.</p>` : ''}${feest(`<div class="duo ${top.length > 2 ? 'small' : ''}">${top.slice(0, 8).map(p => fig(p)).join('')}</div>`)}</div></div>
<div class="body"><div class="in"><section><h2>Scorebord</h2>${ranking(r.punten)}</section></div></div>${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    beurt() {
      const r = S.round, h = opt().hoe, ander = Object.keys(KOP_HOE).filter(k => k !== r.hoe);
      r.hoe = h === 'wissel' ? ander[rnd(ander.length)] : h;
      S.screen = 'geef';
    },
    kies() { S.screen = 'kies'; },
    stapel(v) { S.round.stapel = v; S.screen = 'klaar'; },
    klaar() { S.screen = 'klaar'; },
    // Een iPhone geeft beweging pas door na een vraag, en die mag alleen meteen na een tik.
    begin() {
      const E = window.DeviceOrientationEvent;
      if (opt().tik || KOP.geweigerd || !E?.requestPermission) return kopTel();
      const r = S.round, nee = () => { KOP.geweigerd = true; tell('Dan tikken we', 'Je gsm geeft geen beweging door. Iemand naast je tikt op “Juist” of “Overslaan”.', () => { if (S.round === r) { kopTel(); render(); } }); };
      E.requestPermission().then(a => { if (S.round !== r || S.screen !== 'klaar') return; if (a !== 'granted') return nee(); kopTel(); render(); }, nee);
    },
    res(v) { const r = S.round; if (r.flits) return; lock(350); kopKlaar(v === 'goed'); },
    run() { const r = S.round; KOP.los = false; if (r.flits) { r.flits = null; kopKaart(r); } DO.run(); },
    fix(v) { const c = S.round.done[v]; c.ok = !c.ok; },
    next() {
      const r = S.round, id = kopWie(r).id, n = kopGoed(r);
      r.punten[id] += n; addScore(id, n);
      if (n && n > (r.beste?.n || 0)) r.beste = { id, n, naam: r.stapel === 'alles' ? 'Alles door elkaar' : KOPPEN.find(s => s.id === r.stapel).naam };
      r.done = []; r.timer = null; r.turn++;
      if (r.turn < S.players.length * opt().rondes) this.beurt(); else S.screen = 'final';
    }
  }
});
