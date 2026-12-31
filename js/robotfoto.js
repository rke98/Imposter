// De robotfoto: een getuige zag de dader een paar tellen. Iemand anders tekent wat de getuige beschrijft. De rest wijst aan.
const BOEF_HUID = ['#ff8a5c', '#ffd21f', '#8ad1ff', '#f7a8d0', '#9be36b', '#c79bff', '#ffe3c2', '#d8a37a'], BOEF_HAAR = [K, '#7a3b12', '#e3122c', '#ffb400', '#ffffff', '#2f6bff', '#ff5fa8'], BOEF_KLEED = ['#2f6bff', '#e3122c', K, '#0f8f6f', '#5b2a9d', '#ffd21f', '#8d99ae'];
const boefLijn = (d, c = K, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Elk kenmerk: hoeveel soorten er zijn, en hoe het eruitziet
const BOEF_BROUW = ['', shape('M27 42 48 42 48 47 27 47zM53 41 75 40 75 45 53 46z', K), shape('M26 37 49 46 48 51 25 43zM76 36 53 45 54 50 77 42z', K), shape('M27 41 75 39 75 45 28 47z', K), boefLijn('M28 44Q38 34 48 43M54 42Q64 32 74 41')];
const BOEF_NEUS = ['', shape('M51 54 43 71 54 71z', K, 'opacity=".45"'), '<circle cx="51" cy="63" r="8" fill="#e3122c"/>', boefLijn('M50 51 55 57 48 61 54 66 47 67'), shape('M42 63 60 62 63 71 40 72z', K, 'opacity=".4"')];
const BOEF_MOND = MOUTH.map(m => shape(m, K)).concat(boefLijn('M37 81Q51 71 66 79'), shape('M35 73 69 71 65 86 40 88z', K) + shape('M39 74 65 73 64 78 40 79z', '#fff') + shape('M49 73 55 73 55 78 49 78z', '#ffb400'));
const boefBaard = (n, c) => ['', shape('M33 72Q42 64 51 70 60 63 70 70 60 76 51 74 42 78 33 72z', c), shape('M22 62 30 70 36 73 51 70 67 71 74 68 80 60 76 84 62 100 44 101 28 88zM40 76 41 83 52 86 62 82 64 75 52 74z', c, 'fill-rule="evenodd"'), shape('M43 88 60 87 56 103 47 104z', c), shape('M22 40 27 40 30 72 24 70zM80 38 75 38 74 70 79 66z', c)][n];
const BOEF_TEKEN = ['', boefLijn('M64 46 74 74M63 56 72 53M66 64 75 61', '#b3001b', 3), shape('M26 28 80 47 79 51 25 32z', K) + shape('M27 45 49 46 47 62 32 63z', K), shape('M70 62 74 70A4 4 0 1 1 66 70z', '#1a48bd'), '<circle cx="82" cy="66" r="6" fill="none" stroke="#c98f00" stroke-width="4"/>', shape('M25 66 42 60 44 66 27 72z', '#fff') + shape('M32 65 37 63 38 67 33 69z', '#e3122c'), '<circle cx="66" cy="68" r="3.5" fill="#15110e"/>', shape('M55 98 68 96 63 108z', '#1a48bd')];
const BOEF_DELEN = { h: 3, s: BOEF_HUID.length, k: HAIR.length + 1, c: BOEF_HAAR.length, o: EYES.length, b: BOEF_BROUW.length, n: BOEF_NEUS.length, m: BOEF_MOND.length, d: 5, x: BOEF_TEKEN.length, w: BOEF_KLEED.length };
const boef = (f, c = 'boef') => {
  const skin = BOEF_HUID[f.s], hair = BOEF_HAAR[f.c], [head, shade] = HEAD[f.h];
  return `<svg class="${c}" viewBox="0 -18 100 138" aria-hidden="true">${shape('M4 120 13 99 38 89 64 88 88 97 96 120z', BOEF_KLEED[f.w])}${shape('M37 78 64 76 66 94 51 106 36 95z', skin)}${shape(head, K, 'transform="translate(2.500 3)" opacity=".9"')}${shape(head, skin)}${shape(shade, K, 'opacity=".12"')}${f.x === 7 ? BOEF_TEKEN[7] : ''}${EYES[f.o](0)}${BOEF_BROUW[f.b]}${boefBaard(f.d, hair)}${BOEF_NEUS[f.n]}${BOEF_MOND[f.m]}${f.k ? HAIR[f.k - 1](hair) : ''}${f.x === 7 ? '' : BOEF_TEKEN[f.x]}</svg>`;
};
ART.robotfoto = shape('M20 12 168 4 178 168 30 176z', K, 'transform="translate(6 7)"') + shape('M20 12 168 4 178 168 30 176z', '#fff') + `<svg x="42" y="6" width="112" height="154" viewBox="0 -18 100 138">${boef({ h: 0, s: 1, k: 3, c: 2, o: 0, b: 2, n: 1, m: 3, d: 0, x: 2, w: 0 })}</svg>`
  + shape('M34 172 172 164 174 192 36 200z', '#e3122c') + `<text x="104" y="190" text-anchor="middle" transform="rotate(-3 104 182)" style="font:900 24px var(--big);fill:#fff">GEZOCHT</text>` + shape('M88-4 112-6 112 16 90 18z', '#ffd21f');

const ROBOT_ZAAK = ['het verdwenen orgel van de paus', 'de dode in de jacuzzi', 'de overval op de spermabank', 'de vergiftigde bruidstaart', 'de gestolen urne', 'het lijk in de diepvries', 'de brand in het casino', 'de ontvoerde poedel van de minister', 'de moord op de tandarts', 'de doorgezaagde goochelaar', 'het gijzeldrama in de frituur', 'de lege kluis van de weduwe', 'het ongeluk dat er geen was', 'de vermiste stripper', 'het hoofd in de hoedendoos', 'de dood van een parkeerwachter', 'de gestolen gebitten van het rusthuis', 'de naakte wurger',
  'de schietpartij op het schaaktoernooi', 'de ontplofte camper', 'het bloedbad in het naaiatelier', 'de vals gespeelde begrafenis', 'de kannibaal van de camping', 'de chantage van de bisschop', 'de slachting in het tuincentrum', 'de verdronken zwemleraar', 'de diefstal van de lijkwagen', 'de dubbele moord in kamer 12', 'de saboteur van de achtbaan', 'de vergiftiger van het personeelsfeest'];
const ROBOT_NAAM = ['Eddy', 'Rosa', 'Gust', 'Mireille', 'Franky', 'Olga', 'Kamiel', 'Chantal', 'Dimitri', 'Yvette', 'Rocco', 'Ludmilla', 'Etienne', 'Carmen', 'Boris', 'Jacqueline', 'Vito', 'Solange', 'Achiel', 'Natasja', 'Rudy', 'Simonne', 'Igor', 'Bernadette'];
const ROBOT_BIJ = ['de Tang', 'het Mes', 'de Stille', 'Zuurvat', 'de Glimlach', 'Koude Hand', 'de Notaris', 'Dubbele Bodem', 'de Kapper', 'Halve Long', 'de Vleesmolen', 'Zonder Berouw', 'de Schoonzoon', 'Natte Lucifer', 'de Dweil', 'Gouden Kies', 'de Wurgslang', 'Lange Vinger', 'de Boekhouder', 'Vals Gebit', 'de Lift', 'Zwarte Sneeuw', 'de Neef', 'Dood Gewicht'];
// Wat de getuige moeilijker maakt
const ROBOT_LAST = ['Vergelijk alles met eten.', 'Je bent stomdronken, en zo praat je ook.', 'Zeg alleen wat er níét te zien is.', 'Gebruik nooit meer dan drie woorden na elkaar.', 'Beschrijf alleen het karakter en het verleden van de dader, geen uiterlijk.', 'Je bent smoorverliefd op de dader en dat hoor je.', 'Zeg niets. Gebruik alleen je eigen gezicht en je handen.', 'Fluister alles, je wordt afgeluisterd.', 'Zeg alleen ja of nee. De tekenaar moet de vragen stellen.', 'Beschrijf de dader als een dure wijn.', 'Lieg over precies één ding. Niemand weet wat.', 'Vergelijk elk kenmerk met iemand hier in de kamer.',
  'Noem geen enkele kleur.', 'Praat als een makelaar die een krot wil verkopen.', 'Je bent doodsbang en maakt geen enkele zin af.', 'Begin elke zin met “Edelachtbare”.', 'Beschrijf het gezicht van onder naar boven, zonder te zeggen waar je zit.', 'Zeg nooit haar, ogen, neus of mond.', 'Beledig de dader bij elk kenmerk.', 'Praat zonder adem te halen. Moet je toch ademen, dan ben je klaar.'];
const ROBOT_FOUT = ['Er zit nu een onschuldige vast. De dader stuurt een kaartje.', 'De verkeerde bekent toch, uit beleefdheid.', 'De dader keek toe hoe jullie de verkeerde meenamen, en zwaaide.', 'Dit wordt een heel dure schadevergoeding.', 'De echte dader is al op het vliegtuig.', 'Een rechtszaak later blijkt: die was die avond bij zijn moeder.'];
const ROBOT_GOED = ['De dader bekent alles, behalve spijt.', 'Levenslang, met zicht op een muur.', 'De dader vraagt om een kopie van de tekening.', 'Opgepakt in badjas, met het bewijs nog in de hand.', 'De dader ontkent, maar dat gezicht liegt niet.', 'Betrapt aan het ontbijt. De eieren waren nog warm.'];
const robotTitel = d => d === 0 ? 'Blinde vinken' : d < .5 ? 'Geschorst' : d < .75 ? 'Bruikbare speurders' : d < 1 ? 'De schrik van de onderwereld' : 'Niemand ontsnapt';

const robotRand = () => Object.fromEntries(Object.entries(BOEF_DELEN).map(([k, n]) => [k, rnd(n)]));
// Zie je dat twee gezichten verschillen? Haarkleur telt pas als er haar is, ogen niet achter een lapje.
const robotZicht = f => JSON.stringify({ ...f, w: 0, c: f.k || f.d ? f.c : -1 });
// Vijf dubbelgangers die elk op twee punten verschillen van de dader
function robotRij() {
  const dader = robotRand(), rij = [dader], anders = Object.keys(BOEF_DELEN).filter(k => k !== 'w' && k !== 's');
  if (!dader.k && !dader.d) dader.k = 1 + rnd(HAIR.length); // iets om te onthouden
  while (rij.length < 6) {
    const f = { ...dader, w: rnd(BOEF_KLEED.length) };
    for (const k of shuffle(anders).slice(0, 2)) f[k] = (f[k] + 1 + rnd(BOEF_DELEN[k] - 1)) % BOEF_DELEN[k];
    if (rij.every(o => robotZicht(o) !== robotZicht(f))) rij.push(f);
  }
  const mix = shuffle(rij);
  return { rij: mix, dader: mix.indexOf(dader) };
}
const robotGetuige = r => S.players[(r.start + r.step) % S.players.length], robotTekenaar = r => S.players[(r.start + r.step + 1) % S.players.length];
function robotNieuw(r) {
  Object.assign(r, { zaak: fresh(ROBOT_ZAAK), alias: `${ROBOT_NAAM[rnd(ROBOT_NAAM.length)]} “${ROBOT_BIJ[rnd(ROBOT_BIJ.length)]}”`, last: r.moeilijk ? fresh(ROBOT_LAST) : '', ...robotRij(), pick: null, gezien: false, timer: null, lines: [], c: 0, w: 0 });
  S.screen = 'getuige';
}

GAMES.push({
  id: 'robotfoto', group: 'maken', name: 'De robotfoto', min: 3, time: '10 tot 15 minuten',
  pitch: 'De getuige zag de dader een paar tellen. Jij tekent wat je hoort, de rest wijst de dader aan.',
  steps: [
    ['De getuige kijkt', 'Eén speler ziet het gezicht van de dader, een paar tellen lang. Daarna is het weg.'],
    ['De tekenaar tekent', 'De getuige beschrijft hardop, de volgende speler tekent. Meestal heeft de getuige een probleem, zoals “Je bent stomdronken” of “Vergelijk alles met eten”.'],
    ['De rest wijst aan', 'Zes verdachten staan op een rij en lijken verdacht goed op elkaar. De getuige en de tekenaar zwijgen en trekken geen gezichten. De anderen kiezen samen.'],
    ['Volgende zaak', 'De rollen schuiven door. Na de laatste zaak zien jullie hoeveel onschuldigen er vastzitten.']
  ],
  points: 'Jullie spelen samen tegen de misdaad. Wie een zaak oplost, mag dat de hele avond zeggen.',
  defaults: { zaken: 5, kijk: 7, moeilijk: true, tijd: 90 },
  options: () => choice('Hoeveel zaken?', 'zaken', [[3], [5], [8], [12]])
    + choice('Hoelang ziet de getuige de dader?', 'kijk', [[4, '4 seconden'], [7, '7 seconden'], [12, '12 seconden']])
    + choice('Een lastige getuige?', 'moeilijk', [[true, 'Ja'], [false, 'Nee']], 'De getuige krijgt telkens een probleem, van dronken tot smoorverliefd.')
    + choice('Hoelang mag je tekenen?', 'tijd', [[60, '1 minuut'], [90, '90 seconden'], [0, 'Geen klok']]),
  hide: { gezicht: 'tekenaar', sketch: 'tekenaar' },
  timeUp() { if (S.screen === 'gezicht') S.screen = 'tekenaar'; else if (S.screen === 'sketch') this.actions.klaar(true); },
  start() {
    S.round = { turn: 0, step: 0, start: rnd(S.players.length), total: opt().zaken, kijk: opt().kijk, moeilijk: opt().moeilijk, tijd: opt().tijd, archief: [] };
    robotNieuw(S.round);
  },
  views: {
    getuige() {
      const r = S.round;
      return passTo(robotGetuige(r), `Zaak ${r.step + 1} van ${r.total}: ${r.zaak}. Geef de gsm aan`, 'gezicht', 'Toon de dader', `<p>Jij bent de getuige. Je ziet het gezicht ${r.kijk} tellen. Zorg dat niemand meekijkt.</p>`);
    },
    gezicht: () => `<div class="stage solo mid robot-zie"><div class="in"><h1 tabindex="-1">Onthoud dit gezicht</h1>${boef(S.round.rij[S.round.dader])}${clock()}</div></div>${dock(go('genoeg', 'Ik heb genoeg gezien'))}`,
    tekenaar() {
      const r = S.round;
      return passTo(robotTekenaar(r), 'Geef de gsm aan', 'sketch', r.lines.length ? 'Teken verder' : 'Begin te tekenen', `<p>Jij tekent wat ${esc(nameOf(robotGetuige(r)))} hardop beschrijft.${r.last ? ' Er is wel een probleem met de getuige:' : ' Iedereen luistert mee.'}</p>${r.last ? `<p class="robot-last">${r.last}</p>` : ''}`);
    },
    sketch() {
      const r = S.round, n = r.lines.length;
      return `<div class="stage teken-vel erger-vel"><div class="in"><h1 tabindex="-1">${r.timer ? clock() : 'Teken'}</h1><p class="teken-tip">${r.last ? `${esc(nameOf(robotGetuige(r)))}: ${r.last}` : `${esc(nameOf(robotGetuige(r)))} beschrijft, jij tekent.`}</p>
${tekenBlad(r.lines, 1000, 'Tekenblad voor de robotfoto')}
${tekenGerei(r)}</div></div>
${dock(go('klaar', n ? 'De robotfoto is klaar' : 'Teken eerst iets', !n), n ? link('undo', 'Laatste lijn weg') + link('clean', 'Alles weg') : LEAVE)}`;
    },
    rij() {
      const r = S.round;
      return `<div class="stage"><div class="in robot-kop">${tekenPrent(r.lines)}<div><h1 class="erger-kop" tabindex="-1">Wie is het?</h1><p>${esc(nameOf(robotGetuige(r)))} en ${esc(nameOf(robotTekenaar(r)))} zwijgen en kijken naar de grond. De rest kiest samen.</p></div></div></div>
<div class="body"><div class="in"><ul class="robot-rij">${r.rij.map((f, i) => `<li><button data-a="mark" data-v="${i}" aria-pressed="${r.pick === i}" aria-label="Verdachte ${i + 1}">${boef(f)}<b>${i + 1}</b></button></li>`).join('')}</ul></div></div>
${dock(go('arresteer', r.pick === null ? 'Tik een verdachte aan' : `Arresteer nummer ${r.pick + 1}`, r.pick === null), LEAVE)}`;
    },
    uitslag() {
      const r = S.round, z = r.archief.at(-1), last = r.step + 1 === r.total;
      return `<div class="stage"><div class="in"><p>${cap(r.zaak)}</p><h1 tabindex="-1">${z.ok ? 'Gepakt!' : 'De verkeerde!'}</h1><p>${z.ok ? `Het was ${esc(r.alias)}.` : `Nummer ${r.pick + 1} was onschuldig. Het was nummer ${r.dader + 1}, ${esc(r.alias)}.`} ${z.tekst}</p></div></div>
<div class="body"><div class="in"><div class="robot-duel"><figure>${tekenPrent(r.lines)}<figcaption>De robotfoto van ${esc(z.by)}</figcaption></figure><figure>${boef(r.rij[r.dader])}<figcaption>De dader</figcaption></figure>${z.ok ? '' : `<figure>${boef(r.rij[r.pick])}<figcaption>De pechvogel</figcaption></figure>`}</div></div></div>
${dock(go('verder', last ? 'Naar het archief' : 'Volgende zaak'), last ? '' : LEAVE)}`;
    },
    final() {
      const r = S.round, ok = r.archief.filter(z => z.ok).length;
      return `<div class="stage"><div class="in"><p>${ok} van de ${r.archief.length} zaken opgelost</p><h1 tabindex="-1">${robotTitel(ok / r.archief.length)}</h1></div></div>
<div class="body"><div class="in">${r.archief.map(z => `<section><h2>${cap(z.zaak)}</h2><div class="robot-duel"><figure>${tekenPrent(z.lines)}<figcaption>${esc(z.by)}</figcaption></figure><figure>${boef(z.dader)}<figcaption>${esc(z.alias)}, ${z.ok ? 'gepakt' : 'nog op vrije voeten'}</figcaption></figure></div></section>`).join('')}</div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    ...TEKEN_ACTIES,
    gezicht() { const r = S.round; r.timer = { left: r.kijk, end: null }; runClock(); S.screen = 'gezicht'; },
    genoeg() { stopClock(); S.round.timer = null; S.screen = 'tekenaar'; },
    sketch() { const r = S.round; if (!r.gezien) { stopClock(); r.timer = null; r.gezien = true; } S.screen = 'sketch'; tekenKlok(r, r.tijd); },
    klaar(op) { tekenStop(); const r = S.round; if (op !== true && !r.lines.length) return; stopClock(); r.timer = null; S.screen = 'rij'; },
    mark(v) { S.round.pick = +v; },
    arresteer() {
      const r = S.round, ok = r.pick === r.dader;
      if (r.pick === null) return;
      r.archief.push({ zaak: r.zaak, alias: r.alias, ok, by: nameOf(robotTekenaar(r)), lines: r.lines, dader: r.rij[r.dader], tekst: fresh(ok ? ROBOT_GOED : ROBOT_FOUT) });
      geluid(ok ? 'goed' : 'fout'); S.screen = 'uitslag';
    },
    verder() { const r = S.round; if (r.step + 1 < r.total) { r.step++; robotNieuw(r); } else S.screen = 'final'; }
  }
});
