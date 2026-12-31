// Durf te bieden: twee teams bieden tegen elkaar op, tot iemand het moet bewijzen.
ART.durf = '<g transform="rotate(-24 96 84)">' + shape('M88 92 108 92 112 206 86 206z', K) + shape('M94 96 102 96 105 200 92 200z', '#8a4b1f') + shape('M36 42 160 38 164 98 40 102z', K) + shape('M44 50 152 46 156 90 48 94z', '#c96f2e') + shape('M44 50 66 49 70 93 48 94zM130 47 152 46 156 90 134 91z', '#ffd21f') + shape('M48 80 155 76 156 90 48 94z', '#15110e', 'opacity=".2"') + '</g>'
  + shape('M4 160 92 152 100 196 0 200z', K) + shape('M12 167 86 160 91 188 9 192z', '#fff') + shape('M26 126 32 148 22 150zM50 118 52 144 42 145zM76 126 66 148 58 144z', K) + shape('M150 18 162 40 186 36 170 56 182 78 158 68 140 84 144 60 124 48 148 42z', '#fff');

// [opdracht, waar het bieden ongeveer begint]
const DURF = {
  noem: [30, [
    ['Kaassoorten', 5], ['Landen in Europa', 8], ['Redenen om iemand te dumpen', 7], ['Dingen in een keuken', 9], ['Automerken', 8], ['Soorten fruit', 9], ['Groenten', 8], ['Belgische steden', 9], ['Merken van chips of snoep', 6], ['Seriemoordenaars, dictators en schurken', 5], ['Beroepen met een uniform', 6], ['Dingen die je op een strand vindt', 7],
    ['Voetbalploegen', 8], ['Pizza’s of dingen op een pizza', 9], ['Smoesjes om geen seks te hebben', 6], ['Instrumenten', 8], ['Talen', 9], ['Moordwapens', 8], ['Synoniemen voor dronken', 7], ['Dingen in een badkamer', 8], ['Vogels', 7], ['Hoofdsteden', 8], ['Merken van kleren of schoenen', 7], ['Lichaamsdelen', 11],
    ['Dingen die je in een koffer stopt', 9], ['Sporten met een bal', 7], ['Zeedieren', 7], ['Soorten drank zonder alcohol', 7], ['Cocktails', 5], ['Bieren', 8], ['Smaken van ijs', 8], ['Televisieprogramma’s', 7], ['Zangers en zangeressen', 9], ['Bands en groepen', 7], ['Dingen in een handtas', 7], ['Scheldwoorden', 10],
    ['Beroemde koppels die uit elkaar zijn', 4], ['Smoesjes om te laat te komen', 5], ['Plekken waar je geen seks mag hebben', 8], ['Spullen uit een gereedschapskist', 6], ['Gezelschapsspellen', 6], ['Superhelden', 6], ['Misdaden', 9], ['Dingen die je niet zegt op een eerste date', 6], ['Sterke dranken', 7], ['Soorten pasta', 5], ['Soorten brood en gebak', 7], ['Winkelketens', 8],
    ['Manieren om dood te gaan', 10], ['Politici', 8], ['Woorden voor het mannelijk lid', 8], ['Woorden voor borsten', 6], ['Dingen die stinken', 6], ['Dingen die lawaai maken', 8], ['Kledingstukken', 9], ['Rivieren en zeeën', 6], ['Apps op een gsm', 8], ['Bekende duo’s', 5], ['Dingen in een ziekenhuis', 6], ['Dingen die je kunt breken', 7],
    ['Gerechten uit een ander land', 7], ['Dingen die je met Kerstmis ziet', 7], ['Dingen die je verbergt voor je partner', 6], ['Hondenrassen', 6], ['Dansen', 5], ['Insecten', 6], ['Drugs en verslavende middelen', 6], ['Koosnaampjes', 6], ['Soorten vervoer', 8], ['Bekende Belgen', 9], ['Dingen in een vliegtuig', 7], ['Soorten soep', 5],
    ['Beroemde moorden en misdaden', 4], ['Horrorfilms', 6], ['Dingen die je hoort in een slechte relatie', 6], ['Redenen om de politie te bellen', 8], ['Manieren om een lijk te laten verdwijnen', 6], ['Beroemdheden die jong gestorven zijn', 6], ['Dingen die je dronken koopt', 6], ['Slechte openingszinnen', 5], ['Ziektes en kwalen', 10], ['Dingen op een datingprofiel', 7], ['Redenen om vreemd te gaan', 5], ['Liedjes over liefde', 7], ['Liedjes over seks of drank', 5], ['Dingen die je steelt uit een hotel', 6], ['Dingen die illegaal zijn', 9], ['Dingen die meer dan duizend euro kosten', 9], ['Dingen die je ex over jou zou zeggen', 6], ['Bekende dictators en tirannen', 5], ['Woorden voor geld', 6], ['Woorden voor kotsen', 5], ['Dingen die je nooit zegt tijdens seks', 6], ['Fobieën', 5], ['Religies en sekten', 6], ['Series op een streamingdienst', 9], ['Beroepen waarbij je bloed ziet', 6], ['Dingen op een begrafenis', 8], ['Gifstoffen en gevaarlijke stoffen', 5], ['Dingen die je moeder zou schokken', 7], ['Smoesjes om eerder te vertrekken', 6], ['Bekende Nederlanders', 7], ['Vloeken in andere talen', 5], ['Dingen waar koppels ruzie over maken', 9]
  ]],
  doe: [30, [
    ['Stapel munten op elkaar met één hand', 10], ['Verfrommel papier en gooi het in een kom, van op drie grote passen', 3], ['Kniebuigingen, door één speler', 20], ['Bouw een toren van schoenen', 4], ['Vang een sok die een teamgenoot van ver gooit', 8], ['Trek kledingstukken over elkaar aan', 4], ['Kaartenhuis: zoveel kaarten blijven rechtop', 4], ['Zeg “de kat krabt de krullen van de trap”, zonder fout', 4],
    ['Handjeklap: geef high fives aan verschillende handen', 12], ['Klap een kussen in de lucht zonder dat het valt', 15], ['Leg lepels of vorken in één lange rij', 8], ['Beeld een misdaad uit die je team raadt', 3], ['Beeld een beroep uit dat je team raadt', 4], ['Neurie een liedje dat je team herkent', 3], ['Balanceer voorwerpen tegelijk op één speler', 5], ['Draai een glas om en stapel er voorwerpen op', 4],
    ['Zoek rode voorwerpen en leg ze op tafel', 6], ['Tel achteruit van 100 in stappen van 7: zoveel juiste getallen', 6], ['Maak een bh, riem of veter los en weer vast, met één hand', 2], ['Raap voorwerpen op met je voeten', 5], ['Pompen, door één speler', 12], ['Kreun een liedje dat je team herkent', 2], ['Spring op één been rond je eigen as: hele rondjes', 5], ['Gooi een dopje of munt in een glas, van op twee passen', 3],
    ['Raad kledingstukken van een ander met je ogen dicht, door te voelen', 3], ['Til samen één speler op: zoveel tellen in de lucht', 10], ['Noem met een volle mond vijf woorden die je team verstaat', 4], ['Stapel onderleggers, viltjes of kaarten op een voorhoofd', 6], ['Drink water uit een glas op tafel zonder handen, zoveel slokken', 5], ['Zeg “liesje leerde lotje lopen”, zonder fout', 6], ['Beeld een scène uit een film voor volwassenen uit die je team raadt', 2], ['Gooi sokken in een schoen, van op twee grote passen', 3], ['Buikspieroefeningen, door één speler', 20], ['Beeld een doodsoorzaak uit die je team raadt', 4]
  ]],
  duur: [0, [
    ['Sta op één been met je ogen dicht', 15], ['Lach niet terwijl het andere team alles probeert', 15], ['Houd één toon aan, met één adem', 10], ['Balanceer een lepel op je neus', 5], ['Zit tegen de muur zonder stoel', 30], ['Kijk iemand van het andere team in de ogen zonder te knipperen', 15], ['Houd met twee een blad papier tussen jullie voorhoofden', 20], ['Praat verleidelijk over een stofzuiger, zonder pauze', 15],
    ['Plank: één speler houdt het vol', 25], ['Houd een glas water met gestrekte arm', 30], ['Loop rond met een boek op je hoofd', 20], ['Houd een ijsblokje of iets kouds in je hand', 20], ['Praat zonder de letter R', 10], ['Sta met het hele team op één blad papier of handdoek', 10], ['Houd een kussen tussen jullie ruggen en ga samen zitten en rechtstaan', 15], ['Zing zonder te stoppen, telkens een ander lied', 20],
    ['Kijk iemand uit je eigen team verliefd aan zonder te lachen', 20], ['Houd je adem in', 25], ['Sta op je tenen', 40], ['Beledig een meubelstuk, zonder pauze en zonder herhaling', 15], ['Draag een teamgenoot op je rug', 20], ['Praat als een nieuwslezer over je eigen begrafenis, zonder pauze', 20], ['Houd een ernstig gezicht terwijl een tegenstander je complimenten geeft', 15], ['Zit met het hele team op één stoel', 10]
  ]]
};
const durfKies = () => {
  const soorten = { alles: ['noem', 'noem', 'doe', 'duur'], noem: ['noem'], actie: ['doe', 'doe', 'duur'] }[opt().soort], k = soorten[rnd(soorten.length)], [tekst, bod] = fresh(DURF[k][1], x => x[0]);
  return { soort: k, tekst, bod, team: null };
};
const durfSec = () => S.round.q.soort === 'duur';

