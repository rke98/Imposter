// Groepsopdrachten: een stapel uitdagingen die de groep samen doet.
ART.opdracht = '<g transform="translate(-8 14) scale(.94)">' + shape('M52 118 84 104 104 178 100 204 66 204z', K) + shape('M70 120 86 113 92 134 74 142z', '#5a534c')
  + shape('M24 88 62 68 80 126 40 138 20 118z', '#e3122c') + shape('M40 138 80 126 72 100 24 118z', '#a50a20')
  + shape('M58 68 140 4 172 120 78 130z', '#fff') + shape('M78 130 172 120 158 68 68 100z', '#d8d2cc')
  + shape('M140 4 156 2 190 116 172 122z', K) + shape('M58 68 68 60 90 129 78 130z', K)
  + shape('M172 26 198 6 200 22 178 40zM184 58 206 54 206 70 188 72zM192 92 206 98 204 112 194 106z', '#e3122c')
  + shape('M94 66 104 58 112 90 103 93zM106 102 116 99 119 111 109 113z', '#e3122c') + '</g>';

// Eén opdracht per regel: plaats, wie, hoe gek, klok, titel | uitleg.
// Plaats: a = overal, t = thuis, c = op café, b = onderweg of buiten. Wie: g = groep, 1 = gelote speler, 2 = geloot duo.
// r = rustig, k = gek. Klok in seconden: 60 = binnen de tijd, -60 = zolang volhouden, 0 = geen klok. X en Y worden namen.
const OPDRACHTEN = `
a g r 60 Noem samen dertig dieren | Om beurt één dier. Een dier dat al gezegd is, telt niet.
a g r 0 Zoek drie dingen die jullie allemaal gemeen hebben | “We ademen” telt niet. Hoe vreemder, hoe beter.
a g r 0 Zoek uit wie het eerst jarig is, zonder te praten | Vingers en gebaren mogen. Daarna zeg je hardop of het klopt.
a g r -30 Wees dertig seconden muisstil | Lachen, zuchten en giechelen tellen als lawaai.
a g r 0 Tel samen tot vijftien, zonder iets af te spreken | Iedereen mag het volgende getal zeggen. Zeggen twee mensen het tegelijk, dan begin je opnieuw. Je hebt vijf pogingen.
a g r 0 Vertel samen een verhaal, elk één woord | Ga de kring rond tot het verhaal echt af is. Het moet over iemand uit de groep gaan.
a g r 0 Bedenk een geheime groet | Minstens drie bewegingen. Hij telt pas als iedereen hem foutloos kan.
a g r 0 Kies een liedje dat vanaf nu van jullie is | Iedereen moet akkoord zijn. Neurie het om het te bezegelen.
a g r 60 Noem tien liedjes met een kleur in de titel of de tekst | Een stukje zingen mag, en is zelfs beter.
a 1 r 0 X, vertel iets dat niemand hier van je weet | Klein mag ook. Wist iemand het al, dan zoek je iets anders.
a 1 r 0 X, raad wat iedereen vanochtend at | Eén keer juist is genoeg. “Niets” is ook een antwoord.
a 1 r 30 X, noem tien dingen die je nu kunt zien en die rond zijn | Een neus is twijfelachtig. De groep beslist.
a 1 r 0 X, geef iedereen een compliment van precies drie woorden | Kijk iedereen in de ogen, en meen het.
a 1 r 0 X, sluit je ogen en beschrijf wat iemand hier aanheeft | De groep kiest wie. Drie juiste dingen is genoeg.
a 1 r 60 X, laat ons een film raden zonder te praten | Wijzen naar dingen mag. Geluid maken niet.
a 2 r 0 X en Y, zeg op drie hetzelfde woord | Tel af en zeg elk een woord. Niet hetzelfde? Probeer opnieuw, hoogstens zeven keer.
a 2 r 0 X en Y, vertel hoe jullie elkaar leerden kennen | Om beurt één zin. Spreken jullie elkaar tegen, dan wordt het pas goed.
a 2 r -60 X en Y, praat een minuut zonder “ja” of “nee” | De anderen stellen de vragen, zo gemeen als ze willen.
a 2 r -30 X en Y, kijk elkaar aan zonder te lachen | Dertig seconden. De rest mag geluiden maken.
a 2 r 0 X en Y, zoek iets waar jullie het nooit over eens zullen worden | Ananas op pizza is te makkelijk.
a g k 0 Zing samen een refrein in een taal die niemand spreekt | Kies een liedje dat iedereen kent. Wie per ongeluk een echt woord zingt, begint opnieuw.
a g k -60 Praat een minuut lang alleen in vragen | Zou dat lukken? Waarom niet? Wie begint er?
a g k 0 Doe samen een onweer na | Van de eerste druppel tot de laatste. Vingers, handen, keel, alles mag.
a g k 0 Maak een foto als een band die net ruzie had | Niemand kijkt naar dezelfde kant. Bedenk er meteen de naam van de band bij.
a g k 120 Beslis samen: is soep een drankje? | Wie wil, pleit één keer. Stem voor de tijd om is. De uitslag geldt voor altijd.
a g k 0 Zing voor een voorwerp dat vandaag jarig is | Kies samen welk. Geef het een naam, een leeftijd en een welgemeende wens.
a g k -60 Klink een minuut lang als tovenaars | Ook wie gewoon een glas water wil, vraagt dat plechtig.
a g k 0 Doe drie keer een wave, en dan achterstevoren | Zonder haperen, en met geluid.
a g k 0 Bedenk een ramp en red de wereld in vijf zinnen | Iedereen speelt mee en iemand offert zich op.
a 1 k 60 X, verkoop ons iets dat je nu kunt aanraken | Het is het beste ding ter wereld. Gelukt als iemand het wil kopen voor de tijd om is.
a 1 k 0 X, doe iemand van ons na | Zeg niet wie en houd het lief. Gelukt als de anderen het raden.
a 1 k -60 X, vertel een minuut over jezelf zonder “ik” | Ook “mij”, “me” en “mijn” zijn verboden.
a 1 k 0 X, vertel wat je gisteren deed als een filmtrailer | Met zware stem en veel te lange stiltes.
a 1 k 0 X, kondig iemand van ons aan als een bokskampioen | Met bijnaam, gevreesde specialiteit en een lange laatste klinker.
a 1 k 60 X, leg uit waarom de maan van kaas is | Met een stalen gezicht. Wij stellen de moeilijke vragen.
a 2 k 60 X en Y, jullie zien elkaar terug na twintig jaar | Speel de scène op de luchthaven. Tranen zijn welkom.
a 2 k 0 X en Y, zing een reclameliedje voor kraanwater | Vier regels, en een slagzin die blijft hangen.
a 2 k 0 X, jij bent de stem van Y | Y beweegt alleen de lippen. Wij stellen drie vragen, X antwoordt.
a 2 k -60 X en Y, zeg een minuut lang alles tegelijk | Traag praten helpt. Wij stellen de vragen.
a 2 k 60 X en Y, bel elkaar en bestel iets onmogelijks | Zonder echte gsm. De een belt, de ander werkt al dertig jaar bij de klantendienst.
t g r 0 Bouw een toren van tien dingen uit deze kamer | Niets breekbaars en niets zwaars. Hij moet tien tellen blijven staan.
t g r 120 Zoek elk een voorwerp met een verhaal | Twee minuten om het te halen, daarna vertelt iedereen het kort.
t g r 60 Ruim samen deze kamer op | Eén minuut, iedereen tegelijk. Wie hier woont, geeft het eindoordeel.
t g r 0 Vouw een vliegtuigje dat de hele kamer over vliegt | Oud papier genoeg. Jullie krijgen vijf vluchten.
t g r 0 Dek de tafel alsof er een koning komt eten | Met wat er in huis is. Gevouwen servetten maken het af.
t g r 0 Maak een filmposter na met spullen uit huis | Neem er een foto van. Gelukt als je de film echt herkent.
t 1 r 0 X, herken drie dingen met je ogen dicht | De anderen leggen ze in je handen. Zacht en ongevaarlijk graag.
t 1 r 60 X, zoek iets in huis dat ouder is dan jij | Binnen een minuut terug, met bewijs of een goed verhaal.
t 1 r 0 X, mik een prop papier in een kom | Op drie grote stappen afstand. Drie rake worpen op tien is genoeg.
t 1 r 0 X, raad welk voorwerp er weg is | Kijk goed rond en draai je om. Wij verstoppen één ding dat hier nu te zien is.
t 2 r 0 X en Y, draag een kussen naar de andere kant van de kamer | Zonder handen, met het kussen tussen jullie in. Valt het, dan begin je opnieuw.
t 2 r 120 X en Y, maak samen een hapje van drie dingen uit de keuken | Vraag eerst wie iets niet mag eten. Gelukt als iemand er spontaan een tweede wil.
t 2 r 0 X en Y, gooi een kussen tien keer heen en weer | Zet bij elke worp een klein stapje achteruit. Pas op voor de lamp.
t g k 0 Houd een modeshow met wat voor het grijpen ligt | Een deken, een vergiet, een theemuts. Iemand geeft bloedernstig commentaar.
t g k 60 Dans een minuut zonder muziek | Iedereen hoort een ander liedje in het hoofd. Stoppen mag niet, ook niet van schaamte.
t g k 0 Beeld samen een beroemd gebouw uit | Iedereen is er een stuk van. Maak een foto als bewijs.
t g k 0 Word samen een machine | De eerste maakt één beweging en één geluid, de volgende haakt in. Bedenk daarna wat ze maakt.
t g k 0 Loop een polonaise door drie kamers, op kousenvoeten | Fluisterend gezongen, want de buren slapen. Of doen alsof.
t g k 0 Speel een bekende filmscène zonder geluid | Speel ze daarna opnieuw, maar nu met de verkeerde stemmen.
t 1 k 0 X, kom opnieuw binnen als wereldster | Wij zijn het publiek. We hebben hier uren voor in de rij gestaan.
t 1 k -60 X, doe een minuut lang alles in slow motion | Blijf gewoon meedoen. Ook knipperen gaat traag.
t 1 k 0 X, gids ons door deze kamer alsof het een museum is | Drie topstukken, met jaartal, kunstenaar en een roddel.
t 1 k 60 X, beeld vijf huishoudtoestellen uit | Geluid mag. Wij moeten ze alle vijf raden binnen een minuut.
t 2 k -60 X en Y, wees elkaars spiegel | Traag bewegen. Wij kijken wie er het eerst naast zit.
t 2 k 0 X en Y, presenteer een kookprogramma zonder eten | Tot en met het proeven. Er gaat iets mis in de oven.
t 2 k 0 X en Y, wissel een trui, een jas of een sok | Tot het einde van de avond. Doe daarna elkaars typische houding na.
c g r 0 Bouw een kasteel op tafel | Viltjes, servetten, wat er maar ligt. Drie verdiepingen, en niemand blaast.
c g r 0 Open samen een denkbeeldig café | Kies de naam, de specialiteit van het huis en de enige huisregel.
c g r 60 Noem twintig dingen die je kunt drinken | Om beurt. Water met en zonder bubbels is één drankje.
c g r 0 Raad van je linkerbuur het lievelingsdrankje | Ga de tafel rond en doe elk één gok. De helft juist is genoeg.
c g r -60 Fluister een minuut lang | Alsof jullie samen een verrassing voorbereiden. Doe dat gerust echt.
c g r 0 Maak een portret met wat er op tafel ligt | Kies iemand uit de groep als model. Gelukt als het model zichzelf herkent.
c g r 0 Kies een tafelregel voor de rest van de avond | Bijvoorbeeld: niemand zegt nog “eigenlijk”. Wie de regel breekt, vertelt een mop.
c g r 0 Zeg “gezondheid” in vijf talen | Een taal verzinnen telt niet. Met een glas water klink je even goed.
c 1 r 0 X, schuif een viltje tot vlak bij de tafelrand | Drie pogingen. Een duim van de rand is raak, eraf is eraf.
c 1 r 0 X, onthoud wat er op tafel ligt | Kijk tien tellen en doe je ogen dicht. Zeven juiste dingen is genoeg.
c 1 r 30 X, noem vier liedjes met een voornaam erin | Wij tellen mee. Neuriën zonder titel telt voor de helft.
c 1 r 0 X, vouw een dier uit een servet | Zeg niet welk. Gelukt als iemand het raadt binnen drie pogingen.
c 1 r 0 X, vertel over je leukste avond op café ooit | Zit er iemand van ons in het verhaal, dan is dat mooi meegenomen.
c 2 r 0 X en Y, speel blad, steen, schaar en speel gelijk | Twee keer gelijk in vijf beurten. Niets afspreken, alleen elkaar aanvoelen.
c 2 r 0 X en Y, bouw om beurt een stapel van tien | Muntjes, viltjes of suikerzakjes. Valt hij, dan mag je één keer opnieuw beginnen.
c 2 r 60 X en Y, zoek vijf dingen die jullie allebei graag eten | “Chocolade” telt maar één keer, in welke vorm ook.
c 2 r 0 X en Y, spreek een zin uit, elk om beurt een lettergreep | Minstens twaalf lettergrepen, en hij moet ergens op slaan.
c g k 0 Zing een refrein als een koor van muizen | Zo hoog en zo zacht mogelijk. De tafel naast jullie mag niets merken.
c g k 0 Maak een foto als een deftig schilderij | Kin omhoog, blik op oneindig. Lacht er iemand, dan moet het opnieuw.
c g k -60 Doe een minuut lang alles met je verkeerde hand | Drinken, zwaaien, op de gsm kijken. Vergeet je het, dan is het mislukt.
c g k 0 Proef water als echte wijnkenners | Kijk, ruik, slurp en zoek de woorden. Iemand proeft duidelijk een vleugje leiding.
c g k 0 Dans zittend, een heel refrein lang | Zonder muziek, alleen met schouders en wenkbrauwen. Stop allemaal tegelijk.
c g k 120 Vertel het levensverhaal van een lepel | Om beurt een hoofdstuk. Er zit een grote liefde in, en een vaatwasser.
c g k 0 Plan als geheim agenten de overval op een taart | Codenamen zijn verplicht. Fluister, want de taart luistert mee.
c 1 k 0 X, houd een bedankspeech voor je glas | Bedank ook de tafel, de ober en iemand die je vergeten was.
c 1 k 60 X, geef het weerbericht van deze tafel | Waar is het zonnig, en boven wie hangt er mist?
c 1 k 0 X, vertel een mop | Lacht er niemand, dan is het mislukt. Medelijden telt als lachen.
c 1 k -60 X, houd een minuut lang een stalen gezicht | Wij mogen alles proberen, behalve aanraken en roepen.
c 1 k 0 X, bestel een drankje als iemand uit 1850 | Bij ons, niet aan de bar. Wij spelen de verbaasde herbergier.
c 2 k 60 X en Y, maak ruzie met alleen groenten en fruit | “Prei!” “Ach, courgette.” Het moet wel weer goedkomen voor de tijd om is.
c 2 k 0 X en Y, beeld samen één dier uit zonder op te staan | Gelukt als wij het raden. Een slang is te makkelijk.
c 2 k 0 X en Y, breng de toost van de eeuw uit | Om beurt één woord. Iedereen aan tafel komt erin voor.
b g r 0 Zoek iets in elke kleur van de regenboog | Een voorbijrijdende auto telt. Een regenboog telt voor alles tegelijk.
b g r 60 Noem vijftien dingen die je nu ziet en nooit eerder opmerkte | Om beurt. Kijk ook eens omhoog.
b g r -30 Luister een halve minuut, en noem dan vijf geluiden | Elkaars maag telt mee.
b g r 0 Zoek een steentje en neem het op in de groep | Geef het een naam, een karakter en een plaats om te slapen.
b g r 0 Verzin de legende van deze plek | Wat gebeurde hier driehonderd jaar geleden? Iedereen voegt een zin toe.
b g r 0 Raad hoeveel stappen het is tot iets dat je ziet | Iedereen gokt, één iemand stapt. Zit er een gok hoogstens vijf naast, dan is het gelukt.
b g r 0 Maak een foto van jullie schaduwen | Straatlicht of zonlicht, allebei goed. Samen vormen ze één monster.
b 1 r 0 X, wijs het noorden aan | Zonder hulp. Wij controleren het daarna met een kaart of kompas.
b 1 r 60 X, vind iets dat begint met de eerste letter van je naam | Je moet het kunnen aanwijzen. Bijvoeglijke naamwoorden zijn vals spel.
b 1 r 0 X, zeg hoe laat het is zonder te kijken | Een kwartier ernaast mag. Een uur ernaast is ook een antwoord.
b 1 r -30 X, sta een halve minuut op één been | De anderen vertellen ondertussen iets spannends.
b 2 r 0 X en Y, vind twee dingen die op elkaar lijken als een tweeling | Blaadjes, stenen, auto’s. Wij zoeken het verschil.
b 2 r 0 X, sluit je ogen en laat Y je leiden | Arm in arm, tien rustige stappen, ver van het verkeer. Raad daarna waar je staat.
b 2 r 0 X en Y, zoek iets dat perfect bij iemand van ons past | Een boom, een bankje, een duif. Leg lief uit waarom.
b 2 r 60 X en Y, noem tien dingen die in een rugzak horen | Om beurt, en de een mag niet twijfelen aan de keuze van de ander.
b g k 0 Maak de poster van jullie eigen film | Eén foto, niemand kijkt in de lens. Bedenk de titel en de slagzin erbij.
b g k 0 Loop twintig stappen als een groep pinguïns | Dicht bij elkaar, want het is koud. Het ei mag niet vallen.
b g k 0 Begroet iets groens als een oude vriend | Een boom, een struik, desnoods een vuilnisbak. Vraag hoe het met de familie gaat.
b g k 0 Verzin een lied over wat jullie nu zien | Vier regels die rijmen. Zing het twee keer, de tweede keer met overtuiging.
b g k -60 Jullie zijn toeristen van een andere planeet | Een minuut lang is alles hier nieuw. Vooral verkeersborden zijn een raadsel.
b g k 0 Vorm met z’n allen één letter | Neem een foto. Gelukt als iemand de letter meteen leest.
b 1 k 0 X, vertel een natuurdocumentaire over ons | Zacht en vol bewondering. Wij gedragen ons als wilde dieren.
b 1 k 0 X, loop tien stappen alsof dit een catwalk is | Met draai en blik. Wij zijn de fotografen.
b 1 k 0 X, wees onze gids | Drie gewone dingen, drie belachelijke verhalen. Fooi is niet verplicht.
b 1 k 60 X, laat ons raden welk voertuig je bent | Drie voertuigen binnen een minuut, met geluid en richtingaanwijzer.
b 2 k 0 X en Y, houd een spurt in slow motion | Tien stappen. Wij geven commentaar, en de foto van de aankomst beslist.
b 2 k 0 X en Y, word een standbeeld | Met een titel, een jaartal en de reden waarom het hier staat.
b 2 k 0 X en Y, loop tien stappen als één persoon met vier benen | Zij aan zij, zonder te tellen. Daarna een buiging, ook samen.
tb g k 0 Maak een foto waarop iedereen zweeft | Spring allemaal tegelijk en druk af op het hoogste punt. Tien pogingen.
tb g k 0 Dans samen één grote wals | Iedereen houdt iemand vast. Minstens één volledige draai, zonder iets te raken.
`.trim().split('\n').map(l => {
  const [, where, who, mad, sec, title, more] = l.match(/^(\w+) (\w) (\w) (-?\d+) (.+?) \| (.+)$/);
  return { where, who, mad: mad === 'k', sec: +sec, title, more };
});
// Kleine straffen. Met X voor een gelote speler of duo, anders voor de hele groep.
const OPD_STRAF = {
  g: ['Klop jezelf op de schouder en zeg: “Volgende keer beter.”', 'Zucht samen één keer heel diep, op drie.', 'Iedereen geeft de linkerbuur een hand en zegt sorry.', 'Applaudisseer een halve minuut voor jullie eigen moed.', 'Zeg samen het alfabet op, elk om beurt een letter.',
    'Neem allemaal een denkbeeldig slokje thee, met de pink omhoog.', 'Doe samen één kniebuiging, of kijk alsof je er een doet.', 'Buig diep voor de opdracht. Ze was te sterk.', 'Neurie samen een treurig deuntje van tien tellen.', 'Iedereen geeft een excuus. Het beste excuus geldt voor de hele groep.'],
  1: ['X zegt tot de volgende opdracht “kapitein” tegen iedereen.', 'X is tot de volgende opdracht de persoonlijke assistent van iedereen.', 'X praat één opdracht lang als een robot.', 'X vertelt een mop. Ook een slechte telt.', 'X geeft iedereen een high five en zegt telkens “dank je, trainer”.',
    'X neuriet een liedje tot iemand het raadt.', 'X spelt de eigen naam achterstevoren.', 'X doet tien tellen lang een kip na. In stilte.', 'X noemt vijf dingen die vandaag wel gelukt zijn.', 'X krijgt tien tellen lang medelijden van de hele groep.'],
  2: ['X en Y geven elkaar plechtig een hand, tien tellen lang.', 'X en Y geven elkaar de schuld, elk in één zin.', 'X en Y zeggen samen, exact tegelijk: “Wij hebben dit onderschat.”', 'X en Y buigen naar het publiek, alsof het zo bedoeld was.', 'X en Y geven elkaar een compliment dat niets met de opdracht te maken heeft.',
    'X en Y zijn tot de volgende opdracht elkaars advocaat.', 'X en Y zingen samen één regel uit een droevig lied.', 'X en Y bedenken een beter einde voor wat net gebeurde.']
};
const OPD_WAAR = { t: 'Thuis', c: 'Op café', b: 'Onderweg of buiten' };
// Titel voor de groep, van slecht naar perfect
const OPD_TITEL = [
  ['Dappere Brokkenmakers', 'Meesters van Bijna', 'De Mooie Mislukking'],
  ['De Half Geslaagden', 'Vrienden met Potentieel', 'De Aanhouders'],
  ['De Doorzetters', 'De Betrouwbare Bende', 'Kampioenen van de Tafel'],
  ['De Onstuitbaren', 'Het Droomteam', 'De Helden van Vanavond'],
  ['De Onverslaanbaren', 'Levende Legendes', 'De Perfecte Bende']
];
const OPD_SLOT = ['Er is veel geprobeerd, en dat is het mooiste wat er is.', 'Een deel lukte. Over de rest vertellen jullie morgen.', 'Meer gelukt dan mislukt. Daar mag op geklonken worden, met wat dan ook.', 'Bijna alles gelukt. Jullie zijn gevaarlijk goed samen.', 'Alles gelukt. Niemand kan jullie nog tegenhouden.'];
const opdSnips = () => `<svg class="opd-snips" viewBox="0 0 300 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => {
  const x = (i * 47) % 300, y = (i * 31) % 96, c = ['#e3122c', K, '#fff', '#2f6bff'][i % 4];
  return `<g transform="translate(${x} ${y}) rotate(${i * 53})">${shape(i % 3 ? 'M-6-3 5-4 6 3-5 4z' : 'M0-6 6 5-6 4z', c, `style="animation-delay:-${(i * 7 % 20) / 10}s"`)}</g>`;
}).join('')}</svg>`;

