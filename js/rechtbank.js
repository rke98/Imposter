// De rechtbank: iemand staat terecht voor iets belachelijks. De teksten staan in rechtzaken.js.
ART.rechtbank = shape('M46 78 66 40 104 26 142 38 160 74 156 148 172 204 34 204 48 146z', K) + shape('M66 64 100 50 138 62 142 104 128 142 104 160 80 144 66 108z', '#ffe3c2') + shape('M106 50 138 62 142 104 128 142 104 160 110 110z', '#d8a37a')
  + shape('M52 76 152 62 156 88 54 102z', '#fff') + shape('M106 69 152 62 156 88 108 95z', '#d8d2cc') + shape('M152 64 186 50 180 72 192 88 156 86z', '#fff')
  + shape('M112 74 126 66 140 74 126 84z', '#ffd21f') + '<circle cx="127" cy="75" r="5" fill="#15110e"/>' + shape('M88 124 122 118 118 132 94 136z', '#e3122c') + shape('M58 172 104 160 150 172 158 204 50 204z', '#5b2a9d')
  + shape('M22 96 30 95 34 204 26 204z', '#ffd21f') + shape('M-4 104 58 92 60 100 -2 112z', '#ffd21f') + shape('M-6 140 22 138 16 152 0 153z', '#ffd21f') + shape('M36 124 64 122 58 136 42 137z', '#ffd21f') + '<path d="M8 108L-4 140M8 108L20 138M50 98L38 124M50 98L62 122" stroke="#ffd21f" stroke-width="3"/>' + shape('M2 126 14 125 13 139 3 140z', '#e3122c');

