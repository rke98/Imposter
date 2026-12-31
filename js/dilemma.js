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
const DIL_SOORT = [['alles', 'Alles door elkaar'], ['netjes', 'Alles behalve seks'], ['absurd', 'Absurd'], ['moreel', 'Gewetensvragen'], ['liefde', 'Liefde en seks'], ['smerig', 'Smerig']];
const DILEMMAS = {
  absurd: `Je zoekgeschiedenis wordt voorgelezen op je begrafenis|Je zoekgeschiedenis wordt voorgelezen op je huwelijk
Ondertitels die tonen wat je echt denkt|Een alarm dat afgaat als je liegt
Je baas leest al je berichten|Je moeder leest al je berichten
Elke vergadering in je zwembroek|Elke date in een skipak
Een applaus na elke stoelgang|Tromgeroffel telkens als je iets wilt zeggen
Je leven lang dronken overkomen|Je leven lang een kater hebben, zonder drank
Je grootste blunder als viral filmpje|Je grootste blunder als standbeeld in je gemeente
Een tatoeage van je ex|Een tatoeage van je baas
Elke ruzie verliezen, ook als je gelijk hebt|Elke ruzie winnen, maar iedereen blijft kwaad
Je lachen klinkt als een ezel|Je huilen klinkt als een ezel
Je ex als buur|Je ex als baas
Een jaar lang geen wenkbrauwen|Een jaar lang een pornosnor
Dronken een speech geven op een begrafenis|Nuchter naar een vrijgezellenfeest in Benidorm
Je schoonmoeder komt inwonen|Je beste vriend verhuist naar Australië
Naakt door je eigen straat|Naakt op de reünie van je oude klas
Al je rekeningen betaald, maar je draagt alleen crocs|Nooit meer crocs, maar je betaalt je leven lang af
Een butler die je veroordeelt|Een poetshulp die alles doorvertelt
Een uur vastzitten in een lift met je ex|Een uur vastzitten in een lift met diarree
Elke dag dezelfde dag opnieuw|Elke dag wakker worden in een andere stad
Stripper op je eigen huwelijk|Priester op dat van je ex
Je sterft op de grappigste manier ooit|Je sterft heel gewoon en niemand vertelt het na
Iedereen vergeet je naam|Iedereen onthoudt alles wat je ooit dronken zei
Een gps die zucht als je fout rijdt|Een weegschaal die hardop lacht
Een geniale uitvinding die een ander steelt|Een belachelijke uitvinding die jouw naam draagt
Je gedachten op luidspreker op een begrafenis|Je gedachten op luidspreker tijdens een sollicitatie
Bekend van één gênante hit|Onbekend met een meesterwerk
Je eigen begrafenis stiekem bijwonen|Je eigen geboorte moeten bekijken
Gratis drank voor het leven|Gratis taxi’s voor het leven
Elke foto van jou is mislukt|Elke foto van jou is stiekem genomen
Twee weken op cruise met je collega’s|Twee weken kamperen met je schoonfamilie
Een relatie met iemand zonder humor|Een relatie met iemand die denkt grappig te zijn
Een trouwfeest zonder drank|Een trouwfeest met negen speeches
Nooit meer alcohol|Nooit meer frieten, kaas en chocolade
De slechtste van een topploeg|De beste van een ploeg die altijd verliest
Je ouders vinden je op een datingapp|Jij vindt je ouders op een datingapp
Een dobbelsteen beslist met wie je trouwt|Je collega’s stemmen over je partner
Je leven lang karaoke voor elke maaltijd|Je leven lang een quiz voor elke wc-beurt
Voor altijd de leeftijd van nu|Honderd worden, maar vanaf nu elk jaar een gebrek erbij
Een zoemer bij elke fout die je maakt|Een lachband bij alles wat je zegt
Je stem voor altijd die van een smurf|Je gezicht voor altijd dat van een pasfoto
Elke ochtend begraven worden|Elke avond geboren worden
Een jaar lang alleen in rijm spreken|Een jaar lang alleen in vloeken spreken
Je doodsoorzaak wordt een spreekwoord|Je naam wordt een scheldwoord
Een tweeling die alles beter kan|Een tweeling die in jouw naam misdaden pleegt
Een maand als standbeeld op de markt|Een maand als mascotte van een braadworstmerk
Je leven verfilmd, met de slechtste acteur ooit|Je leven verfilmd, en jij speelt een bijrol
Alles wat je eet smaakt naar kip|Alles wat je drinkt is lauw
Je baas in badpak op elk scherm|Jij in badpak op elk scherm van je baas
Een week wonen in een meubelzaak|Een week wonen in een doodskistenwinkel
Je bent onzichtbaar, maar alleen naakt|Je kunt vliegen, maar niet sneller dan je stapt
Een grafsteen met een spelfout|Een geboortekaartje met een doodskop
Huilen bij elke reclame|Lachen bij elk overlijdensbericht
Een huisdier dat al je geheimen verklapt|Een plant die huilt als je weggaat
Elke deur opent op je vroegere klaslokaal|Elke droom gaat over je belastingaangifte
Je wordt gearresteerd op live televisie|Je wordt vrijgelaten en er komt niemand kijken
Je laatste woorden zijn “ik kan dat wel”|Je laatste woorden zijn “hou eens vast”
Een eigen talkshow waar niemand komt|Een eigen sekte waar iedereen blijft
Elke dag een klein leugentje van een ander geloven|Elke dag een groot geheim van jezelf vertellen
Je favoriete lied nooit meer horen|Je favoriete lied horen telkens als je plast
Een dag ruilen met een beul|Een dag ruilen met een veroordeelde
Je huis is een toeristische trekpleister|Je huis is een bekende plaats delict`,
  moreel: `Een onschuldige veroordelen|Tien schuldigen laten lopen
Je beste vriend vertellen dat hij bedrogen wordt|Zwijgen en het hem later horen ontdekken
Eén vriend redden|Vijf onbekenden redden
Een miljoen euro, maar een onbekende sterft|Niets, en je moet leven met wat je had kunnen doen
Je partner zit fout: je liegt voor de rechter|Je vertelt de waarheid en je partner gaat de cel in
Weten wanneer je sterft|Weten waaraan je sterft
Twintig jaar rijk en dan dood|Zestig jaar lang net niet rondkomen
Een moord plegen en nooit betrapt worden|Onschuldig vastzitten voor een moord
Je kind is briljant maar wreed|Je kind is goed maar mislukt in alles
Je herinneringen kwijt|Al wie je liefhebt vergeet jou
Een zwaargewonde inbreker laten liggen|Hem redden, en hij komt vrij
De hele waarheid over je familie kennen|In een gezellige leugen blijven leven
Je ouders in een rusthuis|Je ouders tien jaar bij jou in huis
Je droomjob bij een bedrijf dat je haat|Een saaie job bij een bedrijf dat goed doet
Eén keer straffeloos wraak nemen|Eén keer vergeven worden voor alles
Je beste vriend aangeven voor vluchtmisdrijf|Zwijgen, terwijl de familie blijft zoeken
Iedereen kent je geheimen|Jij kent die van iedereen
Een pil waardoor je nooit meer verdriet voelt|Een leven met alles erop en eraan
Je huis brandt: je hond redden|Je huis brandt: het levenswerk van je partner redden
Vijf jaar vroeger sterven|Vijf jaar van je jeugd verliezen
Geliefd om wie je niet bent|Gehaat om wie je wel bent
Je grootste vijand krijgt wat hij verdient|Jij krijgt wat jij verdient
Bekennen en alles verliezen|Zwijgen en een ander laten opdraaien
Iedereen even arm|De meesten rijk en een paar in de goot
Voor je land vechten|Vluchten en laf genoemd worden
Een vriend die alles over je doorvertelt|Een vriend die alles voor je verzwijgt, ook het ergste
Een gestolen erfstuk teruggeven|Het houden en zwijgen: niemand weet het
De dader van een ongeval zijn|De enige overlevende zijn
Je eerlijke mening kost je een vriendschap|Je zwijgt en je vriend trouwt met de verkeerde
Dokters mogen je laten gaan wanneer je wilt|Dokters moeten altijd alles proberen
Honderdduizend euro van een maffiabaas|Tienduizend euro schuld bij de bank
Een ander krijgt de eer voor jouw werk|Jij krijgt de eer voor het werk van een ander
Iemand ontslaan met drie kinderen|Iemand ontslaan die je beste vriend is
Je partner na de dood nog zien als hologram|Alle foto’s en berichten wissen en verdergaan
Een misdaad van je broer ontdekken en melden|Hem helpen ze te verbergen
Al je geld weggeven en gelukkig zijn|Schatrijk zijn en altijd wantrouwig
Voor altijd dertig, maar je overleeft iedereen|Gewoon oud worden, samen met de rest
De waarheid op je grafsteen|Een mooie leugen op je grafsteen
Een straf voor iets dat je deed en niemand weet|Je leven lang zwijgen en het blijven weten
Nooit meer liegen|Nooit meer weten wanneer iemand liegt
Eén kind redden uit een brandend huis|Een koffer met een geneesmiddel voor duizenden
Je broer verklikken voor een moord|Zijn onschuldige celgenoot laten boeten
Je partner is stervende en wil de waarheid|Je partner is stervende en je liegt voor de vrede
Een nier geven aan iemand die je haat|Toekijken hoe die persoon sterft
De moordenaar van je kind vergeven|Hem doden en ervoor boeten
Een dictator doden als baby|Hem laten opgroeien en hopen op beter
Je redt je partner en vijf anderen sterven|Je redt de vijf en je partner sterft
Eten wat je overleden medereiziger je nalaat|Zelf verhongeren in de sneeuw
Je ouders waren oorlogsmisdadigers en je zegt het|Je neemt het mee in je graf
Een vriend helpen sterven die erom smeekt|Weigeren, en blijven tot het vanzelf gebeurt
Je beste herinnering blijkt gelogen|Je slechtste herinnering blijkt jouw schuld
Een held zijn die niemand kan uitstaan|Een geliefde lafaard zijn
Folteren om een aanslag te voorkomen|Het niet doen en het risico nemen
Je vindt honderdduizend euro van een drugsbende|Je vindt duizend euro van een weduwe
Je kind krijgt de job door jouw leugen|Je kind krijgt ze niet door jouw eerlijkheid
Een ex die ziek is terug in huis nemen|Neen zeggen en horen hoe het afliep
De laatste reddingsboot: jij erin|De laatste reddingsboot: je grootste rivaal erin
Weten dat je partner ooit iemand doodreed|Het nooit weten, maar iets vermoeden
Tien jaar cel voor iets dat je echt deed|Eén jaar cel voor iets dat je niet deed
Eerlijke kritiek die iemand kapotmaakt|Zwijgen, waardoor die persoon zich belachelijk maakt
Een orgaan kopen op de zwarte markt|Wachten op een lijst die te lang is
Je erft alles en je broers niets|Eerlijk delen, ook met wie nooit kwam
Iedereen weet dat je het deed, zonder bewijs|Niemand weet het, maar er is één getuige
Een robot die alle beslissingen juist neemt|Zelf blijven kiezen, vaak verkeerd`,
  liefde: `Nooit meer seks|Alleen nog slechte seks
Een partner die perfect is in bed, maar oersaai|Een partner die geweldig is, maar waardeloos in bed
Je partner gaat één keer vreemd en zegt het|Je partner gaat één keer vreemd en je komt het nooit te weten
Seks met het licht op volle sterkte|Seks met de buren hoorbaar aan de muur
Je ouders betrappen|Betrapt worden door je ouders
Een open relatie|Tien jaar zonder enige spanning
De verkeerde naam roepen in bed|De verkeerde naam horen in bed
Je ex komt naar je huwelijk|Jij bent getuige op dat van je ex
Je schoonouders horen alles door de muur|Jij hoort alles van je schoonouders
Je naaktfoto’s bij je collega’s|Je naaktfoto’s bij je familie
Altijd de grote lepel|Nooit meer aangeraakt worden in je slaap
Alle exen van je partner aan tafel|Al jouw exen aan tafel
Eén groot en kort liefdesverhaal|Veertig jaar rustig samen
Een partner die nooit jaloers is|Een partner die altijd een beetje jaloers is
Je partner leest al je oude berichten|Jij leest al die van je partner
Een trio met een vriend|Een trio met een onbekende
Seks in een paskamer|Seks op een strand vol zand
Je partner verdient het dubbele en zegt het vaak|Jij verdient het dubbele en moet erover zwijgen
Trouwen met je eerste lief|Trouwen met je laatste onenightstand
Een cijfer op tien na elke vrijpartij|Een evaluatiegesprek, één keer per jaar
Iemand dumpen met een berichtje|Gedumpt worden op een trouwfeest
Een relatie met iemand die je beste vriend haat|Je beste vriend heeft iets met je ex
Alleen nog seks in volledige stilte|Alleen nog seks met commentaar
Je partner is veel knapper dan jij|Jij bent veel knapper dan je partner
Een jaar geen seks, daarna fantastisch|Elke dag, maar altijd middelmatig
Verliefd worden op de partner van een vriend|Een vriend wordt verliefd op die van jou
Je fantasie hardop vertellen aan deze groep|De fantasie van iemand hier moeten aanhoren
Een onbekende met een stem om bij te smelten|Een onbekende met een lijf om bij te smelten
Een scheve date eerlijk afbreken|Ontsnappen langs het raam van het toilet
Je partner wil een striptease|Jij krijgt er een, van iemand die niet kan dansen
Seks met sokken aan|Seks met een kat die toekijkt
Geen voorspel meer|Geen gesprek meer achteraf
Een geheime minnaar|Een geheime bankrekening
Nooit meer seks met een ander|Nooit meer seks met je partner
Tromgeroffel voor elk orgasme|Een beleefd applaus erna
Je gedachten op luidspreker tijdens seks|De gedachten van je partner op luidspreker
Nog één nacht met je beste ex|Eén nacht met iemand die je nooit durfde aanspreken
Je partner heeft een fetisj die je grappig vindt|Jij hebt er een die je partner grappig vindt
Betrapt worden op kantoor|Betrapt worden in de kerk
Een liefdesbrief van een stalker|Een klacht van de buren, met tijdstippen
Samen in therapie|Samen in een realityprogramma
Drie maanden seksloos na elke ruzie|Seks na elke ruzie, dus jullie maken er veel
Je bedpartners schrijven een recensie|Je moet er zelf een schrijven over je laatste
Een partner met een geheim verleden als pornoster|Een partner met een geheim verleden in de gevangenis
Je partner kust iemand hier voor een miljoen|Jij kust iemand hier voor honderd euro
Seks met iemand die non-stop praat|Seks met iemand die achteraf applaudisseert
Vastgebonden zijn en de sleutel is zoek|Een ander vastbinden en de brandweer moeten bellen
Je partner kijkt porno tijdens het eten|Je partner leest filosofie voor tijdens de seks
Je minnaar blijkt de buur|Je buur blijkt je minnaar te kennen
Altijd zelf het initiatief nemen|Nooit zelf het initiatief mogen nemen
Een sekstape die uitlekt en slecht is|Een sekstape die uitlekt en te kort is
Je partner vergeet je naam tijdens de seks|Je partner valt in slaap tijdens de seks
Trouwen in je blootje|Trouwen met een elektronische enkelband
Een relatie met iemand die altijd liegt|Een relatie met iemand die altijd de waarheid zegt
Je partner heeft er honderd gehad|Je partner heeft er geen enkele gehad
Een nacht met iemand die hier zit|Een nacht met de ex van iemand die hier zit
Je partner bekent een misdaad|Je partner bekent een tweede gezin
Een parenclub met je collega’s|Een naaktstrand met je schoonfamilie
Een liefdesbrief hardop voorlezen op het werk|Je vuilste bericht voorlezen aan je oma
Scheiden na tien gelukkige jaren|Samenblijven na tien slechte
Je grote liefde trouwt met een ander|Jij trouwt met een ander dan je grote liefde
Alleen seks bij volle maan|Alleen seks in de auto
Een te luide partner|Een partner die geen kik geeft
Een speeltje op afstand in handen van je partner|De afstandsbediening in handen van een onbekende
Iemand hier geeft je partner tips|Je partner geeft iemand hier jouw tips
Eén keer vreemdgaan met toestemming|Je partner één keer toestemming geven`,
  smerig: `Een week dezelfde onderbroek|Eén dag de onderbroek van een ander
Een glas badwater van een onbekende|De tandenborstel van een onbekende
Een haar in elke maaltijd|Een nagel in elke tiende maaltijd
Een festivaltoilet schoonmaken|Er de hele nacht in opgesloten zitten
Overgeven op je schoonmoeder|Je schoonmoeder geeft over op jou
In je broek doen op een eerste date|Je date doet het, in jouw auto
Je winden klinken als een sirene|Je winden zijn stil, maar blijven een uur hangen
De teen van een vreemde in je mond|Jouw teen in de mond van een vreemde
Lauwe asbakthee drinken|Een lepel vet uit de frituurpan
Zweten als een spons, altijd|Kwijlen als je praat, altijd
De puist van een ander uitduwen|Een ander duwt die van jou uit, traag
Een maand niet douchen|Een maand je tanden niet poetsen
Slapen in de lakens van een louche hotel|Slapen op de vloer van een nachtclub
Een boterham die iemand al kauwde|Een slok uit het laatste glas van het feest
Neushaar tot op je kin|Rughaar dat je kunt vlechten
Een verstopte afvoer leeghalen met je handen|Een verstopte afvoer leeghalen met een rietje
Kauwgom van onder een cafétafel|Een olijf van de cafévloer
Alles ruikt naar voeten|Je voeten ruiken naar alles wat je aanraakt
Een kakkerlak in je bed|Een halve kakkerlak in je broodje
Een lintworm waardoor je nooit aankomt|Gewoon aankomen, van alles
Een emmer vissenkoppen sorteren|Een emmer onbekende sokken sorteren
Een tongzoen na een bol knoflook|Een tongzoen na een pakje sigaretten
Een luier dragen tijdens een vlucht van tien uur|Ernaast zitten bij iemand die er een nodig had
De wc delen met de hele camping|De wc delen met iemand die de deur openlaat
Een sauna vol zwetende collega’s|Een lift waar net iemand iets losliet
Elke nies is een natte|Elke hoest is een boer
Oorsmeer als broodbeleg|Teennagels als chips
Je haar wassen met frituurvet|Je gezicht wassen met een oude dweil
Een rat in het toilet|Een rat in je kussen
Een hap uit een zeep van iemand anders|Een hap uit een spons van een cafétoog
Je baas snuit zijn neus in je sjaal|Je baas snijdt zijn nagels aan je bureau
De handdoek van het hele voetbalteam|De bidon van het hele voetbalteam
Een moedervlek die praat|Een litteken dat elke nacht jeukt
Een kater met kokhalzen|Een kater met diarree
Een pleister in je soep|Een pleister in je cocktail, na de laatste slok
Je tong op de vloer van een trein|Je tong op de knop van een lift in een ziekenhuis
De douche delen met een berg haar|De douche delen met een berg voetschimmel
Elke dag de sokken van je baas aan|Elke dag de mondmaskers van een tandarts aan
Een spin die eitjes legt in je oor|Een worm die slaapt in je neus
Mayonaise van vorige zomer|Een oester van vorige week
Een navel vol pluis van een ander leegmaken|Je eigen navel laten leegmaken op het podium
Een zwembad vol snot|Een zwembad vol zweet
Een rauwe varkenskop uitbenen|Slapen naast een rauwe varkenskop
Een vuilniszak met een gat, op je rug|Een vuilniszak met een gat, boven je hoofd
De wond van een vriend hechten|Je eigen wond hechten, met visdraad
Een pruik van iemands gevallen haar|Een ketting van iemands melktanden
De kattenbak met je handen|De barbecue van vorig jaar met je tong
Elke kus smaakt naar tonijn|Elke knuffel ruikt naar natte hond
Een sprinkhaan levend inslikken|Een slak heel traag opzuigen
Een lijk moeten wassen|Een lijk moeten schminken, terwijl het zucht
Iets dat borrelt onder je tapijt|Iets dat ritselt achter je behang
Het laatste restje uit een drankautomaat likken|Het rooster van een festivalurinoir poetsen
Diarree in een tent|Overgeven in een motorhelm
Je teennagel scheurt helemaal af|Je vulling valt uit in je brood
Een bloedworst, nog warm, van een buur|Een smoothie die een ander voorkauwde`
};
for (const k in DILEMMAS) DILEMMAS[k] = DILEMMAS[k].split('\n').map(s => s.split('|'));
const DIL_PLEIT = [
  'Jullie krijgen één minuut. De rest zwijgt en oordeelt.', 'Geef jullie drie beste redenen. Overdrijven mag.', 'Overtuig minstens één iemand van de overkant.',
  'De rest mag daarna twee moeilijke vragen stellen.', 'Houd het bij feiten. Of verzin er een paar.', 'Begin met: “Jullie zien iets over het hoofd.”'
];

