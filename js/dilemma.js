// Dilemma's: twee keuzes, iedereen kiest tegelijk met een gebaar dat uit elke hoek hetzelfde is.
// Hand omhoog (boven op het scherm) of hand op tafel (onder op het scherm).
ART.dilemma = shape('M84 20 112 16 118 204 82 204z', K) + shape('M91 26 100 25 101 204 89 204z', '#5a534c')
  + shape('M28 44 150 30 194 62 156 100 32 104z', K, 'transform="translate(5 7)"') + shape('M28 44 150 30 194 62 156 100 32 104z', '#ffd21f') + shape('M30 74 192 63 156 100 32 104z', '#e0ae00') + shape('M44 62 122 54 121 44 158 64 126 86 124 75 46 80z', K)
  + shape('M170 108 48 102 6 138 46 174 172 166z', K, 'transform="translate(5 7)"') + shape('M170 108 48 102 6 138 46 174 172 166z', '#fff') + shape('M171 137 8 138 46 174 172 166z', '#d8d2cc') + shape('M156 128 78 126 79 115 42 139 76 162 77 151 157 148z', '#e3122c');
// Twee gebaren voor bij de keuzes
const DIL_HAND = {
  op: `<svg viewBox="8 0 88 118" aria-hidden="true">${shape('M36 84 70 82 76 124 30 124z', '#e3122c') + shape('M56 83 70 82 76 124 60 124z', '#a50a20') + shape('M37 86 34 60 18 44 24 36 36 44 34 14 43 12 47 38 50 6 59 6 60 38 67 12 75 14 71 42 80 26 87 30 78 62 70 84z', '#fff') + shape('M71 42 80 26 87 30 78 62 70 84 58 85 66 62z', '#d8d2cc')}</svg>`,
  neer: `<svg viewBox="0 16 106 102" aria-hidden="true">${shape('M-4 34 24 26 44 62 26 84 -4 66z', '#e3122c') + shape('M-4 52 34 72 26 84 -4 66z', '#a50a20') + shape('M24 58 40 46 60 60 96 74 95 83 60 84 26 84z', '#fff') + shape('M34 76 95 79 95 84 26 84z', '#d8d2cc') + shape('M50 58 64 52 74 62 68 68 56 66z', '#fff') + shape('M-6 84 106 83 106 98-6 99z', '#ffd21f') + shape('M10 98 24 98 22 124 12 124zM78 98 92 98 90 124 80 124z', '#ffd21f')}</svg>`
};
const DIL_GEBAAR = { op: 'Hand omhoog', neer: 'Hand op tafel' };
const DIL_SOORT = [['alles', 'Alles door elkaar'], ['grappig', 'Grappig'], ['lastig', 'Lastig'], ['gek', 'Vies en gek']];
const DILEMMAS = {
  grappig: `Altijd zingen in plaats van praten|Altijd dansen in plaats van stappen
Elke dag in trouwkledij|Elke dag in een skipak
Lachen als een ezel|Niezen als een trompet
Je moeder leest al je berichten mee|Je baas leest al je berichten mee
Een week lang praten als een piraat|Een week lang alles fluisteren
Altijd tien minuten te laat|Altijd een uur te vroeg
Een butler die je de hele dag uitlacht|Een kok die alleen spruitjes maakt
Je ex als buur|Je baas als huisgenoot
Gewekt worden door een fanfare|In slaap gezongen worden door je schoonvader
Nooit meer frieten|Nooit meer chocolade
Applaus telkens je van het toilet komt|Boegeroep telkens je ergens binnenkomt
Een zwaailicht op je hoofd|Een piepje als je achteruitstapt
Overal naartoe op een driewieler|Overal naartoe op een springstok
Je hele leven hetzelfde kapsel|Elke maandag een verrassingskapsel
Ondertitels die tonen wat je echt denkt|Je zoekgeschiedenis op je T-shirt
Iedereen noemt je ‘schatteke’|Iedereen noemt je ‘kampioen’
Een huis vol pratende papegaaien|Een huis vol koppige geiten
Op elke verjaardag een wiskunde-examen|Op elke verjaardag een spreekbeurt over jezelf
Alleen nog dansen op kinderliedjes|Alleen nog dansen op schlagers
Voor altijd ovenwanten aan|Voor altijd zwemvliezen aan
Elke zin eindigen met ‘dames en heren’|Elke zin beginnen met ‘volgens mijn horoscoop’
Een saaie film over je leven|Een pijnlijk eerlijke film over je leven
Een hond die je geheimen doorvertelt|Een kat die je kleren keurt
Elke dag een keer naast je stoel gaan zitten|Elke dag een keer tegen een glazen deur lopen
Wereldkampioen stofzuigen|Wereldkampioen in de rij staan
Op elke foto met je ogen dicht|Op elke foto met je mond wagenwijd open
Een tattoo van je eerste mailadres|Een tattoo van je eigen gezicht
Je lievelingslied als wekker, voor altijd|Een onbekende die je elke ochtend wakker belt
Een trouwfeest zonder eten|Een trouwfeest met negen speeches
Voor altijd op slippers|Voor altijd op skischoenen
Een concert geven zonder te kunnen zingen|Een balletvoorstelling geven zonder te kunnen dansen
Een gps die zucht als je fout rijdt|Een koelkast die commentaar geeft als je hem opent
Een lama als huisgenoot|Een goochelaar als huisgenoot
Alleen nog praten met gebaren|Alleen nog praten in rijm
Je tante kiest je kleren|Een kind van zes kiest je kleren
Gratis kaas, je leven lang|Gratis chips, je leven lang
Jouw winkelkar trekt altijd naar links|Jouw rij is altijd de traagste
Elke begroeting een knuffel van een minuut|Elke begroeting een geheime handdruk van een minuut
Een jaar lang een snor|Een jaar lang geen wenkbrauwen
Twee weken kamperen met je schoonfamilie|Twee weken op cruise met je collega’s
Een standbeeld dat niet op je lijkt|Een straat met jouw naam, maar ze loopt dood
Een privévliegtuig met een zenuwachtige piloot|Een luxejacht met een zeezieke kapitein
Voor altijd hetzelfde liedje in je hoofd|Voor altijd een steentje in je schoen
Een speech geven met de hik|Solliciteren met de slappe lach
Dieren verstaan, maar ze klagen alleen|Planten verstaan, maar ze roddelen alleen
Je buren horen alles van jou|Jij hoort alles van je buren
Elke rekening splitsen tot op de cent|Een dobbelsteen beslist wie alles betaalt
Een eeuwig gat in je sok|Een eeuwig kriebelend label in je trui
Je eerste lief als collega|Je strengste leraar als buur`,
  lastig: `De toekomst kunnen zien|Het verleden kunnen veranderen
Een droomjob met een karig loon|Een saaie job met een vorstelijk loon
Nooit meer op reis|Nooit meer langer dan een maand op één plek
Altijd de harde waarheid horen|Altijd een beetje gespaard worden
Eén boezemvriend|Twintig goede kennissen
Tien jaar terug in de tijd|Tien jaar vooruit in de tijd
Bekendstaan als de slimste|Bekendstaan als de grappigste
Een jaar zonder muziek|Een jaar zonder films en series
Een huis in de stad zonder tuin|Een huis op het platteland zonder buren
Elke week een dag extra vrij|Elke nacht maar vier uur slaap nodig
Alle talen spreken|Alle instrumenten spelen
Nooit meer haast|Nooit meer geldzorgen
Een vriend die altijd eerlijk is|Een vriend die altijd jouw kant kiest
Voor altijd zomer|Voor altijd herfst, met open haard
Nu beroemd en later vergeten|Nu onbekend en later een legende
Een maand zonder gsm|Een maand zonder koffie, suiker en alcohol
Je schooltijd nog eens overdoen|Morgen al met pensioen, maar met een klein budget
Elk boek ter wereld gelezen hebben|Elk land ter wereld bezocht hebben
Een zaak beginnen met je beste vriend|Een huis kopen met je beste vriend
Altijd je zin krijgen, maar alleen|Altijd toegeven, maar nooit alleen
Je grote fout opbiechten aan je baas|De grote fout van een collega verzwijgen
Nooit meer fouten maken|Nooit meer ergens spijt van hebben
Je droomjob aan de andere kant van de wereld|Een gewone job dicht bij wie je graag ziet
Weten wat iedereen van je denkt|Het nooit meer kunnen weten
Elke dag een verrassing|Elke dag precies weten wat er komt
Eén groot feest per jaar, met iedereen|Elke week een etentje, met altijd dezelfde vier
Een perfect geheugen|Alles kunnen vergeten wat je wilt
Eigen baas, met alle stress|Een vast contract, met alle vergaderingen
Een wereldreis van een jaar|Een klein vakantiehuisje voor altijd
Het beste eten ter wereld, altijd alleen|Flauwe soep, altijd in goed gezelschap
Nooit meer moe zijn|Nooit meer ziek zijn
Een oude vriend terugvinden|Een nieuwe beste vriend ontmoeten
Nooit meer nieuwe kleren kopen|Nooit meer op restaurant gaan
Een jaar inwonen bij je ouders|Een jaar inwonen bij je schoonouders
De allerbeste zijn in één ding|Vrij goed zijn in alles
Een lelijk cadeau eerlijk afkeuren|Dat lelijke cadeau elke week dragen
Een dag ruilen met je beste vriend|Een dag ruilen met je grootste idool
Elke dag om vijf uur op|Elke dag tot negen uur ’s avonds werken
Iemand die luistert, maar nooit raad geeft|Iemand die goede raad geeft, maar nooit luistert
Altijd alleen op reis|Altijd met twaalf op reis
Vandaag 5000 euro|Over tien jaar 50 000 euro
Zelf een groot geheim meedragen|Weten dat iedereen iets voor jou verzwijgt
Een uur met je betovergrootouders|Een uur met je achterkleinkinderen
De stille kracht achter de schermen|Het bekende gezicht op het podium
Nooit meer sorry kunnen zeggen|Nooit meer een sorry krijgen
Nooit meer met de auto|Nooit meer met het vliegtuig
Een spannend leven vol pech|Een rustig leven zonder straffe verhalen
Alles durven beginnen|Alles kunnen afmaken
De eerste dag met je beste vriend herbeleven|De volgende tien jaar alvast bekijken`,
  gek: `Een glas augurkennat drinken|Een potje mayonaise leeglepelen
Altijd natte sokken|Altijd zand in je bed
Vingers van kaasstengels|Haar van spaghetti
Tenen waar je vingers zitten|Vingers waar je tenen zitten
Een spin in je laars|Een slak in je sla
Elke ochtend een rauwe ui|Elke avond een hele bol look
Je tanden poetsen met mosterd|Je haar wassen met visolie
Honing zweten|Azijn huilen
Een zakdoek van schuurpapier|Een washandje van brandnetels
De tandenborstel van een onbekende|De kauwgom van onder een schoolbank
Een staart die kwispelt als je liegt|Oren die flapperen als je verliefd bent
Een derde oog op je achterhoofd|Een derde arm op je rug
Slapen in koude pasta|Slapen in lauwe havermout
Je boeren ruiken naar vis|Je winden klinken als een sirene
Een krekel in je oor|Een rups in je neus
Een week niet douchen|Een week dezelfde onderbroek
Al je eten gemixt|Al je eten bevroren
Pizza met tandpasta|Frieten met vanillepudding
De sokken van een marathonloper dragen|De handschoenen van een visboer dragen
Een boterham met mieren|Een milkshake met krekels
De tong van een kat|De slurf van een olifant
Regenwormen als veters|Kwallen als inlegzolen
Haar dat elke nacht een meter groeit|Nagels die elke nacht een centimeter groeien
Alles smaakt naar zeep|Alles ruikt naar voeten
Een week in een varkensstal|Een week in een lift met een doedelzakspeler
Een bad vol slijm|Een douche van zure melk
Een spook in je toilet|Een spook in je frigo
Bij volle maan verander je in een geit|Bij regen verander je in een eend
Een duif die je overal volgt|Een zwerm vliegen op elk verjaardagsfeest
Vliegen, maar op kniehoogte|Onzichtbaar zijn, maar je stinkt
Een oksel die kan praten|Een navel die kan fluiten
Neushaar tot op je kin|Oorhaar tot op je schouders
Soep eten met een kam|Spaghetti eten met een schoenlepel
Bij elke nies word je blauw|Bij elke lach val je in slaap
Voor altijd babyvoeding|Voor altijd astronautenvoeding
Een snor van mos|Wenkbrauwen van veren
De slaapzak van een onbekende|Het badwater van een onbekende
Schoenen van oude kaas|Een hoed van rauwe vis
Een tamme kakkerlak op je schouder|Een tamme pad in je broekzak
Altijd ruiken naar de frituur|Altijd ruiken naar natte hond
Een emmer vissenkoppen sorteren|Een verstopte afvoer leeghalen met je handen
Ogen die licht geven in het donker|Tanden die licht geven in het donker
Elke dag een haar in je eten|Elke dag een vlieg in je glas
Een berg vuile luiers opruimen|Een festivaltoilet schoonmaken
Een hap uit een spons|Een hap uit een kaars
Schubben als een vis|Stekels als een egel
Al je zoenen smaken naar look|Al je handdrukken plakken van de stroop
Elk uur koekoek roepen|Elke ochtend kraaien als een haan
Een mug die je naam kent|Een mier die in je oor souffleert`
};
for (const k in DILEMMAS) DILEMMAS[k] = DILEMMAS[k].split('\n').map(s => s.split('|'));
const DIL_PLEIT = [
  'Jullie krijgen één minuut. De rest luistert, zonder te zuchten.', 'Geef jullie drie beste redenen. Overdrijven mag.', 'Overtuig minstens één iemand van de overkant.',
  'De rest mag daarna twee moeilijke vragen stellen.', 'Hou het bij feiten. Of verzin er een paar.', 'Begin met: “Jullie zien iets over het hoofd.”'
];