const RECHT_ROL = { beklaagde: 'beklaagde', aanklager: 'aanklager', advocaat: 'advocaat', getuige: 'getuige', jury: 'jurylid', rechter: 'rechter' };
const rechtRollen = n => ['beklaagde', 'aanklager', ...(n > 4 ? ['advocaat'] : []), ...Array(n < 7 ? 1 : n < 11 ? 2 : 3).fill('getuige')];
const rechtMet = (r, rol) => r.orde.filter(id => r.rol[id] === rol);
const rechtBij = (r, rol) => rechtMet(r, rol)[0];
const rechtVerdediger = r => rechtBij(r, 'advocaat') ?? rechtBij(r, 'beklaagde');
const rechtVul = (r, t) => t.replace(/\{([XYA])\}/g, (_, l) => esc(nm(l === 'X' ? rechtBij(r, 'beklaagde') : l === 'Y' ? r.ander : rechtBij(r, 'aanklager'))));
const rechtZaak = r => RECHTZAKEN[r.zaak];
const rechtStemmers = r => [...rechtMet(r, 'jury'), rechtBij(r, 'rechter')];
// De kaarten gaan de tafel rond, te beginnen naast de rechter: die krijgt de gsm als laatste en houdt hem bij.
const rechtDoor = r => { const l = S.players.map(p => p.id), i = l.indexOf(rechtBij(r, 'rechter')) + 1; return [...l.slice(i), ...l.slice(0, i)]; };
const rechtStukken = (r, n) => { const z = rechtZaak(r); return `<ul class="recht-stuk">${[...z[2], z[3]].slice(0, n).map((s, i) => `<li><b>${'ABCD'[i]}</b><span>${rechtVul(r, s)}</span></li>`).join('')}</ul>`; };
const rechtTal = n => n === 1 ? '1 stem' : `${n} stemmen`;
// De fasen van een zitting: [soort, wie, titel, wat de rechter voorleest, deel van de spreektijd]
function rechtFasen(r) {
  const x = rechtBij(r, 'beklaagde'), a = rechtBij(r, 'aanklager'), v = rechtVerdediger(r), g = rechtMet(r, 'getuige'), jury = rechtMet(r, 'jury').length;
  return [
    ['pleit', a, 'De aanklager', 'Leg uit wat er volgens u gebeurd is, en waarom de bewijzen dat aantonen. Wat u niet weet, verzint u.', 1],
    ['pleit', v, v === x ? 'De beklaagde' : 'De verdediging', 'Er is vast een heel onschuldige uitleg voor al die bewijzen. Het hof is benieuwd.', 1],
    ...g.map((id, i) => ['getuige', id, g.length > 1 ? `Getuige ${i + 1}` : 'De getuige', `Vertel wat u gezien hebt. Daarna stellen ${v === x ? 'de aanklager en de beklaagde' : 'de aanklager en de advocaat'}${jury ? ', en ook de jury,' : ''} vragen.`, 1.25]),
    ['bewijs', a, 'Nieuw bewijs', '', 0],
    ['verhoor', x, 'Het verhoor', `Beklaagde, sta op. Iedereen mag nu vragen stellen. U antwoordt zelf${v === x ? '' : ', hoe hard uw advocaat ook het hoofd schudt'}.`, 1.5],
    ['slot', a, 'De laatste woorden', `Eerst ${esc(nm(a))}, dan ${esc(nm(v))}. Elk één zin. Maak er een goede van.`, .5]
  ];
}
const rechtFase = r => rechtFasen(r)[r.fase];
// Verdeelt de rollen en de geheime kaarten van één zaak
function rechtNieuw(r) {
  // Met velen schuiven de rollen drie plaatsen door: wie nu jurylid is, krijgt dan sneller een grote rol.
  const n = S.players.length, stap = n > 7 ? 3 : 1, volg = r.tafel.map((_, i) => i).sort((a, b) => a % stap - b % stap || a - b), schuif = volg[r.nr % n], rollen = rechtRollen(n), rij = r.tafel.map((_, i) => r.tafel[(i + schuif) % n]);
  r.orde = rij; r.rol = {};
  rij.forEach((id, i) => { r.rol[id] = i === n - 1 ? 'rechter' : rollen[i] || 'jury'; });
  r.zaak = RECHTZAKEN.indexOf(fresh(RECHTZAKEN, z => z[0]));
  r.ander = shuffle(rij.filter(id => !['beklaagde', 'rechter'].includes(r.rol[id])))[0];
  r.schuld = rnd(2) === 1;
  const z = rechtZaak(r), waar = shuffle(z[r.schuld ? 4 : 5]), vals = shuffle(z[r.schuld ? 5 : 4]), jury = rechtMet(r, 'jury');
  r.kaart = {}; r.beloofd = null;
  for (const id of rij) {
    const rol = r.rol[id], k = r.kaart[id] = {};
    if (opt().trek && rol !== 'jury' && rol !== 'beklaagde') { const soort = rol === 'aanklager' || rol === 'advocaat' ? 'spreker' : rol; k.trek = fresh(RECHT_TREK[soort]); }
    if (rol === 'getuige') { k.liegt = rnd(2) === 1; k.zag = (k.liegt ? vals : waar).pop(); }
    if (rol === 'jury') k.vraag = fresh(RECHT_VRAAG);
  }
  // Vanaf twee juryleden is er vaak eentje omgekocht, door de ene of de andere kant
  if (jury.length > 1 && rnd(4)) { const id = jury[rnd(jury.length)]; r.beloofd = { id, schuldig: rnd(2) === 1 }; }
  Object.assign(r, { turn: 0, fase: 0, timer: null, om: false, bezwaar: null, gebruikt: false, tegen: [], beslist: null, vonnis: null, drie: [], straf: null, winst: {} });
  S.screen = 'zaak';
}
const rechtKlok = r => { const s = opt().tijd * rechtFase(r)[4]; return s ? Math.round(s / 5) * 5 : 0; };
const rechtGa = s => { S.screen = s; S.round.step++; };
const rechtUitslag = r => { const st = rechtStemmers(r), tegen = r.tegen.length, voor = st.length - tegen; return { tegen, voor, gelijk: tegen === voor, schuldig: tegen === voor ? r.beslist : tegen > voor }; };
// Wie kreeg een punt, en waarom
function rechtPunten(r) {
  const juist = r.vonnis === r.schuld, w = {};
  for (const id of r.orde) {
    const rol = r.rol[id];
    if (rol === 'aanklager') w[id] = r.vonnis ? 1 : 0;
    else if (rol === 'beklaagde' || rol === 'advocaat') w[id] = r.vonnis ? 0 : 1;
    else if (rol === 'getuige') w[id] = r.kaart[id].liegt ? +!juist : +juist;
    else if (r.beloofd?.id === id) w[id] = +(r.vonnis === r.beloofd.schuldig);
    else w[id] = +(r.tegen.includes(id) === r.schuld);
  }
  return w;
}
const rechtStraffen = r => { const l = r.vonnis ? RECHT_STRAF : RECHT_SCHADE; r.drie = [1, 2, 3].map(() => l.indexOf(fresh(l))); r.straf = null; };

