// Het schandaal: iedereen levert in het geheim een paar woorden, de app maakt er een document van dat nooit had mogen uitlekken.
ART.schandaal = '<g transform="rotate(-7 100 100)">' + shape('M22 18 160 10 172 182 34 192z', K, 'transform="translate(7 7)"') + shape('M22 18 160 10 172 182 34 192z', '#fff') + shape('M34 30 150 23 152 56 36 63z', '#e3122c') + shape('M44 40 140 34 141 44 45 50z', '#fff')
  + shape('M38 74 94 71 98 132 42 135z', '#ffd21f') + shape('M58 88Q66 78 76 86L80 104 74 112 84 134 48 135 54 112z', K) + shape('M104 72 154 69 155 77 105 80zM104 86 155 83 156 91 105 94zM106 100 148 98 149 106 107 108z', '#b9b2ac') + shape('M103 114 160 111 161 125 104 128z', K) + shape('M44 146 160 140 161 148 45 154zM45 162 130 157 131 165 46 170z', '#b9b2ac') + '</g>'
  + '<g transform="rotate(12 150 160)">' + shape('M96 146 200 146 200 180 96 180z', '#e3122c') + shape('M103 152 193 152 193 174 103 174z', '#fff') + shape('M110 158 186 158 186 168 110 168z', '#e3122c') + '</g>';

// Wat er gevraagd wordt: [vraag, hoe je het schrijft, voorstellen]
const SCHAND_WOORD = {
  ding: ['Een voorwerp', 'Met “een” ervoor', 'een kettingzaag,een opblaasbare flamingo,een gebruikte wc-borstel,een houten been,een vibrator,een roestige lepel,een kerkorgel,een glazen oog,een lege urne,een zweepje,een bloempot,een fles ontstopper,een valse snor,een vleesmolen,een navelpiercing,een dubbele bodem,een broodrooster,een bezemsteel,een zak met tanden,een opgezette das,een tuinslang,een pruik,een koevoet,een rubberen eend'],
  lijf: ['Een lichaamsdeel', 'Met “de” of “het” ervoor', 'de linkerbil,het rechteroor,de navel,de grote teen,de tong,de knieholte,het neusgat,de oksel,de derde tepel,de onderkin,het achterwerk,de elleboog,het borsthaar,de bilnaad,de wijsheidstand,de nek,het scheenbeen,de blindedarm'],
  plek: ['Een plaats', 'Met “in”, “op” of “achter” ervoor', 'in een biechtstoel,op een parking,in een zonnebank,achter de frituur,op het dak van het gemeentehuis,in een lijkwagen,op een rotonde,in de sauna van het zwembad,achter het altaar,in een paskamer,op een begraafplaats,in een kippenhok,in de diepvriesafdeling,op de zolder van de pastorie,in een draaideur,op een naaktstrand,in een onderzeeër,onder een brug,in de wachtzaal van de dierenarts,op een bedrijfsfeest'],
  wie: ['Een beroep of een soort mens', 'Met “een” ervoor', 'een geschorste dierenarts,een gepensioneerde stripper,een pastoor met een verleden,een huurmoordenaar,een failliete goochelaar,een jaloerse bakker,een nudist,een corrupte notaris,een weduwe met een plan,een tangoleraar,een tatoeëerder zonder vergunning,een minister,een bijziende chirurg,een ex-gedetineerde,een liftmonteur,een sekteleider,een dronken scheidsrechter,een valse prins,een zingende loodgieter,een alleenstaande duivenmelker'],
  doe: ['Iets wat je doet', 'Zoals “naakt tuinieren”', 'naakt tuinieren,lijken verplaatsen,te hard kreunen,huilen in de auto,sokken verzamelen,vals zingen,gluren bij de buren,kussen met open ogen,urnen verwisselen,schreeuwen tegen planten,blind parkeren,vissen in een fontein,likken aan leuningen,duiven imiteren,tongzoenen met standbeelden,winkelkarren stelen,andermans was opvouwen,in kelders slapen,de tango dansen,hardop liegen'],
  getal: ['Een getal', 'In woorden of cijfers, zonder “een”', 'drie,zeven,elf,dertien,drieëntwintig,zesendertig,69,tweeënnegentig,honderdveertig,driehonderd,666,duizend,vijfduizend,twee miljoen'],
  hoe: ['Een eigenschap', 'Zoals “plakkerig”', 'plakkerig,hysterisch,geil,bijzonder stil,lichtjes verbrand,onverzadigbaar,stomdronken,levensgevaarlijk,kleverig,wanhopig,onverbiddelijk,verdacht vrolijk,halfnaakt,preuts,doodsbang,onhandelbaar,zwetend,beschimmeld,bloedserieus,verlegen'],
  zegt: ['Iets wat je roept', 'Zonder aanhalingstekens', 'Niet in mijn oor!,Dat is mijn man niet!,Wie heeft de sleutel?,Dieper graven!,Ik betaal wel!,Zet die koe terug!,Voor het vaderland!,Het beweegt nog!,Dat hoort daar niet!,Mijn moeder mag dit nooit weten!,Nog één keer dan!,Doe het licht uit!,Bel een dokter!,Ik was het niet!,Waar is mijn broek?,Harder!,Niemand beweegt!,Het smaakt naar kip!'],
  eten: ['Iets om te eten of te drinken', 'Zonder “een”', 'lauwe mosselen,rauwe knoflook,verlopen slagroom,bloedworst,goedkope jenever,koude frieten,gesmolten kaas,oesters,augurken,hondenvoer,kippenlevers,miswijn,pudding,haring,kattenbrokken,gemalen paddenstoelen,mayonaise,absint'],
  dier: ['Een dier', 'Met “een” ervoor', 'een kale kat,een agressieve zwaan,een geit,een slecht verzorgde pony,een pratende papegaai,een pekinees,een opgezette vos,een everzwijn,een wurgslang,een blinde mol,een kudde schapen,een zwangere lama,een haan,een bloedzuiger,een uitgebroken aap,een schildpad,een kreeft,een hangbuikzwijn'],
  kleed: ['Een kledingstuk', 'Met “een” ervoor', 'een leren string,een duikerspak,een badjas,een bivakmuts,een trouwjurk,een veel te kleine zwembroek,een priestergewaad,een latex handschoen,een bontjas,een netkous,een narrenkap,een kogelvrij vest,een doorschijnende regenjas,een luier,een harnas,een kerstpull']
};
for (const k in SCHAND_WOORD) SCHAND_WOORD[k][2] = SCHAND_WOORD[k][2].split(',');