const dilNieuw = r => { const s = r.soort === 'alles' ? ['grappig', 'lastig', 'gek'][rnd(3)] : r.soort; r.d = fresh(DILEMMAS[s], d => d[0]); };
const dilKanten = (d, tag = 'div') => `<${tag} class="dilkeus" ${tag === 'h1' ? 'tabindex="-1"' : ''}>${['op', 'neer'].map((k, i) => `<span class="dilkant ${k}"><span class="in">${DIL_HAND[k]}<span><small>${DIL_GEBAAR[k]}<i>: </i></small><span class="diltekst" style="--n:${longest(d[i])};--k:${d[i].length < 24 ? 1.35 : d[i].length < 38 ? 1.15 : 1}">${d[i]}</span></span></span></span>`).join('')}</${tag}>`;
const dilNamen = ids => esc(list(ids.map(nm)));
// Wie koos hetzelfde? Geeft de minderheid, of bij gelijke stand en eensgezindheid iemand die het woord krijgt.
function dilTel(r) {
  const op = r.accused, neer = S.players.map(p => p.id).filter(id => !op.includes(id)), wint = op.length > neer.length ? 0 : 1;
  if (!op.length || !neer.length) return { soort: 'eens', kant: 1 - wint, ids: [r.advocaat], wint };
  if (op.length === neer.length) return { soort: 'gelijk', op, neer };
  return { soort: 'minder', kant: 1 - wint, ids: wint ? op : neer, wint };
}
// Voor het eindrapport: hoe vaak stond wie alleen, en wie koos het vaakst (of zelden) hetzelfde?
function dilRapport(log) {
  const anders = Object.fromEntries(S.players.map(p => [p.id, log.filter(l => { const n = l.op.length, m = S.players.length - n; return n !== m && n && m && l.op.includes(p.id) === n < m; }).length]));
  const paren = S.players.flatMap((a, i) => S.players.slice(i + 1).map(b => ({ a: a.id, b: b.id, n: log.filter(l => l.op.includes(a.id) === l.op.includes(b.id)).length })));
  const max = Math.max(...paren.map(p => p.n)), min = Math.min(...paren.map(p => p.n));
  return { anders, samen: paren.filter(p => p.n === max), apart: max === min ? [] : paren.filter(p => p.n === min), max, min };
}

