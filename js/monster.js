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
  ['drie ogen', 'één gigantisch bloeddoorlopen oog', 'tanden als een zaag', 'een pornosnor', 'kapotte horens', 'een mislukte facelift', 'een slurf', 'een kroon die te klein is', 'een sigaar', 'een veel te lange tong', 'een blauw oog', 'opgespoten lippen', 'een neus als een kraan', 'een verband', 'een pruik die niet blijft zitten', 'wenkbrauwen die ruzie maken', 'een snavel', 'een zonnebril van de avond ervoor', 'wallen tot op de kin', 'twee monden', 'een pijl door het hoofd', 'een gouden tand', 'een kauwgombel', 'drie onderkinnen', 'een oog aan een draadje', 'een kapsel uit een andere eeuw', 'een monocle', 'een gestikte mond', 'hoorntjes en een aureool', 'een traan van bloed'],
  ['zes armen', 'een bierbuik', 'vleugels die te klein zijn', 'een smoking', 'tentakels', 'een tatoeage van een ex', 'krabscharen', 'een openstaand hawaïhemd', 'heel veel borsthaar', 'een extra gezicht op de buik', 'een sixpack, van bier', 'één arm als hamer', 'een bh', 'stekels', 'een mes in de rug', 'een glas in elke hand', 'een navelpiercing', 'een derde tepel', 'een gouden ketting', 'ribben die eruit steken', 'een infuus', 'een rits van boven tot onder', 'een pistool in een holster', 'een open wond met een pleister erop', 'een sjerp van een schoonheidswedstrijd', 'een aapje op de rug', 'een kogelvrij vest', 'een hart buiten de borst', 'oksels als een oerwoud', 'handen vol ringen'],
  ['acht pootjes', 'netkousen', 'hoge hakken', 'kippenpoten', 'een staart', 'een string', 'één been en een wiel', 'zwemvliezen', 'sokken in sandalen', 'veel te lange tenen', 'een slakkenspoor', 'olifantenpoten', 'een broek op de enkels', 'behaarde knieën', 'een enkelband', 'jarretels', 'een houten been', 'een gipsbeen', 'een vissenstaart', 'knieën die achteruit buigen', 'een blok beton aan de voet', 'een luier', 'rolschaatsen', 'een zeemeerminnenstaart vol gaten', 'twee linkervoeten', 'een kous met een bankbiljet', 'een wortelstelsel', 'klauwen met nagellak', 'een poot van een biljarttafel', 'een kanonskogel aan een ketting']
];
// Een naam bestaat uit drie delen, voor elk stuk van het monster één.
const MONSTER_NAAM = [
  ['Baron', 'Tante', 'Nonkel', 'Kapitein', 'Madame', 'Dokter', 'Escort', 'Graaf', 'Meester', 'Gravin', 'Opa', 'Oma', 'Koning', 'Ridder', 'Zuster', 'Professor', 'Generaal', 'Dictator', 'Keizerin', 'Neef', 'Buurvrouw', 'Pastoor', 'Inspecteur', 'Barones', 'Bisschop', 'Weduwe', 'Commissaris', 'Diva', 'Beul', 'Peter', 'Stiefmoeder', 'Notaris'],
  ['Slijm', 'Wiebel', 'Kwijl', 'Flap', 'Snot', 'Bibber', 'Pluis', 'Stink', 'Knor', 'Glibber', 'Drab', 'Snurk', 'Kwebbel', 'Schurft', 'Plak', 'Garnaal', 'Frituur', 'Zweet', 'Rammel', 'Puree', 'Hobbel', 'Smurrie', 'Jeuk', 'Boer', 'Zaag', 'Klots', 'Brokkel', 'Griezel', 'Schimmel', 'Knars', 'Etter', 'Rochel', 'Braak', 'Gal', 'Pus', 'Darm', 'Kwab', 'Strot'],
  ['teen', 'poot', 'knie', 'bil', 'hiel', 'been', 'staart', 'kuit', 'voet', 'dij', 'buik', 'nagel', 'stapper', 'hoef', 'sok', 'enkel', 'schoen', 'slof', 'vin', 'klauw', 'tepel', 'pens', 'vlerk', 'rib', 'snoet']
];
const MONSTER_BOEF = ['de chirurg met de trillende handen', 'de kannibaal van de vijfde verdieping', 'de bejaarde bankrover', 'de valse priester', 'de weduwe met vier dode echtgenoten', 'de maffiabaas met heimwee', 'de sekteleider zonder volgelingen', 'de gifmengster van het rusthuis', 'de huurmoordenaar op pensioen', 'de verslaafde tandarts', 'de dictator in ballingschap', 'de grafrover met rugpijn', 'de oplichter met drie paspoorten', 'de corrupte burgemeester', 'de stalker van de bakkerin', 'de gevallen balletdanser', 'de piraat met zeeziekte', 'de slager die niets weggooit', 'de hacker in badjas', 'de escort met een dubbelleven', 'de beul op zijn vrije dag', 'de smokkelaar met de ruime broek', 'de vampier met slechte tanden', 'de paparazzo met een blauw oog'];
// Het strafblad: van elke lijst één regel. {X} wordt een medespeler.
const MONSTER_STRAF = {
  'Gezocht voor': ['Het opeten van bewijsmateriaal', 'Huwelijksfraude, zeven keer, met dezelfde ring', 'Een gijzeling die eindigde in een etentje', 'De verkoop van een brug die niet van hem of haar was', 'Grafschennis met voorbedachten rade', 'Het verwisselen van twee lijken, uit luiheid', 'Smokkel van levende paling in de onderbroek', 'Moord, maar het was warm die dag', 'Afpersing van een kleuterschool', 'Belediging van een rechter, met gebaren', 'Diefstal van een lijkwagen, nog in gebruik', 'Het runnen van een illegaal casino in een kerk', 'Kannibalisme, in eerste aanleg vrijgesproken', 'Brandstichting uit liefde', 'Openbare zedenschennis op een rotonde', 'Vervalsing van tweehonderd doktersbriefjes', 'Ontvoering van een schoonmoeder, die niet terug wilde', 'Inbraak bij de politie, twee keer', 'Het vergiftigen van een taartenwedstrijd', 'Spionage voor een land dat niet bestaat'],
  'Laatst gezien': ['In het bed van {X}', 'Achter het behang bij {X}', 'Op een parking, huilend, met een kip', 'In een kofferbak, uit vrije wil', 'Op de begrafenis van een onbekende, lachend', 'In een sauna, met jas aan', 'Bij {X} thuis, aan het ontbijt', 'In een biechtstoel, aan de verkeerde kant', 'Op een datingapp, met de foto van {X}', 'In de rij voor een nachtwinkel, zonder broek', 'Onder het bureau van een minister', 'In een vuilniswagen, richting zee', 'In een swingersclub, in de rij voor het buffet', 'Op het balkon van {X}, kijkend'],
  'Valt op': ['Mensen met een alibi', 'Alles wat {X} al gehad heeft', 'Notarissen, vooral bange', 'Een goed gevulde portefeuille', 'Wie niet te luid gilt', 'Lege blikken en volle koelkasten', 'Weduwen, weduwnaars en wie dat binnenkort wordt', '{X}, en dat is geen compliment', 'Uniformen, ook bij de brandweer', 'Stilte tijdens het eten', 'Iedereen, zolang het donker is', 'Mensen die geen vragen stellen'],
  'Zwakke plek': ['Barst in tranen bij panfluitmuziek', 'Kan niet liegen tegen katten', 'Allergisch voor daglicht en facturen', 'Bekent alles voor een bord frieten', 'Een moeder die elke dag belt', 'Valt flauw van bloed, vooral het eigen', 'Verliefd op de inspecteur', 'Laat overal een visitekaartje achter', 'Snurkt tijdens inbraken', 'Een zwak voor {X}', 'Kan geen trappen af, alleen op', 'Verliest altijd een schoen'],
  'Beloning': ['Twee euro en een open rekening bij {X}', 'Honderdduizend euro, dood of levend. Liefst stil', 'Een weekend weg met {X}, of twee als je weigert', 'Een droge handdruk van de commissaris', 'Je mag houden wat je in de zakken vindt', 'Niets. We zijn blij dat het weg is', 'Een halve varkenskop en eeuwige roem', 'Tien jaar strafvermindering voor de vinder', 'Een levenslange voorraad condooms, licht beschadigd', 'De erfenis, als er iets van overblijft']
};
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
// Wie er getekend wordt: niets bijzonders, iemand van de groep of een gezochte crimineel. Elk monster een ander.
const monsterModellen = m => {
  const wij = opt().wie === 'wij' ? shuffle(S.players) : [];
  return Array.from({ length: m }, (_, i) => ({ name: wij[i] ? nameOf(wij[i]) : '', wij: !!wij[i], boef: opt().wie === 'boef' ? fresh(MONSTER_BOEF) : '', parts: [null, null, null] }));
};
const monsterWie = r => { const m = r.monsters[r.plan[r.turn][0]]; return m.wij ? m.name : m.boef; };
const monsterBlad = m => {
  const ander = shuffle(S.players.map(nameOf).filter(n => n !== m.name))[0];
  return [...(m.boef ? [['Beroep', cap(m.boef)]] : []), ...Object.entries(MONSTER_STRAF).map(([k, l]) => [k, fresh(l).replace('{X}', ander)])];
};
const monsterSpeler = r => S.players[(r.start + r.turn) % S.players.length];
const monsterNaam = r => {
  const used = r.monsters.map(m => m.name);
  let s; do s = MONSTER_NAAM[0][rnd(MONSTER_NAAM[0].length)] + ' ' + MONSTER_NAAM[1][rnd(MONSTER_NAAM[1].length)] + MONSTER_NAAM[2][rnd(MONSTER_NAAM[2].length)]; while (used.includes(s));
  return s;
};