// Wie het minst aan de beurt was, wordt eerst geloot; zo komt iedereen even vaak aan bod.
function opdDraw(r, n) {
  const pool = shuffle(S.players.map(p => p.id)).sort((a, b) => (r.turns[a] || 0) - (r.turns[b] || 0) || r.last.includes(a) - r.last.includes(b));
  return pool.slice(0, n);
}
function opdDeal(r) {
  const at = OPDRACHTEN.filter(o => (o.where === 'a' || o.where.includes(r.where)) && (r.mad || !o.mad) && !r.seen.includes(o.title));
  // Vaste afwisseling: groep, speler, groep, duo. Met "gek" is een op de vier toch rustig, om op adem te komen.
  const who = ['g', '1', 'g', '2'][r.step % 4], mad = r.mad && r.step % 4 !== 2;
  const right = [at.filter(o => o.who === who && o.mad === mad), at.filter(o => o.who === who), at].find(l => l.length);
  const o = right ? fresh(right, o => o.title) : fresh(OPDRACHTEN.filter(o => o.where === 'a' && (r.mad || !o.mad)), o => o.title);
  r.seen.push(o.title);
  Object.assign(r, { title: o.title, more: o.more, sec: o.sec, ids: opdDraw(r, { g: 0, 1: 1, 2: 2 }[o.who]), again: false, penalty: null, timer: null });
}
// Zet de namen in een zin. Alleen de losse hoofdletters X en Y worden vervangen.
const opdFill = (t, ids) => t.replace(/\b[XY]\b/g, c => ids[c === 'X' ? 0 : 1] ? nm(ids[c === 'X' ? 0 : 1]) : c);
const opdText = (r, t = r.title) => opdFill(t, r.ids);
const opdFigs = r => r.ids.length ? `<div class="duo">${r.ids.map(id => fig(byId(id))).join('')}</div>` : crowd();
const opdTime = r => Math.abs(r.sec) < 60 ? Math.abs(r.sec) + ' seconden' : Math.abs(r.sec) === 60 ? 'één minuut' : Math.abs(r.sec) / 60 + ' minuten';
const opdHead = r => `<p>Opdracht ${r.step + 1} van ${r.total}${r.again ? ', herkansing' : ''}</p>`;
const opdPair = (no = 'Mislukt') => `<div class="dock opd-dock"><div class="in pair"><button class="go" data-a="ok">Gelukt</button><button class="go skip" data-a="fail">${no}</button></div><div class="in"><p>`;