// {A}, {B} en {C} zijn spelers. De andere zijn woorden; hetzelfde merkteken twee keer is hetzelfde woord.
const SCHANDALEN = [
  ['Krantenartikel', '{A} betrapt met {ding}', ['De politie heeft gisternacht {A} aangetroffen {plek}, gekleed in niet meer dan {kleed}. Volgens getuigen riep {A} daarbij luidkeels: “{zegt}”', 'In de kofferbak vond men {ding}, {dier} en {getal} foto’s van {B}. “We hebben veel gezien,” zegt een agent, “maar nog nooit iemand die zo {hoe} was.”', '{B} ontkent elke betrokkenheid, al werd er later wel een afdruk van {lijf} gevonden.']],
  ['Politieverslag', 'Verhoor van {A}', ['De verdachte verklaart in het bezit te zijn geweest van {ding}, maar enkel voor eigen gebruik. Op de vraag waarom {B} erbij was, antwoordt de verdachte: “{zegt}”', 'Verdachte en {B} kennen elkaar van een cursus {doe}. Ze spraken {getal} keer af {plek}. Wat er daar gebeurde, wil de verdachte alleen vertellen in ruil voor {eten}.', 'De verdachte was tijdens het verhoor {hoe} en wreef voortdurend over {lijf}. De verbalisant heeft verlof aangevraagd.']],
  ['Testament', 'De laatste wil van {A}', ['Ik, {A}, {hoe} van geest, laat hierbij alles na aan {dier}. Mijn familie krijgt niets, behalve {ding}.', 'Aan {B} schenk ik {kleed}, omdat ik weet wat er {plek} gebeurd is. Aan {C} schenk ik {getal} euro zwijggeld en een foto van {lijf}.', 'Op mijn begrafenis wil ik geen bloemen maar {eten}. De kist blijft open. Mijn laatste woorden zijn: “{zegt}”']],
  ['Grafrede', 'Afscheid van {A}', ['Wij nemen vandaag afscheid van {A}, die ons veel te vroeg verliet door een ongeluk met {ding}. {A} hield van drie dingen: {eten}, {doe} en de partner van {B}.', 'Wie {A} kende, wist: altijd {hoe}, nooit op tijd. Wij vergeten nooit die nacht {plek}, toen er {getal} mensen toekeken en niemand hielp.', '{A} ligt hier in {kleed}, zoals gevraagd. {Lijf} kon helaas niet worden teruggevonden.']],
  ['Medisch dossier', 'Patiënt: {A}', ['De patiënt meldt zich op de spoeddienst met {ding}, vast aan {lijf}. De patiënt beweert dat het “per ongeluk” ging. Dit jaar is dat al {getal} keer gebeurd.', '{B}, die als begeleider meekwam, was {hoe} en rook naar {eten}. Op de vraag wat er gebeurd was, riep {B} alleen: “{zegt}”', 'Diagnose: te veel {doe}. Behandeling: rust, geen {eten} en volledig verbod om nog alleen {plek} te komen.']],
  ['Datingprofiel', '{A}, vrijgezel en beschikbaar', ['Hallo! Ik ben {A} en ik ben {hoe}. Mijn beste kenmerk is {lijf}. In mijn vrije tijd hou ik van {doe} en van {eten} in bed.', 'Mijn vorige relatie, met {wie}, liep stuk door {ding}. Ik ben sindsdien {getal} keer verhuisd.', 'Ideale eerste date: {plek}, jij in {kleed}, en we zien wel. {B} geeft mij vier sterren. Openingszin? “{zegt}”']],
  ['Vonnis', 'De staat tegen {A}', ['De rechtbank acht bewezen dat {A} op klaarlichte dag {ding} heeft gebruikt tegen {wie}, en dat {plek}.', 'De verdediging voert aan dat {A} op dat moment {hoe} was door {eten}. De rechtbank vindt dat geen excuus. Kroongetuige {B} barstte in tranen uit en toonde {lijf}.', 'Straf: {getal} jaar {doe}, onder toezicht van {C}. De veroordeelde reageerde met: “{zegt}”']],
  ['Sektehandboek', 'Welkom bij de Orde van {A}', ['Onze leider {A} ontving het licht {plek}, toen {dier} plots begon te spreken. De boodschap was duidelijk: “{zegt}”', 'Nieuwe leden dragen {kleed}, geven {getal} euro af en eten veertig dagen alleen {eten}. {B} gaat rond met de schaal.', 'Elke volle maan kussen wij {lijf} van de leider. Wie {hoe} is, mag vooraan staan. Stoppen kan altijd, na een gesprek met {wie}.']],
  ['Ontslagbrief', 'Betreft: het ontslag van {A}', ['Beste {A}, met spijt beëindigen wij uw contract. De druppel was het personeelsfeest, waar u met {ding} op tafel ging staan en riep: “{zegt}”', 'Eerder kreeg u al {getal} waarschuwingen wegens {doe} tijdens de werkuren. Ook de klacht van {B} over {lijf} is gegrond verklaard.', 'Gelieve {kleed} van het bedrijf terug te bezorgen. Uw vervanger, {wie}, begint maandag.']],
  ['Hotelrecensie', 'Eén ster, door {A}', ['Wij boekten een romantisch weekend. Bij aankomst lag er al {wie} in ons bed, volledig {hoe}. De receptie zei alleen: “{zegt}”', 'Het ontbijt bestond uit {eten} en in het zwembad dreef {ding}. Mijn reisgenoot {B} heeft sindsdien uitslag op {lijf}.', '’s Nachts hoorden wij {getal} uur lang {dier} door de muur. Bleek dat {C} te zijn. Wij komen zeker terug.']],
  ['Verzekeringsclaim', 'Schadegeval op naam van {A}', ['Ik reed rustig naar huis toen {dier} de weg overstak met {ding}. Ik week uit en belandde {plek}.', 'Mijn passagier, {B}, was op dat ogenblik bezig met {doe} en kon mij dus niet waarschuwen. Er is schade aan {lijf} en aan mijn reputatie.', 'Ik vraag {getal} euro. Dat ik {kleed} droeg en {hoe} was, lijkt mij niet relevant.']],
  ['Uitgelekt gesprek', '{A} en {B}, 3.14 uur', ['{A}: Ben je nog wakker? Ik lig hier met {ding} en ik ben {hoe}.<br>{B}: Is dat hetzelfde als vorige keer {plek}?', '{A}: Nee, erger. Nu is {wie} er ook bij. Breng {eten} mee.<br>{B}: Doe dan tenminste {kleed} uit. Hoelang ben je al bezig?', '{A}: Ongeveer {getal} minuten. {Lijf} doet pijn.<br>{B}: “{zegt}” Dat riep jij toch altijd?<br>{A}: Wis dit gesprek.']],
  ['Persbericht', 'Het koninklijk paleis over {A}', ['Het paleis betreurt de beelden van {A} in {kleed}, gemaakt {plek}. Het ging om een privémoment met {wie}.', 'De geruchten over {ding} zijn overdreven. Er waren er maar {getal}. {B} heeft zich vrijwillig gemeld en is momenteel {hoe}.', 'Het paleis vraagt respect voor de familie en voor {dier}, dat hier niet om gevraagd heeft.']],
  ['Scheidingsakte', '{A} tegen {B}', ['Eiser {A} vraagt de scheiding na {getal} jaar huwelijk. Aanleiding is de nacht waarop {B} thuiskwam met {wie} en {ding}.', '{B} verwijt {A} dan weer een ziekelijke voorliefde voor {doe} en {eten}. Ook het gedoe met {lijf} wordt als ondraaglijk ervaren.', 'De boedel: {A} krijgt het huis, {B} krijgt {dier}. {C} krijgt bezoekrecht, om de veertien dagen {plek}.']],
  ['Losgeldbrief', 'Wij hebben {A}', ['Beste vrienden, wij hebben {A}. {A} zit vastgebonden {plek}, in {kleed}, en is {hoe}.', 'Wij eisen {getal} euro en {ding}. Anders sturen wij {lijf} op met de post. {B} mag het geld brengen, maar kom alleen en breng {eten} mee.', 'PS: haast u. {A} begint over {doe} en houdt niet meer op. Desnoods betalen wij u.']],
  ['Bijsluiter', '{A}, 500 mg', ['Lees deze bijsluiter goed. {A} helpt tegen verveling, maar alleen in combinatie met {eten}. Niet gebruiken als u {hoe} bent.', 'Mogelijke bijwerkingen: zwelling van {lijf}, plotse drang naar {doe}, en in zeldzame gevallen: {dier}. Bij {getal} procent van de gebruikers helpt niets.', 'Bewaar {A} {plek}, buiten bereik van {B}. Te veel ingenomen? Roep dan “{zegt}” en bel {wie}.']],
  ['Verkiezingsfolder', 'Stem {A}', ['Dit land is {hoe}, en {A} weet waarom. Al {getal} jaar vecht {A} voor meer {eten} op school en voor een verbod op {doe}.', 'Tegenstander {B} werd vorige week nog gezien {plek}, met {wie} en {ding}. Is dat wat u wilt?', '{A}: eerlijk, dichtbij en zonder {kleed}. Onze slogan: “{zegt}”']],
  ['Biecht', '{A} vraagt vergeving', ['Vergeef mij, vader, want ik heb gezondigd. Het begon met {doe} en het eindigde met {ding}. Ik was {hoe}, en {B} hield de lamp vast.', 'Wij deden het {plek}, wel {getal} keer. {Dier} heeft alles gezien.', 'Ik heb geen spijt, maar wel last van {lijf}. Als boete at ik {eten}. De priester antwoordde alleen: “{zegt}”']]
];
const schandTekens = d => [...new Set([...JSON.stringify(d).matchAll(/\{([a-z]+)\}/gi)].map(m => m[1].toLowerCase()))].filter(k => SCHAND_WOORD[k]);
// Vult de namen en woorden in. Een woord van een speler krijgt een streep eronder.
const schandVul = (doc, s, mark = true) => s.replace(/\{([A-Za-z]+)\}/g, (_, k) => {
  if ('ABC'.includes(k)) return esc(doc.namen['ABC'.indexOf(k)]);
  const w = doc.woorden[k.toLowerCase()]?.t ?? '…', t = esc(k[0] === k[0].toUpperCase() ? cap(w) : w);
  return mark ? `<u>${t}</u>` : t;
});
const schandNet = s => s.trim().replace(/\s+/g, ' ').replace(/^[“”"]+|[“”"]+$/g, '');
const schandAantal = () => opt().stukken ?? (S.players.length > 8 ? 2 : 1);
const schandWie = r => S.players[(r.start + r.turn) % S.players.length];
const schandNu = r => r.vragen[r.turn];
const schandVraag = r => { const q = schandNu(r)?.[r.step]; r.kies = null; r.draft = ['']; r.vier = q ? schandVier(r, q) : []; };
const schandVier = (r, [d, k]) => { const uit = []; while (uit.length < 4) { const w = fresh(SCHAND_WOORD[k][2]); if (!uit.includes(w)) uit.push(w); } return uit; };