// ---------- Tekeningen als svg ----------
// Korte aanzetlijntjes aan de randen; ze lopen door over de vouw, dus de delen sluiten altijd aan.
const monsterNaden = deel => `<path class="naad" d="${[deel < 2 && [MONSTER_NAAD[deel], MONSTER_H - 46, MONSTER_H + 20], deel > 0 && [MONSTER_NAAD[deel - 1], -20, 46]].filter(Boolean).flatMap(([xs, a, b]) => xs.map(x => `M${x} ${a}V${b}`)).join('')}" stroke="${K}" stroke-width="14" fill="none"/>`;
const monsterStuk = (deel, lines) => `<g class="lijnen">${lines.map(tekenLijn).join('')}</g>${monsterNaden(deel)}`;
// open: hoeveel delen al te zien zijn; het laatste daarvan verliest net zijn kaft. Bij 4 beweegt er niets meer.
const monsterHeel = (m, open = 3) => `<svg class="monster-heel" viewBox="0 0 1000 ${3 * MONSTER_H}" role="img" aria-label="${open < 3 ? 'Een monster dat nog deels bedekt is' : esc(m.name)}"><path d="M0 0H1000V${3 * MONSTER_H}H0z" fill="#fff"/>
${m.parts.map((p, i) => i < open ? `<svg y="${i * MONSTER_H}" width="1000" height="${MONSTER_H}" viewBox="0 0 1000 ${MONSTER_H}">${monsterStuk(i, p.lines)}</svg>` : '').join('')}
<path d="M0 ${MONSTER_H}H1000M0 ${2 * MONSTER_H}H1000" stroke="#d9d4cf" stroke-width="4" stroke-dasharray="22 22"/>
${[0, 1, 2].filter(i => i >= open - 1).map(i => `<g class="${i < open ? 'los' : 'dicht'}"><path d="${['M-14-12 1012-20 1008 712-8 724z', 'M-8 724 1008 712 1014 1444-14 1434z', 'M-14 1434 1014 1444 1006 2176-12 2184z'][i]}" fill="${i === 1 ? '#3a322c' : K}"/><text x="500" y="${i * MONSTER_H + 420}" text-anchor="middle">${MONSTER_DEEL[i].kort}</text></g>`).join('')}</svg>`;