GAMES.push({
  id: 'rechtbank', group: 'beleven', name: 'De rechtbank', min: 4, time: '10 minuten per zaak',
  pitch: 'Iemand van jullie staat terecht voor iets belachelijks. Pleit, lieg en vel een vonnis.',
  steps: [
    ['De aanklacht', 'De app beschuldigt iemand en verdeelt de rollen: beklaagde, aanklager, advocaat, getuigen, jury en rechter. Met vier verdedigt de beklaagde zichzelf.'],
    ['De geheime kaarten', 'De gsm gaat één keer rond. Alleen de beklaagde en de getuigen weten wat er echt gebeurd is. Sommige getuigen zijn omgekocht en moeten liegen.'],
    ['De zitting', 'De rechter houdt de gsm vast en leidt alles. Eerst de pleidooien, dan de getuigen, dan een verhoor. Wat je niet weet, verzin je ter plaatse.'],
    ['Bezwaar!', 'Roep het wanneer je wilt. De rechter tikt op “Bezwaar!” en de app beslist, één keer per spreker. Dat loopt niet altijd goed af.'],
    ['Het vonnis', 'De jury en de rechter stemmen tegelijk: duim omlaag is schuldig, duim omhoog is vrij. De rechter kiest een straf, die meteen wordt uitgevoerd.'],
    ['De waarheid', 'Pas daarna zie je of het vonnis klopte, en wie er omgekocht was. In de volgende zaak schuiven de rollen door.']
  ],
  points: 'Iedereen kan per zaak 1 punt verdienen. De aanklager bij een veroordeling, de beklaagde en de advocaat bij vrijspraak. Een getuige als het hof die gelooft. De jury en de rechter als ze juist stemden.',
  defaults: { zaken: 3, tijd: 60, trek: true },
  options: () => choice('Hoeveel zaken?', 'zaken', [[1], [2], [3], [5]], 'Reken op een minuut of tien per zaak.')
    + choice('Hoelang mag iemand spreken?', 'tijd', [[40, '40 seconden'], [60, '1 minuut'], [90, '90 seconden'], [0, 'Geen klok']])
    + choice('Krijgt iedereen een karaktertrek?', 'trek', [[true, 'Ja'], [false, 'Nee']], 'Bijvoorbeeld “Je bent smoorverliefd op de rechter” of “Je hebt het dossier niet gelezen”.'),
  hide: { kaart: 'geef' },
  timeUp() { S.round.timer = null; S.round.om = true; },
  start() {
    S.round = { nr: 0, step: 0, total: opt().zaken, tafel: shuffle(S.players.map(p => p.id)), totaal: {}, archief: [] };
    rechtNieuw(S.round);
  },
  views: {
    zaak() {
      const r = S.round, z = rechtZaak(r);
      return `<div class="stage"><div class="in"><p>Zaak ${r.nr + 1} van ${r.total}. ${esc(nm(rechtBij(r, 'rechter')))} is rechter en leest plechtig voor</p><h1 class="erger-kop" tabindex="-1">${z[0]}</h1><p class="recht-klacht">${rechtVul(r, z[1])}</p></div></div>
<div class="body"><div class="in"><section><h2>De bewijzen</h2>${rechtStukken(r, 3)}</section>
<section><h2>Wie is wie?</h2><ul class="recht-rollen">${r.orde.map(id => `<li>${fig(byId(id), id === rechtBij(r, 'beklaagde'))}<span>${esc(nm(id))}<small>${cap(RECHT_ROL[r.rol[id]])}</small></span></li>`).join('')}</ul></section></div></div>
${dock(go('deel', 'Deel de geheime kaarten uit'), LEAVE)}`;
    },
    geef() {
      const r = S.round, id = rechtDoor(r)[r.turn];
      return passTo(byId(id), 'Geef de gsm aan', 'kaart', 'Toon mijn kaart', `<p>Jij bent ${{ getuige: 'een ', jury: '' }[r.rol[id]] ?? 'de '}${RECHT_ROL[r.rol[id]]}. Laat niemand meelezen.</p>`);
    },
    kaart() {
      const r = S.round, id = rechtDoor(r)[r.turn], rol = r.rol[id], k = r.kaart[id], z = rechtZaak(r), x = esc(nm(rechtBij(r, 'beklaagde'))), last = r.turn + 1 === r.orde.length;
      const vak = (t, s) => `<div class="recht-kaart"><h2>${t}</h2><p>${s}</p></div>`, eigen = rol === 'getuige' && r.ander === id;
      const [kop, vakken] = {
        beklaagde: () => [r.schuld ? 'Je hebt het gedaan' : 'Je bent onschuldig', [vak('Dit is er echt gebeurd', `“${rechtVul(r, z[r.schuld ? 6 : 7])}”`), vak('Jouw doel', r.schuld ? 'Lieg dat het kraakt. Bij vrijspraak krijg je een punt.' : 'Raak vrij. Dan krijg je een punt. De waarheid vertellen mag, maar misschien verzin je liever iets minder gênants.')]],
        aanklager: () => ['Je bent de aanklager', [vak('Jouw doel', `Laat ${x} veroordelen, schuldig of niet. Dan krijg je een punt.`)]],
        advocaat: () => ['Je bent de advocaat', [vak('Jouw doel', `Krijg ${x} vrij, schuldig of niet. Dan krijg je een punt. Je cliënt heeft je niets verteld, en dat is een slecht teken.`)]],
        getuige: () => [k.liegt ? 'Je bent omgekocht' : 'Je zag het echt', [vak(k.liegt ? 'Dit moet je zeggen' : 'Dit heb je gezien', rechtVul(r, k.zag)), vak('Jouw doel', k.liegt ? `Het is gelogen. ${x} is ${r.schuld ? 'schuldig' : 'onschuldig'}. Krijg het hof zover dat het zich vergist, dan krijg je een punt.` : `Het is de waarheid. ${x} is ${r.schuld ? 'schuldig' : 'onschuldig'}. Komt het hof daar ook achter, dan krijg je een punt.`), vak('Zo doe je dat', `Vertel het met veel details, die mag je verzinnen. Zeg nooit gewoon “schuldig” of “onschuldig”.${eigen ? ' De zaak gaat ook over jou. Speel dat uit.' : ''}`)]],
        jury: () => [r.beloofd?.id === id ? 'Je bent omgekocht' : 'Je zit in de jury', [r.beloofd?.id === id ? vak('Jouw doel', `Iemand betaalde je voor het vonnis “${r.beloofd.schuldig ? 'schuldig' : 'vrij'}”. Valt dat vonnis, dan krijg je een punt. Beïnvloed de anderen zonder dat het opvalt.`) : vak('Jouw doel', 'Zoek uit wie er liegt. Stem je juist, dan krijg je een punt.'), vak('Stel straks deze vraag', `“${k.vraag}”<br>Kies zelf wanneer, en aan wie.`)]],
        rechter: () => ['Je bent de rechter', [vak('Jouw doel', `Jij houdt de gsm, leest voor en bewaakt de orde. ${r.orde.length < 6 ? 'Er is geen jury: jij velt het vonnis alleen.' : 'Je stemt mee met de jury. Bij gelijke stand beslis jij.'} Zit je juist, dan krijg je een punt.`)]]
      }[rol]();
      return `<div class="stage" style="flex:1"><div class="in"><p>Alleen voor ${esc(nm(id))}</p><h1 class="erger-kop" tabindex="-1">${kop}</h1>${vakken.join('')}${k.trek ? vak('Zo speel je het', k.trek) : ''}</div></div>
${dock(go('klaar', last ? 'Verberg en open de zitting' : 'Verberg en geef door'))}`;
    },
    zitting() {
      const r = S.round, [soort, id, titel, zeg] = rechtFase(r), volgende = rechtFasen(r)[r.fase + 1], sec = rechtKlok(r), loopt = !!r.timer?.end, rechter = esc(nm(rechtBij(r, 'rechter')));
      if (soort === 'bewijs') return `<div class="stage mid recht-zit" style="flex:1"><div class="in"><p>${rechter}, onderbreek de zitting en lees voor</p><h1 class="erger-kop" tabindex="-1">Er is nieuw bewijs</h1><p class="recht-uit">${rechtVul(r, rechtZaak(r)[3])}</p><p><b>${esc(nm(id))}</b> en <b>${esc(nm(rechtVerdediger(r)))}</b> zeggen meteen, om het hardst, waarom dit hun gelijk bewijst.</p></div></div>${dock(go('verder', 'Stilte! Naar het verhoor'), LEAVE)}`;
      const wacht = sec && !r.timer && !r.om;
      return `<div class="stage recht-zit"><div class="in"><p>${titel}</p><h1 class="fit" style="--n:${Math.max(7, longest(nm(id)))}" tabindex="-1">${esc(nm(id))}</h1>${r.om ? '<p class="recht-uit">Tijd! Hamer af.</p>' : r.timer ? clock() : ''}<p>${loopt || r.om ? '' : `<b>${rechter}, lees voor:</b> `}${zeg}</p></div></div>
<div class="body"><div class="in"><section><h2>De bewijzen</h2>${rechtStukken(r, r.fase > rechtFasen(r).findIndex(f => f[0] === 'bewijs') ? 4 : 3)}</section></div></div>
${dock(wacht ? go('praat', 'Start de klok') : go('verder', volgende ? `Volgende: ${volgende[2][0].toLowerCase() + volgende[2].slice(1)}` : 'Naar het vonnis'),
        (wacht || r.gebruikt || r.om || (sec && !loopt) ? '' : link('bezwaar', 'Bezwaar!')) + (r.timer ? link(loopt ? 'pause' : 'praat', loopt ? 'Pauze' : 'Klok verder') : '') + (loopt ? link('stop', 'Stoppen') : LEAVE))}`;
    },
    bezwaar() {
      const [ok, tekst] = RECHT_BEZWAAR[S.round.bezwaar];
      return `<div class="stage mid" style="flex:1"><div class="in"><p>Het hof heeft beslist</p><h1 tabindex="-1">${ok ? 'Toegewezen!' : 'Afgewezen!'}</h1><p class="recht-uit">${tekst}</p></div></div>${dock(go('hervat', 'De zitting gaat verder'))}`;
    },
    stem() {
      const r = S.round, st = rechtStemmers(r), u = rechtUitslag(r), rechter = esc(nm(rechtBij(r, 'rechter'))), alleen = st.length === 1;
      return `<div class="stage"><div class="in"><h1 class="erger-kop" tabindex="-1">Schuldig of vrij?</h1><p>${alleen ? `${rechter}, u beslist alleen. Neem uw tijd en geniet ervan.` : `De jury overlegt kort, waar iedereen bij is. ${rechter} telt dan af van drie. Bij nul steekt de jury, samen met de rechter, een duim uit.`}</p></div></div>
<div class="body"><div class="in">${alleen ? `<section><h2>Het vonnis</h2><div class="opts">${press('beslis', 1, r.beslist === true, 'Schuldig')}${press('beslis', 0, r.beslist === false, 'Vrij')}</div></section>`
        : `<section><h2>Wie heeft de duim omlaag?</h2><p>Tik iedereen aan die “schuldig” stemt.</p>${pickList(st.map(byId), r.tegen)}<p class="note" aria-live="polite">${rechtTal(u.tegen)} voor schuldig, ${rechtTal(u.voor)} voor vrij.</p></section>
${u.gelijk ? `<section><h2>Gelijke stand</h2><p>${rechter} heeft het laatste woord.</p><div class="opts">${press('beslis', 1, r.beslist === true, 'Schuldig')}${press('beslis', 0, r.beslist === false, 'Vrij')}</div></section>` : ''}`}</div></div>
${dock(go('vonnis', alleen || u.gelijk ? r.beslist === null ? 'Kies eerst' : 'Spreek het vonnis uit' : 'Spreek het vonnis uit', (alleen || u.gelijk) && r.beslist === null), link('terugzit', 'Terug') + LEAVE)}`;
    },
    vonnis() {
      const r = S.round, l = r.vonnis ? RECHT_STRAF : RECHT_SCHADE, x = esc(nm(rechtBij(r, 'beklaagde'))), a = esc(nm(rechtBij(r, 'aanklager')));
      return `<div class="stage"><div class="in"><p>In naam van het hof is ${x}</p><h1 tabindex="-1">${r.vonnis ? 'Schuldig!' : 'Vrij!'}</h1><p>${r.vonnis ? `${esc(nm(rechtBij(r, 'rechter')))}, kies een straf en lees ze voor aan ${x}. Ze gaat meteen in.` : `Valse beschuldigingen hebben hun prijs. ${esc(nm(rechtBij(r, 'rechter')))}, kies een schadevergoeding en lees ze voor aan ${a}.`}</p></div></div>
<div class="body"><div class="in"><ul class="recht-keuze">${r.drie.map((n, i) => `<li><button data-a="straf" data-v="${i}" aria-pressed="${r.straf === i}">${rechtVul(r, l[n])}</button></li>`).join('')}</ul></div></div>
${dock(go('waarheid', r.straf === null ? 'Kies er een' : 'Uitgevoerd. En nu de waarheid', r.straf === null), link('andere', 'Drie andere') + link('waarheid', 'Overslaan'))}`;
    },
    waarheid() {
      const r = S.round, z = rechtZaak(r), x = nm(rechtBij(r, 'beklaagde')), juist = r.vonnis === r.schuld, last = r.nr + 1 === r.total;
      const uitleg = id => {
        const rol = r.rol[id], k = r.kaart[id];
        const wat = rol === 'getuige' ? k.liegt ? 'Omgekocht, en loog dus' : 'Sprak de waarheid' : r.beloofd?.id === id ? `Omgekocht voor “${r.beloofd.schuldig ? 'schuldig' : 'vrij'}”` : rol === 'jury' || rol === 'rechter' ? `Stemde ${r.tegen.includes(id) ? 'schuldig' : 'vrij'}` : cap(RECHT_ROL[rol]);
        return wat + (k.trek ? `. ${k.trek}` : '');
      };
      return `<div class="stage"><div class="in"><p>${juist ? 'Het hof had gelijk' : 'Een gerechtelijke dwaling'}</p><h1 class="erger-kop" tabindex="-1">${esc(x)} was ${r.schuld ? 'schuldig' : 'onschuldig'}</h1><p>${esc(x)}, lees voor wat er echt gebeurd is:</p><p class="recht-uit" style="font-size:min(26px,6.6vw)">“${rechtVul(r, z[r.schuld ? 6 : 7])}”</p></div></div>
<div class="body"><div class="in"><section><h2>Wie was wat?</h2><ol class="rows">${r.orde.map(id => `<li>${fig(byId(id), !!r.kaart[id].liegt || r.beloofd?.id === id || (r.schuld && r.rol[id] === 'beklaagde'))}<b>${esc(nm(id))}<small>${uitleg(id)}</small></b><span class="num">${r.winst[id] ? '+1' : '0'}</span></li>`).join('')}</ol></section></div></div>
${dock(go('volgende', last ? 'Naar de einduitslag' : 'Volgende zaak'), last ? '' : LEAVE)}`;
    },
    final() {
      const r = S.round, top = Math.max(...Object.values(r.totaal)), win = S.players.filter(p => r.totaal[p.id] === top), fout = r.archief.filter(z => z.vonnis !== z.schuld).length;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${win.length > 3 ? 'Te veel winnaars, te weinig cellen' : `${esc(list(win.map(nameOf)))} ${win.length > 1 ? 'staan' : 'staat'} boven de wet`}</h1>${feest(`<div class="duo ${win.length > 2 ? 'small' : ''}">${win.slice(0, 8).map(p => fig(p)).join('')}</div>`)}</div></div>
<div class="body"><div class="in"><section><h2>Het strafregister</h2><ul class="rows">${r.archief.map(z => `<li>${fig({ id: z.id }, z.schuld)}<b>${z.naam}<small>${esc(z.wie)}: ${z.vonnis ? 'veroordeeld' : 'vrijgesproken'}, en was ${z.schuld ? 'schuldig' : 'onschuldig'}</small></b><span></span></li>`).join('')}</ul><p class="note">${fout ? `${fout === 1 ? 'Eén gerechtelijke dwaling' : `${fout} gerechtelijke dwalingen`} vanavond.` : 'Geen enkele vergissing. Verdacht.'}</p></section>
<section><h2>Scorebord</h2>${ranking(r.totaal)}</section></div></div>${dock(go('start', 'Nog een zitting'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    deel() { S.round.turn = 0; rechtGa('geef'); },
    kaart() { S.screen = 'kaart'; },
    klaar() { const r = S.round; if (r.turn + 1 < r.orde.length) { r.turn++; S.screen = 'geef'; } else { r.fase = 0; rechtGa('zitting'); } },
    praat() { const r = S.round; r.timer ??= { left: rechtKlok(r), end: null }; runClock(); lock(500); },
    pause() { stopClock(); lock(300); },
    bezwaar() { const r = S.round; stopClock(); r.gebruikt = true; r.bezwaar = RECHT_BEZWAAR.indexOf(fresh(RECHT_BEZWAAR, b => b[1])); geluid('hamer'); S.screen = 'bezwaar'; },
    hervat() { S.screen = 'zitting'; if (S.round.timer) runClock(); },
    verder() {
      const r = S.round;
      stopClock(); r.timer = null; r.om = false; r.gebruikt = false;
      if (r.fase + 1 < rechtFasen(r).length) { r.fase++; rechtGa('zitting'); if (rechtFase(r)[0] === 'bewijs') geluid('onheil'); } else rechtGa('stem');
    },
    terugzit() { S.round.om = false; rechtGa('zitting'); },
    pick(v) { const r = S.round, id = +v; r.tegen = r.tegen.includes(id) ? r.tegen.filter(x => x !== id) : [...r.tegen, id]; r.beslist = null; },
    beslis(v) { S.round.beslist = v === '1'; },
    vonnis() {
      const r = S.round, st = rechtStemmers(r), u = rechtUitslag(r);
      if ((st.length === 1 || u.gelijk) && r.beslist === null) return;
      if (st.length === 1) r.tegen = r.beslist ? [...st] : [];
      r.vonnis = st.length === 1 ? r.beslist : u.schuldig;
      rechtStraffen(r); geluid('hamer'); geluid(r.vonnis ? 'fout' : 'goed', .6); rechtGa('vonnis');
    },
    straf(v) { S.round.straf = +v; },
    andere() { rechtStraffen(S.round); },
    waarheid() {
      const r = S.round, x = rechtBij(r, 'beklaagde');
      r.winst = rechtPunten(r);
      for (const [id, n] of Object.entries(r.winst)) { r.totaal[id] = (r.totaal[id] || 0) + n; if (n) addScore(+id, n); }
      r.archief.push({ naam: rechtZaak(r)[0], id: x, wie: nm(x), schuld: r.schuld, vonnis: r.vonnis });
      rechtGa('waarheid');
    },
    volgende() { const r = S.round; r.step++; if (r.nr + 1 < r.total) { r.nr++; rechtNieuw(r); } else S.screen = 'final'; }
  }
});