// Een onbekende soort (een instelling uit een vorige versie) telt als alles door elkaar.
const dilNieuw = r => { const s = DILEMMAS[r.soort] ? r.soort : shuffle(Object.keys(DILEMMAS).filter(k => r.soort !== 'netjes' || k !== 'liefde'))[0]; r.d = fresh(DILEMMAS[s], d => d[0]); };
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
    ['Lees de twee keuzes voor', 'Leg de gsm in het midden en lees allebei de keuzes hardop voor. Niet kiezen mag niet.'],
    ['Kies tegelijk met je hand', 'De app telt af van 3. Wil je de bovenste keuze, steek dan je hand omhoog. Wil je de onderste, leg je hand dan plat op tafel (of op je knie).'],
    ['Duid aan wie wat koos', 'Houd je hand nog even stil. Eén iemand tikt aan wie een hand omhoog heeft.'],
    ['De minderheid verdedigt zich', 'De kleinste groep mag uitleggen waarom ze gelijk heeft. Daarna komt het volgende dilemma.']
  ],
  points: 'Niemand wint. Op het einde zie je wie de dwarsligger van de avond is, en wie het vaakst hetzelfde koos.',
  defaults: { soort: 'alles', n: 10 },
  options: () => choice('Welke dilemma’s?', 'soort', DIL_SOORT, { alles: 'Voor volwassenen onder elkaar.', netjes: 'Voor collega’s en schoonfamilie. Braaf wordt het daarom niet.' }[opt().soort]) + choice('Hoeveel dilemma’s?', 'n', [[5], [10], [15], [20]]),
  pointScreen: 'vraag', accuseScreen: 'wie',
  nowText: () => `Hand omhoog: ${S.round.d[0]}. Hand op tafel: ${S.round.d[1]}.`,
  start() { const r = S.round = { step: 0, total: opt().n, soort: opt().soort, accused: [], log: [] }; dilNieuw(r); S.screen = 'vraag'; },
  views: {
    vraag: () => `<div class="stage dilkop"><div class="in"><p>Dilemma ${S.round.step + 1} van ${S.round.total}. Wat kies je?</p></div></div>${dilKanten(S.round.d, 'h1')}
${dock(go('count', 'Tel af'), link('swap', 'Ander dilemma') + LEAVE)}`,
    now: () => `<div class="stage dilkop"><div class="in"><h1 class="dilnu" tabindex="-1">Kies nu!</h1><p>Houd je hand even stil.</p></div></div>${dilKanten(S.round.d)}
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
      const tekst = t.soort === 'gelijk' ? `Elke kant krijgt één spreker: <b>${esc(nm(t.op[r.step % t.op.length]))}</b> tegen <b>${esc(nm(t.neer[r.step % t.neer.length]))}</b>.`
        : t.soort === 'eens' ? `Dat is verdacht. <b>${esc(nm(r.advocaat))}</b> speelt de advocaat van de duivel en verdedigt toch de andere keuze.`
        : (veel ? `<b>${dilNamen(t.ids)}</b> staan tegenover de rest. ` : '') + (t.ids.length > 1 ? DIL_PLEIT[r.step % DIL_PLEIT.length] : ['Je krijgt één minuut. De rest zwijgt en oordeelt.', 'Geef je drie beste redenen. Overdrijven mag.', 'Helemaal alleen, en toch gelijk? Overtuig minstens één iemand.'][r.step % 3]);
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
      return `<div class="stage"><div class="in" style="text-align:center">${n < r.total ? '<button class="link back" data-a="verder">‹ Toch nog een dilemma</button>' : ''}<h1 tabindex="-1">${kop}</h1><div class="duo ${top.length > 2 ? 'small' : ''}">${(anders[all[0].id] ? top : all).slice(0, 8).map(p => fig(p)).join('')}</div></div></div>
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