GAMES.push({
  id: 'schandaal', group: 'maken', name: 'Het schandaal', min: 3, time: '5 tot 10 minuten',
  pitch: 'Geef blind een paar woorden. De app maakt er een politieverslag, testament of losgeldbrief van.',
  steps: [
    ['Geef een paar woorden', 'De gsm gaat rond. De app vraagt om een voorwerp, een lichaamsdeel of iets wat je roept. Tik een voorstel aan of verzin zelf iets beters. Je weet niet waarvoor het dient.'],
    ['De app schrijft het schandaal', 'Van alle woorden maakt de app een document dat nooit had mogen uitlekken. De hoofdrollen zijn voor mensen in deze kamer.'],
    ['Lees het plechtig voor', 'Eén speler leest voor, met een stalen gezicht. Wie lacht tijdens het lezen, geeft de gsm door aan de volgende.'],
    ['Zoek de schuldigen', 'Achteraf zie je wie welk woord heeft geleverd.']
  ],
  points: 'Er is geen winnaar, alleen slachtoffers. Korte, concrete woorden werken het best.',
  defaults: { stukken: null },
  options: () => choice('Hoeveel documenten?', 'stukken', [[1], [2], [3]], `Dat zijn ${schandAantal() === 1 ? 'ongeveer 8 woorden' : `ongeveer ${8 * schandAantal()} woorden`} voor ${S.players.length} spelers.`, schandAantal()),
  hide: { vul: 'turn' },
  start() {
    const n = S.players.length, m = schandAantal(), start = rnd(n);
    let namen = [];
    const docs = Array.from({ length: m }, () => {
      const d = fresh(SCHANDALEN, x => x[0]);
      if (namen.length < 3) namen = [...namen, ...shuffle(S.players.map(nameOf).filter(x => !namen.includes(x)))]; // iedereen komt aan de beurt voor iemand twee keer mag
      return { i: SCHANDALEN.indexOf(d), namen: namen.splice(0, 3), woorden: {} };
    });
    const alle = shuffle(docs.flatMap((d, j) => schandTekens(SCHANDALEN[d.i]).map(k => [j, k])));
    // Zo gelijk mogelijk verdeeld, en iedereen is maar één keer aan de beurt
    const wie = Math.min(n, alle.length), vragen = Array.from({ length: wie }, (_, p) => alle.filter((_, q) => q % wie === p));
    S.round = { turn: 0, step: 0, start, docs, vragen, nr: 0, lezer: null, kies: null, draft: [''], vier: [] };
    schandVraag(S.round);
    S.screen = 'turn';
  },
  views: {
    turn() {
      const r = S.round, n = schandNu(r).length;
      return passTo(schandWie(r), 'Geef de gsm aan', 'vul', 'Begin', `<p>${n === 1 ? 'Je mag één woord geven.' : `Je mag ${n} woorden geven.`} Je zult er spijt van krijgen, maar pas later.</p>`);
    },
    vul() {
      const r = S.round, q = schandNu(r), [titel, tip] = SCHAND_WOORD[q[r.step][1]], eigen = !!r.draft[0].trim(), last = r.step + 1 === q.length;
      return `<div class="stage" style="flex:1"><div class="in schand-vul"><p>${q.length > 1 ? `Woord ${r.step + 1} van ${q.length}` : 'Jouw woord'}</p><h1 class="erger-kop" tabindex="-1">${titel}</h1>
<ul class="hints">${r.vier.map((w, i) => `<li><button class="aan" data-a="mark" data-v="${i}" aria-pressed="${!eigen && r.kies === i}">${esc(w)}</button></li>`).join('')}</ul>
<div class="write"><input id="w-0" data-w="0" value="${esc(r.draft[0])}" maxlength="40" autocomplete="off" enterkeyhint="done" aria-label="Zelf iets verzinnen" placeholder="Of verzin zelf iets"><p>${tip}</p></div></div></div>
${dock(go('ok', last ? 'Klaar, geef door' : 'Volgende woord'), link('ander', 'Andere voorstellen') + LEAVE)}`;
    },
    lezer() {
      const r = S.round, d = SCHANDALEN[r.docs[r.nr].i], p = byId(r.lezer);
      return `<div class="stage solo"><div class="in"><p>Er is een ${d[0].toLowerCase()} uitgelekt</p><h1 class="fit" style="--n:${longest(nameOf(p))}" tabindex="-1">${esc(nameOf(p))} <small>leest voor</small></h1><p>Traag, plechtig en zonder lachen. Lach je toch, geef de gsm dan door.</p>${fig(p)}</div></div>
${dock(go('lees', 'Open het document'), link('iemand', 'Iemand anders') + LEAVE)}`;
    },
    blad() {
      const r = S.round, doc = r.docs[r.nr], [soort, titel, tekst] = SCHANDALEN[doc.i], last = r.nr + 1 === r.docs.length;
      return `<div class="stage"><div class="in"><p>${soort}</p><h1 class="schand-titel" style="--n:${longest(schandVul(doc, titel, false))}" tabindex="-1">${schandVul(doc, titel, false)}</h1></div></div>
<div class="body"><div class="in schand-blad">${tekst.map(p => `<p>${schandVul(doc, p)}</p>`).join('')}<span class="schand-stempel" aria-hidden="true">Geheim</span></div></div>
${dock(go('daders', 'Wie leverde wat?'), last ? '' : link('verder', 'Volgend document'))}`;
    },
    daders() {
      const r = S.round, doc = r.docs[r.nr], last = r.nr + 1 === r.docs.length;
      return `<div class="stage"><div class="in"><h1 tabindex="-1">De schuldigen</h1><p>${schandVul(doc, SCHANDALEN[doc.i][1], false)}</p></div></div>
<div class="body"><div class="in"><ol class="rows">${Object.entries(doc.woorden).map(([k, w]) => `<li>${fig({ id: w.id })}<b>${esc(w.t)}<small>${esc(w.by)}, ${SCHAND_WOORD[k][0].toLowerCase()}</small></b></li>`).join('')}</ol></div></div>
${dock(go(last ? 'start' : 'verder', last ? 'Nog een keer' : 'Volgend document'), link('lees', 'Lees opnieuw') + (last ? link('home', 'Spelers en instellingen') : ''))}`;
    }
  },
  actions: {
    vul() { S.screen = 'vul'; },
    mark(v) { const r = S.round; r.kies = +v; r.draft = ['']; },
    ander() { const r = S.round; r.vier = schandVier(r, schandNu(r)[r.step]); r.kies = null; },
    ok() {
      const r = S.round, [j, k] = schandNu(r)[r.step], t = schandNet(r.draft[0]) || r.vier[r.kies], p = schandWie(r);
      if (!t) return tell('Nog geen woord', 'Tik een voorstel aan of typ zelf iets.');
      r.docs[j].woorden[k] = { t, id: p.id, by: nameOf(p) };
      if (++r.step >= schandNu(r).length) { r.step = 0; r.turn++; if (r.turn >= r.vragen.length) { r.turn = 0; r.nr = 0; this.iemand(); S.screen = 'lezer'; return; } S.screen = 'turn'; }
      schandVraag(r);
    },
    iemand() { const r = S.round, o = S.players.filter(p => p.id !== r.lezer); r.lezer = o[rnd(o.length)].id; },
    lees() { S.screen = 'blad'; },
    daders() { S.screen = 'daders'; },
    verder() { S.round.nr++; this.iemand(); S.screen = 'lezer'; }
  }
});
// Typ je zelf iets, dan vervalt het voorstel dat je aantikte.
app.addEventListener('input', () => { if (S.game === 'schandaal' && S.screen === 'vul') app.querySelectorAll('.schand-vul .aan').forEach(b => b.setAttribute('aria-pressed', false)); });