GAMES.push({
  id: 'durf', group: 'klok', name: 'Durf te bieden', min: 4, time: '15 tot 20 minuten',
  pitch: 'Bied hoger dan het andere team. Maar kun je het ook?',
  steps: [
    ['Lees de opdracht', 'Bijvoorbeeld “Kaassoorten”. De twee teams bieden om beurt: “Wij noemen er 5.” “Wij 7!” Je bod moet altijd hoger zijn dan het vorige.'],
    ['Bewijs het!', 'Geloof je het andere team niet, roep dan “Bewijs het!” Duid in de app aan welk team moet bewijzen en hoeveel dat team bood.'],
    ['Tegen de klok', 'Het team heeft 30 seconden. Iedereen van het team mag helpen. Het andere team houdt de gsm vast, tikt mee en beslist wat telt.'],
    ['Wie krijgt het punt?', 'Lukt het, dan krijgt het team het punt. Lukt het niet, dan gaat het punt naar het andere team.']
  ],
  points: 'Bij sommige opdrachten bied je seconden: dan moet je iets zo lang volhouden. Het team dat eerst genoeg punten heeft, wint.',
  defaults: { tot: 5, soort: 'alles' },
  options: () => choice('Tot hoeveel punten?', 'tot', [[3], [5], [7], [10]])
    + choice('Welke opdrachten?', 'soort', [['alles', 'Alles'], ['noem', 'Alleen opnoemen'], ['actie', 'Alleen doen']], 'Zitten jullie op café, kies dan alleen opnoemen. Bij “doen” gebruik je spullen uit huis.'),
  start() { S.round = { step: 0, teams: vTeams(), pts: [0, 0], q: durfKies() }; S.screen = 'teams'; },
  timeUp() { S.round.ok = durfSec(); S.screen = 'check'; if (durfSec()) geluid('goed', .8); },
  views: {
    teams: teamsView,
    bod() {
      const r = S.round, q = r.q, sec = durfSec();
      return `<div class="stage"><div class="in"><p>${sec ? 'Hoeveel seconden houden jullie dit vol?' : q.soort === 'noem' ? 'Hoeveel noemen jullie er in 30 seconden?' : 'Hoeveel keer lukt dit in 30 seconden?'}</p><h1 class="question ${q.tekst.length > 24 ? 'long' : ''} ${q.tekst.length > 44 ? 'durf-lang' : ''}" style="--n:${longest(q.tekst)}" tabindex="-1">${q.tekst}</h1><p><b>${TEAM[vTeam(r)]} biedt eerst.</b> Bied om beurt hoger, tot iemand “Bewijs het!” roept.</p></div></div>
<div class="body"><div class="in"><section><h2>Wie moet het bewijzen?</h2><div class="opts">${TEAM.map((t, i) => press('wie', i, q.team === i, t)).join('')}</div></section>
<section><h2>Wat was het bod?</h2><div class="stap"><button data-a="bod" data-v="-1" aria-label="Lager" ${q.bod > 1 ? '' : 'disabled'}>−</button><b aria-live="polite">${q.bod}${sec ? '<small>sec</small>' : ''}</b><button data-a="bod" data-v="1" aria-label="Hoger" ${q.bod < 180 ? '' : 'disabled'}>+</button></div></section></div></div>
${dock(go('klok', q.team === null ? 'Duid eerst een team aan' : 'Start de klok', q.team === null), link('ander', 'Andere opdracht') + LEAVE)}`;
    },
    play() {
      const r = S.round, q = r.q, sec = durfSec();
      if (!r.timer.end) return pauseView();
      return `<div class="stage" style="flex:1"><div class="in" style="text-align:center"><p class="role">${TEAM[1 - q.team]} houdt de gsm vast</p>${clock()}<h1 class="durf-nu" tabindex="-1">${q.tekst}</h1>${sec ? `<p>${TEAM[q.team]} moet ${q.bod} seconden volhouden.</p>` : `<p class="durf-tel"><b>${r.n}</b> van ${q.bod}</p>`}</div></div>
${sec ? dock(go('mis', 'Mislukt!'), link('pause', 'Pauze')) : dock(go('tel', 'Telt!'), `<button class="link" data-a="terug" ${r.n ? '' : 'disabled'}>Eentje terug</button>` + link('pause', 'Pauze') + link('mis', 'Ze geven op'))}`;
    },
    check() {
      const r = S.round, q = r.q, wint = r.ok ? q.team : 1 - q.team;
      return `<div class="stage solo mid"><div class="in"><h1 class="question" tabindex="-1">${r.ok ? 'Bewezen!' : 'Te hoog geboden!'}</h1><p>${durfSec() ? `${TEAM[q.team]} bood ${q.bod} seconden.` : `${TEAM[q.team]} bood ${q.bod} en haalde er ${r.n}.`}</p><p class="role">Het punt is voor ${TEAM[wint]}.</p></div></div>
<div class="body" style="flex:none"><div class="in">${vScores({ ...r, pts: r.pts.map((p, i) => p + (i === wint)) })}</div></div>${dock(go('next', r.pts[wint] + 1 >= opt().tot ? 'Naar de einduitslag' : 'Volgende opdracht'), link('draai', r.ok ? 'Toch niet gelukt' : 'Toch wel gelukt') + LEAVE)}`;
    },
    final: teamsFinal
  },
  actions: {
    mix: mixTeams,
    ready() { S.screen = 'bod'; },
    ander() { S.round.q = durfKies(); },
    wie(v) { S.round.q.team = +v; },
    bod(v) { const q = S.round.q, stap = durfSec() && q.bod + +v >= 5 ? 5 : 1; q.bod = Math.min(180, Math.max(1, q.bod + v * stap)); },
    klok() { const r = S.round; r.n = 0; r.timer = { left: durfSec() ? r.q.bod : DURF[r.q.soort][0], end: null }; runClock(); S.screen = 'play'; },
    tel() { const r = S.round; r.n++; if (r.n >= r.q.bod) { stopClock(); r.ok = true; geluid('winst'); S.screen = 'check'; } else geluid('klik'); },
    terug() { S.round.n--; },
    mis() { stopClock(); S.round.ok = false; geluid('fout'); S.screen = 'check'; },
    draai() { S.round.ok = !S.round.ok; },
    next() {
      const r = S.round;
      r.pts[r.ok ? r.q.team : 1 - r.q.team]++; r.timer = null; r.step++;
      if (Math.max(...r.pts) >= opt().tot) S.screen = 'final'; else { r.q = durfKies(); S.screen = 'bod'; }
    }
  }
});