GAMES.push({
  id: 'dilemma', group: 'praten', name: 'Dilemma’s', min: 3, time: '15 minuten',
  pitch: 'Kies tegelijk een kant. Wie in de minderheid is, legt het uit.',
  steps: [
    ['Lees de twee keuzes voor', 'Leg de gsm in het midden en lees allebei de keuzes hardop voor. Geen van beide kiezen mag niet.'],
    ['Kies tegelijk met je hand', 'De app telt af van 3. Wil je de bovenste keuze, steek dan je hand omhoog. Wil je de onderste, leg je hand dan plat op tafel (of op je knie).'],
    ['Duid aan wie wat koos', 'Hou je hand nog even stil. Eén iemand tikt aan wie een hand omhoog heeft.'],
    ['De minderheid verdedigt zich', 'De kleinste groep mag uitleggen waarom ze gelijk heeft. Daarna komt het volgende dilemma.']
  ],
  points: 'Niemand wint. Op het einde zie je wie de dwarsligger van de avond is, en wie altijd hetzelfde koos.',
  defaults: { soort: 'alles', n: 10 },
  options: () => choice('Welke dilemma’s?', 'soort', DIL_SOORT) + choice('Hoeveel dilemma’s?', 'n', [[5], [10], [15], [20]]),
  pointScreen: 'vraag', accuseScreen: 'wie',
  nowText: () => `Hand omhoog: ${S.round.d[0]}. Hand op tafel: ${S.round.d[1]}.`,
  start() { const r = S.round = { step: 0, total: opt().n, soort: opt().soort, accused: [], log: [] }; dilNieuw(r); S.screen = 'vraag'; },
  views: {
    vraag: () => `<div class="stage dilkop"><div class="in"><p>Dilemma ${S.round.step + 1} van ${S.round.total}. Wat kies je?</p></div></div>${dilKanten(S.round.d, 'h1')}
${dock(go('count', 'Tel af'), link('swap', 'Ander dilemma') + LEAVE)}`,
    now: () => `<div class="stage dilkop"><div class="in"><h1 class="dilnu" tabindex="-1">Kies nu!</h1><p>Hou je hand even stil.</p></div></div>${dilKanten(S.round.d)}
${dock(go('counted', 'Tel de handen'), link('recount', 'Opnieuw aftellen'))}`,
    wie() {
      const r = S.round, n = r.accused.length, m = S.players.length - n;
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Wie heeft een hand omhoog?</h1><p>Omhoog is <b>“${r.d[0]}”</b>. De rest koos <b>“${r.d[1]}”</b>.</p>
${pickList(S.players, r.accused)}</div></div>
${dock(go('tel', !n ? 'Niemand omhoog' : !m ? 'Iedereen omhoog' : `${n} omhoog en ${m} op tafel`), link('recount', 'Opnieuw aftellen') + LEAVE)}`;
    },
    pleit() {
      const r = S.round, t = dilTel(r), veel = t.ids?.length > 3;
      const titel = t.soort === 'gelijk' ? 'Precies gelijk verdeeld' : t.soort === 'eens' ? 'Iedereen kiest hetzelfde' : veel ? 'De minderheid krijgt het woord' : `${dilNamen(t.ids)}, leg dat eens uit`;
      const tekst = t.soort === 'gelijk' ? `Elke kant kiest één spreker. Om te beginnen: <b>${esc(nm(t.op[r.step % t.op.length]))}</b> tegen <b>${esc(nm(t.neer[r.step % t.neer.length]))}</b>.`
        : t.soort === 'eens' ? `Dat is verdacht. <b>${esc(nm(r.advocaat))}</b> speelt de advocaat van de duivel en verdedigt toch de andere keuze.`
        : (veel ? `<b>${dilNamen(t.ids)}</b> staan tegenover de rest. ` : '') + (t.ids.length > 1 ? DIL_PLEIT[r.step % DIL_PLEIT.length] : ['Je krijgt één minuut. De rest luistert, zonder te zuchten.', 'Geef je drie beste redenen. Overdrijven mag.', 'Helemaal alleen, en toch gelijk? Overtuig minstens één iemand.'][r.step % 3]);
      const wie = t.soort === 'gelijk' ? [t.op[r.step % t.op.length], t.neer[r.step % t.neer.length]] : t.ids;
      return `<div class="stage solo dilpleit ${t.soort}"><div class="in"><h1 tabindex="-1" style="--n:${longest(titel)}">${titel}</h1><p>${tekst}</p>
${t.soort === 'gelijk' ? `<p class="dilbord">${r.d[0]}</p><p><b>tegen</b></p><p class="dilbord">${r.d[1]}</p>` : `<p class="dilbord">${r.d[t.kant]}</p>`}
<div class="duo ${wie.length > 2 ? 'small' : ''}">${wie.slice(0, 8).map(id => fig(byId(id))).join('')}</div></div></div>
${dock(go('next', r.step + 1 === r.total ? 'Naar het eindrapport' : 'Volgend dilemma'), link('terug', 'Verkeerd geteld') + LEAVE)}`;
    },
    rapport() {
      const r = S.round, n = r.log.length, { anders, samen, apart, max, min } = dilRapport(r.log), all = [...S.players].sort((a, b) => anders[b.id] - anders[a.id]), top = all.filter(p => anders[p.id] === anders[all[0].id]);
      const keer = x => x === 1 ? 'één keer' : x + ' keer', namen = ps => ps.slice(0, 3).map(p => `<b>${dilNamen([p.a, p.b])}</b>`).join(', ') + (ps.length > 3 ? ` en nog ${ps.length - 3} ${ps.length === 4 ? 'duo' : 'duo’s'}` : '');
      const kop = !anders[all[0].id] ? 'Niemand lag ooit dwars' : top.length === 1 ? `${esc(nameOf(top[0]))} is de dwarsligger van de avond` : top.length < 4 ? `${esc(list(top.map(nameOf)))} liggen het vaakst dwars` : 'Jullie liggen allemaal even graag dwars';
      return `<div class="stage"><div class="in" style="text-align:center">${n < r.total ? '<button class="link back" data-a="verder">‹ Toch nog een dilemma</button>' : ''}<h1 tabindex="-1">${kop}</h1><div class="duo ${top.length > 2 ? 'small' : ''}">${(anders[all[0].id] ? top : all).slice(0, 4).map(p => fig(p)).join('')}</div></div></div>
<div class="body"><div class="in"><section><h2>Wie stond vaak in de minderheid?</h2><ol class="rows">${all.map(p => `<li>${fig(p)}<b>${esc(nameOf(p))}</b><span class="num">${anders[p.id]}</span></li>`).join('')}</ol></section>
${apart.length ? `<section><h2>Twee handen op één buik</h2><p>${namen(samen)} ${samen.length > 1 ? 'kozen elk' : 'kozen'} ${keer(max)} hetzelfde, op ${n} ${n === 1 ? 'dilemma' : 'dilemma’s'}.</p></section>
<section><h2>Dag en nacht</h2><p>${namen(apart)} ${apart.length > 1 ? 'kozen elk' : 'kozen'} ${min ? 'maar ' + keer(min) : 'geen enkele keer'} hetzelfde. Daar valt nog wat uit te praten.</p></section>` : ''}
<section><h2>Zo koos de groep</h2><ol class="diluitslag">${r.log.map(l => { const a = l.op.length, b = S.players.length - a, w = b > a ? 1 : 0; return `<li><b>${l.d[w]}</b><span>${a === b ? 'gelijk met' : 'won van'} “${l.d[1 - w]}”, ${Math.max(a, b)} tegen ${Math.min(a, b)}</span></li>`; }).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { dilNieuw(S.round); lock(400); },
    pick(v) { const r = S.round, id = +v; r.accused = r.accused.includes(id) ? r.accused.filter(x => x !== id) : [...r.accused, id]; },
    tel() { const r = S.round; r.advocaat = S.players[rnd(S.players.length)].id; S.screen = 'pleit'; },
    terug() { S.screen = 'wie'; },
    next() { const r = S.round; r.log.push({ d: r.d, op: r.accused }); r.accused = []; r.step++; if (r.step < r.total) { dilNieuw(r); S.screen = 'vraag'; } else S.screen = 'rapport'; },
    // Vroeger stoppen: wat al gekozen is, krijgt toch een eindrapport.
    stop() {
      const r = S.round;
      if (S.screen === 'rapport') return leave();
      if (!r.log.length && S.screen !== 'pleit') return DO.stop();
      if (S.screen === 'pleit') { r.log.push({ d: r.d, op: r.accused }); r.accused = []; r.step++; dilNieuw(r); }
      S.screen = 'rapport';
    },
    verder() { S.screen = 'vraag'; }
  }
});