GAMES.push({
  id: 'opdracht', group: 'beleven', name: 'Groepsopdrachten', min: 2, time: '15 tot 30 minuten',
  pitch: 'Voer samen gekke en lieve opdrachten uit. Lukt het jullie?',
  steps: [
    ['Kies waar jullie zijn', 'Thuis, op café of onderweg: de app kiest opdrachten die daar kunnen. Je kiest ook hoe gek het mag worden.'],
    ['Lees de opdracht voor', 'Soms doet de hele groep mee, soms loot de app een speler of een duo. Iedereen komt ongeveer even vaak aan de beurt.'],
    ['Doe het gewoon', 'Staat er een klok bij, start die dan pas als iedereen klaar is. Voor foto’s neem je het best een andere gsm.'],
    ['Gelukt of mislukt?', 'De groep beslist. Bij mislukt krijg je één herkansing, of een kleine straf waar niemand pijn van heeft.'],
    ['Geen zin?', 'Een andere opdracht nemen mag altijd, zonder uitleg en zonder straf.']
  ],
  points: 'Jullie spelen samen: elke gelukte opdracht is 1 punt voor de groep. Op het einde krijgen jullie een titel.',
  defaults: { where: 't', mad: true, n: 10 },
  options: () => choice('Waar zijn jullie?', 'where', Object.entries(OPD_WAAR), opt().where === 'b' ? 'Wie rijdt, houdt de ogen op de weg en doet niet mee. Zijn jullie buiten, blijf dan uit de buurt van het verkeer.' : opt().where === 'c' ? 'Alles kan aan tafel, zonder iemand anders te storen.' : '')
    + choice('Hoe gek mag het?', 'mad', [[false, 'Rustig'], [true, 'Gek']], opt().mad ? 'Zingen, acteren en jezelf belachelijk maken horen erbij.' : 'Praten, zoeken en bouwen. Niemand hoeft op te treden.')
    + choice('Hoeveel opdrachten?', 'n', [[5], [10], [15]]),
  start() {
    S.round = { step: 0, turn: 0, total: opt().n, where: opt().where, mad: opt().mad, turns: {}, last: [], seen: [], log: [] };
    opdDeal(S.round); S.screen = 'task';
  },
  timeUp() { S.screen = 'judge'; },
  views: {
    task() {
      const r = S.round, swap = link('swap', 'Andere opdracht'), t = opdText(r);
      return `<div class="stage solo"><div class="in">${opdHead(r)}<h1 class="question long" style="--n:${longest(t)}" tabindex="-1">${esc(t)}</h1><p>${esc(opdText(r, r.more))}</p>${r.sec ? `<p><b>${r.sec < 0 ? 'Houd het' : 'Jullie hebben'} ${opdTime(r)}${r.sec < 0 ? ' vol' : ''}.</b></p>` : ''}${opdFigs(r)}</div></div>
${r.sec ? dock(go('play', 'Start de klok'), swap + LEAVE).replace('dock', 'dock opd-dock') : opdPair() + swap + LEAVE + '</p></div></div>'}`;
    },
    play() {
      const r = S.round, t = opdText(r);
      if (!r.timer.end) return `<div class="stage solo mid"><div class="in"><h1 tabindex="-1">Pauze</h1>${clock()}<p>De klok staat stil.</p></div></div>${dock(go('run', 'Verder spelen'), LEAVE)}`;
      return `<div class="stage solo mid opd-play"><div class="in">${clock()}<h1 tabindex="-1">${esc(t)}</h1><p>${esc(opdText(r, r.more))}</p>${r.sec < 0 ? '<p><b>Houd vol tot de klok op nul staat.</b></p>' : ''}</div></div>
${r.sec < 0 ? dock(go('fail', 'Het liep mis'), link('pause', 'Pauze')) : opdPair() + link('pause', 'Pauze') + '</p></div></div>'}`;
    },
    judge() {
      const r = S.round;
      return `<div class="stage solo"><div class="in">${opdHead(r)}<h1 tabindex="-1">${r.sec < 0 ? 'Volgehouden?' : 'De tijd is om!'}</h1><p>${esc(opdText(r))}${/[.?!]$/.test(r.title) ? '' : '.'}</p><p><b>${r.sec < 0 ? 'Wees eerlijk tegen elkaar.' : 'Is het gelukt? De groep beslist.'}</b></p>${opdFigs(r)}</div></div>
${opdPair() + LEAVE}</p></div></div>`;
    },
    failed() {
      const r = S.round;
      return `<div class="stage solo"><div class="in"><p>${r.again ? 'Ook de herkansing liep mis' : 'Mislukt, en dat is geen ramp'}</p><h1 class="question long" style="--n:${longest(opdText(r, r.penalty))}" tabindex="-1">${esc(opdText(r, r.penalty))}</h1>${opdFigs(r)}</div></div>
${dock(go('next', r.step + 1 === r.total ? 'Naar het einde' : 'Volgende opdracht'), (r.again ? '' : link('retry', 'Herkansing')) + link('other', 'Andere straf') + (r.again ? LEAVE : ''))}`;
    },
    final() {
      const r = S.round, won = r.log.filter(l => l.ok), lost = r.log.filter(l => !l.ok), share = won.length / r.total;
      const rows = l => `<ul class="opd-log">${l.map(o => `<li><b>${esc(o.text)}</b>${o.again ? '<small>In de herkansing</small>' : ''}</li>`).join('')}</ul>`;
      return `<div class="stage opd-end">${opdSnips()}<div class="in" style="text-align:center"><p style="margin-inline:auto">Vanaf nu heten jullie</p><h1 class="question" style="--n:${longest(r.name)}" tabindex="-1">${r.name}</h1><p style="margin-inline:auto"><b>${won.length} van de ${r.total} gelukt.</b> ${OPD_SLOT[r.level]}</p>${crowd()}</div></div>
<div class="body"><div class="in">${won.length ? `<section><h2>Dit is gelukt</h2>${rows(won)}</section>` : ''}${lost.length ? `<section><h2>Dit was te moeilijk</h2>${rows(lost)}</section>` : ''}</div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { opdDeal(S.round); S.round.turn++; },
    play() { S.round.timer = { left: Math.abs(S.round.sec), end: null }; runClock(); S.screen = 'play'; },
    ok() { stopClock(); beep(880, 160); this.log(true); },
    fail() { stopClock(); beep(190, 260); this.other(); S.screen = 'failed'; },
    other() {
      const r = S.round, all = OPD_STRAF[r.ids.length || 'g'].filter(s => s !== r.penalty);
      r.penalty = fresh(all); r.turn++;
    },
    retry() { const r = S.round; r.again = true; r.timer = null; r.turn++; S.screen = 'task'; },
    next() { this.log(false); },
    log(ok) {
      const r = S.round;
      r.log.push({ text: opdText(r), ok, again: r.again });
      for (const id of r.ids) r.turns[id] = (r.turns[id] || 0) + 1;
      if (r.ids.length) r.last = r.ids;
      r.timer = null;
      if (++r.step < r.total) { opdDeal(r); S.screen = 'task'; return; }
      const share = r.log.filter(l => l.ok).length / r.total;
      r.level = share === 1 ? 4 : share >= .8 ? 3 : share > .5 ? 2 : share >= .3 ? 1 : 0;
      r.name = OPD_TITEL[r.level][rnd(3)];
      beep(990, 500); S.screen = 'final';
    }
  }
});