GAMES.push({
  id: 'monster', group: 'maken', name: 'Het gedrocht', min: 2, time: '10 tot 20 minuten',
  pitch: 'Teken elk een stuk van hetzelfde lijf, zonder te weten wat er al staat. Het kan ook iemand van jullie zijn.',
  steps: [
    ['Teken jouw deel', 'Een monster bestaat uit een hoofd, een lijf en benen. De app zegt welk deel jij tekent. Je mag zoveel lijnen trekken als je wilt, met je vinger, in elke kleur.'],
    ['Sluit aan op de streepjes', 'De app zet zelf twee streepjes waar de hals en de heupen komen. Teken daar naartoe, dan past alles straks aan elkaar.'],
    ['Geef de gsm door', 'Tik op “Klaar, vouw dicht” en jouw deel verdwijnt. Niemand weet wat de anderen tekenden. Meestal zijn er meerdere monsters tegelijk onderweg.'],
    ['Vouw het monster open', 'Leg de gsm in het midden. Hoofd, lijf en benen komen een voor een tevoorschijn. Daarna leest iemand het strafblad voor.']
  ],
  points: 'Je hoeft niet te kunnen tekenen. Hoe slechter, hoe beter het monster.',
  defaults: { size: null, wie: 'monster' },
  options() {
    const n = S.players.length, ks = monsterKeuzes(n), m = monsterAantal(n), lo = Math.floor(3 * m / n), hi = Math.ceil(3 * m / n), keep = S.keep.monster || [];
    return choice('Wie tekenen jullie?', 'wie', [['monster', 'Een gedrocht'], ['wij', 'Iemand van ons'], ['boef', 'Een gezochte crimineel']], { monster: 'Alles mag. Hoe erger, hoe beter.', wij: 'De app kiest wie eraan moet geloven. Wees eerlijk, of net niet.', boef: 'Iedereen weet welke misdadiger het is, maar niet wat de anderen tekenen.' }[opt().wie])
      + choice('Hoeveel monsters?', 'size', ks.map((k, i) => [i, String(k)]), `Met ${n} spelers tekent iedereen ${lo === hi ? lo : `${lo} of ${hi}`} keer.`, ks.indexOf(m))
      + (keep.length ? `<section><h2>Jullie galerij</h2><p>${keep.length === 1 ? 'Er hangt één monster' : `Er hangen ${keep.length} monsters`} van eerdere rondes.</p><div class="opts monster-knop"><button class="opt" data-a="museum">Bekijk de galerij</button></div>${link('burn', 'Galerij leegmaken')}</section>` : '');
  },
  hide: { sketch: 'turn' },
  start() {
    const n = S.players.length, m = monsterAantal(n);
    S.round = { turn: 0, step: 0, start: rnd(n), plan: monsterVerdeling(n, m), monsters: monsterModellen(m), lines: [], c: 0, w: 0, idea: '', open: 0, best: null };
    S.screen = 'turn';
  },
  views: {
    turn() {
      const r = S.round, [, deel] = r.plan[r.turn], busy = r.lines.length;
      return passTo(monsterSpeler(r), 'Geef de gsm aan', 'sketch', busy ? 'Teken verder' : 'Begin te tekenen', `<p>${busy ? 'Je tekening is bewaard.' : monsterWie(r) ? `Jij tekent ${MONSTER_DEEL[deel].het} van <b>${esc(monsterWie(r))}</b>.` : `Jij tekent ${MONSTER_DEEL[deel].een}.`} De anderen kijken niet mee.</p><p class="monster-teller">Tekening ${r.turn + 1} van ${r.plan.length}</p>`);
    },
    sketch() {
      const r = S.round, [, deel] = r.plan[r.turn], d = MONSTER_DEEL[deel], n = r.lines.length;
      return `<div class="stage teken-vel"><div class="in"><h1 tabindex="-1">Teken ${d.het}</h1><p class="teken-tip">${r.idea ? `Idee: ${r.idea}.` : (monsterWie(r) ? `Van ${esc(monsterWie(r))}. ` : '') + d.tip}</p>
${tekenBlad(r.lines, MONSTER_H, `Tekenblad voor ${d.het}`, monsterNaden(deel))}
${tekenGerei(r)}</div></div>
${dock(go('fold', n ? 'Klaar, vouw dicht' : 'Teken eerst iets', !n), n ? link('undo', 'Laatste lijn weg') + link('clean', 'Alles weg') : link('idea', r.idea ? 'Ander idee' : 'Geef me een idee'))}`;
    },
    show() {
      const r = S.round, m = r.monsters[r.step], many = r.monsters.length > 1, last = r.step + 1 === r.monsters.length, full = r.open > 2;
      return `<div class="stage monster-toon">${r.open === 3 ? snips('val') : ''}<div class="in"><h1 class="${r.open === 3 ? 'naam' : ''}" style="--n:${full ? longest(m.name) : 12}" tabindex="-1">${full ? esc(m.name) : many ? `Monster ${r.step + 1} van ${r.monsters.length}` : 'Jullie monster'}</h1>
<div class="monster-vouw">${monsterHeel(m, r.open)}<ul>${m.parts.map((p, i) => `<li class="${i === r.open - 1 ? 'nieuw' : ''}">${i < r.open ? `${fig({ id: p.id })}<b>${esc(p.by)}</b><small>${MONSTER_DEEL[i].kort}</small>` : '<span class="big" aria-hidden="true">?</span>'}</li>`).join('')}</ul></div></div></div>
${full ? dock(go('dossier', 'Lees het strafblad'), m.wij ? '' : link('rename', 'Andere naam'))
        : dock(go('unfold', r.open ? `Toon ${MONSTER_DEEL[r.open].het}` : 'Toon het hoofd'), LEAVE)}`;
    },
    blad() {
      const r = S.round, m = r.monsters[r.step], many = r.monsters.length > 1, last = r.step + 1 === r.monsters.length;
      return `<div class="stage" style="flex:1"><div class="in"><p>${esc(m.parts[0].by)} tekende het hoofd en leest voor</p><h1 style="--n:${longest(m.name)}" tabindex="-1">${esc(m.name)}</h1>
<dl class="strafblad">${m.blad.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></div>
${dock(go(many ? 'onward' : 'start', !many ? 'Nog een keer' : last ? 'Naar de galerij' : 'De volgende'), link('terug', 'Toon de tekening') + (many ? '' : link('home', 'Spelers en instellingen')))}`;
    },
    gallery() {
      const r = S.round;
      return `<div class="stage monster-zaal"><div class="in"><h1 tabindex="-1">Jullie galerij</h1><p>${r.best === null ? 'Welk monster is het mooiste? Tik het samen aan.' : `${esc(r.monsters[r.best].name)} wint de schoonheidsprijs.`}</p>
<ul>${r.monsters.map((m, i) => `<li><button data-a="mark" data-v="${i}" aria-pressed="${r.best === i}">${monsterHeel(m, 4)}<span class="big" style="--n:${longest(m.name)}">${esc(m.name)}</span><small>${esc(list([...new Set(m.parts.map(p => p.by))]))}</small>${r.best === i ? '<span class="tag">Het mooiste</span>' : ''}</button></li>`).join('')}</ul></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    ...TEKEN_ACTIES,
    sketch() { S.screen = 'sketch'; },
    idea() { const r = S.round; r.idea = fresh(MONSTER_IDEE[r.plan[r.turn][1]]); },
    fold() {
      tekenStop();
      const r = S.round, p = monsterSpeler(r), [i, deel] = r.plan[r.turn];
      if (!r.lines.length) return;
      r.monsters[i].parts[deel] = { id: p.id, by: nameOf(p), lines: r.lines };
      r.lines = []; r.idea = ''; r.c = 0; r.w = 0;
      if (++r.turn < r.plan.length) { S.screen = 'turn'; return; }
      r.monsters.forEach(m => { m.name ||= monsterNaam(r); m.blad = monsterBlad(m); });
      r.turn = 0; S.screen = 'show';
      monsterBewaar(r.monsters);
    },
    unfold() { const r = S.round; r.open++; lock(500); [330, 440, 660].slice(0, r.open).forEach((f, i) => setTimeout(beep, i * 110, f, 150)); },
    rename() { const r = S.round, m = r.monsters[r.step], old = m.name; r.open = 4; m.name = monsterNaam(r); const k = S.keep.monster?.find(o => o.name === old); if (k) k.name = m.name; },
    dossier() { const r = S.round, m = r.monsters[r.step]; m.blad ||= monsterBlad(m); S.screen = 'blad'; },
    terug() { S.round.open = 4; S.screen = 'show'; },
    onward() { const r = S.round; S.screen = 'show'; if (r.step + 1 < r.monsters.length) { r.step++; r.open = 0; } else S.screen = 'gallery'; },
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
