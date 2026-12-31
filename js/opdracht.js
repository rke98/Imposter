// Uitdagingen (id opdracht): een stapel uitdagingen die de groep samen doet.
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
a g r 0 Zoek drie dingen uit jullie verleden waar niemand van jullie trots op is | “Gelogen” telt niet, dat is te makkelijk.
a g r 60 Noem samen twintig bekende mensen die in de cel zaten | Om beurt één naam. Een naam die al gezegd is, telt niet.
a g r 0 Zet jullie op een rij van braaf naar losbandig | Zonder te praten. Daarna mag iedereen de eigen plaats betwisten.
a g r -30 Wees dertig seconden muisstil en kijk elkaar aan | Lachen, zuchten en wegkijken tellen als mislukt.
a g r 0 Tel samen tot vijftien, zonder iets af te spreken | Iedereen mag het volgende getal zeggen. Zeggen twee mensen het tegelijk, dan begin je opnieuw. Je hebt vijf pogingen.
a g r 0 Vertel samen hoe iemand hier aan zijn einde komt | Elk één woord, de kring rond. Kies eerst wie. Het wordt een roemloze dood.
a g r 0 Bepaal wie van jullie de beste leugenaar is | Iedereen zegt twee waarheden en één leugen. Wie het minst ontmaskerd wordt, wint de titel.
a g r 60 Noem twintig synoniemen voor dronken | Om beurt. Dialect mag, en is meestal beter.
a g r 0 Kies het nummer dat op jullie begrafenis wordt gedraaid | Eén nummer voor iedereen, en iedereen moet akkoord zijn.
a 1 r 0 X, vertel iets dat niemand hier van je weet | Wist iemand het al, dan zoek je iets ergers.
a 1 r 0 X, raad van drie mensen wat ze per maand verdienen | Ze zeggen alleen hoger, lager of raak. Tot op tweehonderd euro is raak.
a 1 r 0 X, zeg van iedereen welk misdrijf het best bij hem of haar past | Met een korte motivering. Alleen als iemand zich beledigd voelt, zat je goed.
a 1 r 0 X, sluit je ogen en beschrijf wat iemand hier aanheeft | De groep kiest wie. Drie juiste dingen is genoeg.
a 1 r 60 X, laat ons een film raden zonder te praten | De groep kiest het genre. Geluid maken mag niet.
a 1 r 0 X, toon de derde foto in je gsm en leg ze uit | De derde van boven, zonder te scrollen. Kan ze echt niet, dan vertel je waarom niet.
a 1 r 0 X, geef iedereen eerlijke raad in één zin | Raad waar ze iets aan hebben, en die ze liever niet horen.
a 2 r 0 X en Y, zeg op drie hetzelfde woord | Tel af en zeg elk een woord. Niet hetzelfde? Probeer opnieuw, hoogstens zeven keer.
a 2 r 0 X en Y, vertel jullie eerste indruk van elkaar | De echte. Ze moet niet vleiend zijn.
a 2 r -60 X en Y, praat een minuut zonder “ja” of “nee” | De anderen stellen de vragen, zo gemeen als ze willen.
a 2 r -30 X en Y, kijk elkaar diep in de ogen zonder te lachen | Dertig seconden. De rest geeft commentaar.
a 2 r 0 X en Y, zoek iets waar jullie het nooit over eens zullen worden | Politiek en ananas op pizza zijn te makkelijk.
a 2 r 0 X en Y, raad elkaars grootste ergernis | Over elkaar. Twee gokken elk. Eén keer raak is genoeg.
a g k -60 Praat een minuut lang alleen in vragen | Zou dat lukken? Waarom niet? Wie begint er?
a g k 0 Maak een politiefoto van iedereen | Van voren, zonder glimlach, met het misdrijf op een blad of op een gsm.
a g k 0 Maak een foto als een band die net ruzie had om drugs en geld | Niemand kijkt naar dezelfde kant. Bedenk er meteen de naam van de band bij.
a g k 0 Voer een groepstherapie op | Eén iemand is de therapeut. De anderen hebben allemaal hetzelfde, belachelijke probleem.
a g k 0 Zing een kinderliedje alsof het een drinklied is | Vuisten op tafel mogen, als de tafel dat aankan.
a g k 0 Bedenk samen de slechtste datingapp ter wereld | Naam, slagzin en voor wie ze bedoeld is. Iemand hier wordt de eerste gebruiker.
a g k -60 Praat een minuut lang met de verleidelijkste stem die je hebt | Ook wie gewoon een glas water wil.
a 1 k 60 X, verkoop ons een seksspeeltje dat je nu kunt aanraken | Neem eender welk voorwerp. Gelukt als iemand het wil kopen voor de tijd om is.
a 1 k 0 X, doe iemand van ons na in bed, en dan bedoelen we slapend | Zeg niet wie. Gelukt als de anderen het raden.
a 1 k -60 X, vertel een minuut over jezelf zonder “ik” | Ook “mij”, “me” en “mijn” zijn verboden.
a 1 k 0 X, vertel je laatste ruzie na als een filmtrailer | Met zware stem en veel te lange stiltes.
a 1 k 0 X, houd een grafrede voor iemand die hier zit | Wat zeggen we, en wat zeggen we beter niet? De overledene kiest daarna of het gelukt is.
a 1 k 60 X, pleit je onschuldig voor een moord | Wij zijn de jury en stellen de moeilijke vragen. Overtuig de helft.
a 1 k 0 X, kreun de melodie van een bekend liedje | Gelukt als iemand het herkent. Overgave helpt.
a 1 k 0 X, spreek iemand van ons aan als op een slechte date | Drie openingszinnen. Gelukt als die ene persoon lacht of wegkijkt.
a 2 k 60 X en Y, jullie zijn exen die elkaar tegenkomen | Aan de kassa van een seksshop. Speel de scène.
a 2 k 0 X, jij bent de stem van Y | Y beweegt alleen de lippen. Wij stellen drie gênante vragen, X antwoordt.
a 2 k 60 X en Y, maak het uit met elkaar | Met de slechtst mogelijke reden. Wie het eerst lacht, betaalt het volgende rondje.
a 2 k 60 X en Y, bel elkaar over een lijk dat weg moet | Zonder echte gsm. Jullie worden afgeluisterd, dus noem het nooit bij naam.
a 2 k 0 X en Y, geef om beurt een compliment tot er iemand bloost | Hoogstens tien elk. De groep is de scheidsrechter.
t g r 0 Bouw een toren van tien dingen uit deze kamer | Niets breekbaars en niets zwaars. Hij moet tien tellen blijven staan.
t g r 120 Zoek elk het foutste voorwerp in dit huis | Twee minuten. Kasten van een ander gaan alleen open als dat mag. De bewoner verdedigt zich.
t g r 0 Reconstrueer een moord in deze kamer | Kies slachtoffer, wapen en dader. Vertel het in vijf zinnen, met bewijsstukken.
t g r 0 Maak een filmposter na met spullen uit huis | Neem er een foto van. Gelukt als je de film echt herkent.
t g r 0 Kies de drie dingen uit dit huis die het zouden overleven | De beschaving stort morgen in. Wat gaat mee, en wie blijft achter?
t 1 r 0 X, herken drie dingen met je ogen dicht | De anderen leggen ze in je handen. Ongevaarlijk graag. Aangenaam hoeft niet.
t 1 r 60 X, zoek iets in huis dat ouder is dan jij | Binnen een minuut terug. De bewoner zelf telt niet.
t 1 r 0 X, raad welk voorwerp er weg is | Kijk goed rond en draai je om. Wij verstoppen één ding dat hier nu te zien is.
t 1 r 0 X, analyseer deze woonkamer als een profiler | Drie conclusies over wie hier woont. Gelukt als er één pijnlijk juist is.
t 2 r 0 X en Y, draag een kussen naar de andere kant van de kamer | Zonder handen, met het kussen tussen jullie lijven. Valt het, dan begin je opnieuw.
t 2 r 120 X en Y, maak een cocktail van drie dingen uit de keuken | Vraag eerst wie iets niet mag. Alcohol hoeft niet. Gelukt als iemand het glas leegdrinkt.
t 2 r 0 X en Y, sta recht vanaf de vloer, rug aan rug | Armen in elkaar gehaakt, zonder handen op de grond. Drie pogingen.
t g k 0 Houd een modeshow met wat voor het grijpen ligt | Een deken, een vergiet, een douchegordijn. Iemand geeft vernietigend commentaar.
t g k 60 Dans een minuut zonder muziek | Iedereen hoort een ander nummer in het hoofd. Stoppen mag niet, ook niet van schaamte.
t g k 0 Beeld samen een beroemd schilderij uit | Maak een foto als bewijs. Bloot is niet verplicht, ook niet bij Rubens.
t g k 0 Speel een bekende liefdesscène zonder geluid | Speel ze daarna opnieuw, maar nu als horrorfilm.
t g k 0 Leg jullie allemaal neer als slachtoffers van één moordenaar | Maak een foto van de plaats delict. Eén iemand is de verveelde inspecteur.
t 1 k 0 X, kom opnieuw binnen als wereldster met een schandaal | Wij zijn de pers en stellen drie vragen. Je ontkent alles.
t 1 k 0 X, geef een lapdance aan een stoel | Eén refrein lang. De stoel hoeft geen fooi te geven.
t 1 k -60 X, doe een minuut lang alles in slow motion | Blijf gewoon meedoen. Ook drinken gaat traag.
t 1 k 0 X, gids ons door deze kamer als makelaar met slecht nieuws | Er is hier iets gebeurd. Je moet het vertellen, maar je wilt verkopen.
t 1 k 60 X, beeld vijf manieren uit om te sterven | Wij moeten ze alle vijf raden binnen een minuut.
t 2 k 0 X en Y, dans een tango | Een wilde. Eindig met een roos tussen de tanden, of wat er dichtbij ligt.
t 2 k 0 X en Y, presenteer een kookprogramma voor kannibalen | Tot en met het proeven. Het hoofdgerecht is iemand uit de groep.
t 2 k 0 X en Y, wissel van trui, jas of sokken | Tot het einde van de avond. Doe daarna elkaars typische houding na.
c g r 60 Noem twintig sterke dranken en cocktails | Om beurt. Wat hier op de kaart staat, mag je aflezen.
c g r 0 Open samen een louche café | Kies de naam, de specialiteit van het huis en wat er in de kelder gebeurt.
c g r 0 Raad van je linkerbuur het drankje na een breuk | Ga de tafel rond en doe elk één gok. De helft juist is genoeg.
c g r 0 Kies iemand in dit café en verzin zijn dubbelleven | Fluister, en wijs niet. Iedereen voegt één detail toe.
c g r 0 Kies een tafelregel voor de rest van de avond | Bijvoorbeeld: niemand zegt nog een voornaam. Wie de regel breekt, beantwoordt een vraag naar keuze van de tafel.
c g r 0 Schat samen de rekening van vanavond | Iedereen gokt één bedrag. Schrijf ze op, en laat wie er het verst naast zit een rondje halen.
c 1 r 0 X, schuif een viltje tot vlak bij de tafelrand | Drie pogingen. Een duim van de rand is raak, eraf is eraf.
c 1 r 0 X, onthoud wat er op tafel ligt | Kijk tien tellen en doe je ogen dicht. Zeven juiste dingen is genoeg.
c 1 r 30 X, noem vijf redenen waarom iemand je niet zou moeten daten | Eerlijk. De tafel vult aan als je vastloopt.
c 1 r 0 X, vertel over je ergste avond op café | Zit er iemand van ons in het verhaal, des te beter.
c 1 r 0 X, lees je laatste drie verzonden berichten voor | Namen mag je weglaten. Liever niet? Dan noem je er drie die je nooit had mogen sturen.
c 2 r 0 X en Y, speel blad, steen, schaar en speel gelijk | Twee keer gelijk in vijf beurten. Niets afspreken, alleen elkaar aanvoelen.
c 2 r 60 X en Y, zoek vijf mensen die jullie allebei niet kunnen uitstaan | Beroemdheden zijn veilig. Gemeenschappelijke kennissen zijn leuker.
c 2 r 0 X en Y, armworstel | Wie verliest, geeft een elegante verklaring.
c 2 r 0 X en Y, spreek een schunnige zin uit, elk om beurt een lettergreep | Minstens twaalf lettergrepen, en niemand spreekt vooraf iets af.
c g k 0 Maak een foto als een deftig familieportret met een geheim | Kin omhoog, blik op oneindig. Iemand kijkt schuldig.
c g k -60 Doe een minuut lang alles met je verkeerde hand | Drinken, zwaaien, op de gsm kijken. Vergeet je het, dan is het mislukt.
c g k 0 Proef jullie drankjes als onuitstaanbare kenners | Kijk, ruik, slurp en zoek de woorden. Iemand proeft duidelijk een vleugje echtscheiding.
c g k 0 Plan een bankoverval, fluisterend | Codenamen zijn verplicht. Iemand van jullie is de mol en verraadt zich.
c g k 0 Breng een toost uit op iemand die hier niet is | Om beurt één zin. Het begint respectvol.
c 1 k 0 X, houd een bedankspeech voor een prijs die je niet wou | Voor slechtste minnaar, luiste collega of iets dat de tafel kiest.
c 1 k 60 X, geef het weerbericht van deze tafel | Waar is het heet, waar is het al maanden droog, en waar komt er onweer?
c 1 k 0 X, vertel de schunnigste mop die je kent | Lacht er niemand, dan is het mislukt. Plaatsvervangende schaamte telt als lachen.
c 1 k -60 X, houd een minuut lang een stalen gezicht | Wij mogen alles proberen, behalve aanraken en roepen.
c 1 k 0 X, flirt met je glas | Tot het drinkt. Wij kijken toe en voelen ons ongemakkelijk.
c 2 k 60 X en Y, maak ruzie met alleen groenten en fruit | “Prei!” “Ach, courgette.” Het moet wel weer goedkomen voor de tijd om is.
c 2 k 0 X en Y, doe alsof jullie op een mislukte eerste date zijn | De tafel telt de rode vlaggen. Stop bij vijf.
c 2 k 0 X en Y, geef live commentaar op een koppel in dit café | Fluisterend, als bij een natuurdocumentaire. Kijk niet te hard.
b g r 60 Noem vijftien plekken hier waar je een lijk kwijt kunt | Alles moet nu zichtbaar zijn. Om beurt.
b g r 0 Verzin welk misdrijf hier ooit gebeurde | Iedereen voegt een zin toe. Het is nooit opgelost.
b g r -30 Luister een halve minuut, en noem dan vijf geluiden | Elkaars maag telt mee.
b g r 0 Raad hoeveel stappen het is tot iets dat je ziet | Iedereen gokt, één iemand stapt. Zit er een gok hoogstens vijf naast, dan is het gelukt.
b g r 0 Kies wie jullie opeten als jullie hier stranden | Met argumenten. De uitverkorene krijgt een laatste pleidooi.
b g r 0 Maak een foto van jullie schaduwen als één gedrocht | Straatlicht of zonlicht, allebei goed.
b 1 r 0 X, wijs het noorden aan | Zonder hulp. Wij controleren het daarna met een kaart of kompas.
b 1 r 0 X, zeg hoe laat het is zonder te kijken | Een kwartier ernaast mag. Een uur ernaast zegt iets over je avond.
b 1 r -30 X, sta een halve minuut op één been | De politie doet deze test ook. Jij doet hem voor ons.
b 1 r 0 X, vertel over de keer dat je echt verdwaald was | In het leven of op straat, je mag kiezen.
b 2 r 0 X, sluit je ogen en laat Y je leiden | Arm in arm, tien rustige stappen, ver van het verkeer. Raad daarna waar je staat.
b 2 r 0 X en Y, bedenk jullie valse identiteit | Namen, beroep en hoe jullie elkaar kennen. Wij ondervragen jullie na één minuut overleg.
b 2 r 60 X en Y, noem tien dingen die je meeneemt op de vlucht voor de politie | Om beurt, en de een mag niet twijfelen aan de keuze van de ander.
b 2 r 0 X en Y, wijs het huis of de plek aan waar jullie zouden samenwonen | Zonder overleg, tegelijk, op drie. Niet hetzelfde? Dan leggen jullie uit waarom het toch niets zou worden.
b g k 0 Maak de poster van jullie eigen misdaadfilm | Eén foto, niemand kijkt in de lens. Bedenk de titel en de slagzin erbij.
b g k 0 Loop twintig stappen als een bende die net iets gedaan heeft | In slow motion, zonder om te kijken. Er ontploft iets achter jullie.
b g k 0 Zing een bekend refrein als een dronken voetbalploeg na een nederlaag | Armen om de schouders. Slapende buren hebben voorrang.
b g k 0 Houd een begrafenis voor een voorwerp dat je hier vindt | Eén iemand spreekt, de rest rouwt. Wie lacht, moet ook spreken.
b 1 k 0 X, vertel een natuurdocumentaire over ons paargedrag | Fluisterend en vol bewondering. Wij gedragen ons ernaar.
b 1 k 0 X, loop tien stappen alsof dit een catwalk is | Met draai en blik. Wij zijn de fotografen, en we zijn nooit tevreden.
b 1 k 0 X, wees onze gids langs plaatsen waar het fout liep | Drie gewone dingen, drie verzonnen schandalen.
b 1 k 60 X, praat je onder een boete uit | Wij zijn de agent. Een minuut om eronderuit te komen, zonder te huilen.
b 2 k 0 X en Y, neem afscheid alsof een van jullie naar de gevangenis gaat | Twintig jaar. Wij wachten bij het busje en kijken op ons horloge.
b 2 k 0 X en Y, loop tien stappen als één persoon met vier benen | Zij aan zij, zonder te tellen. Daarna een buiging, ook samen.
b 2 k 0 X en Y, poseer als het standbeeld van een schandaal | Met een titel, een jaartal en de reden waarom het hier staat.
tb g k 0 Dans samen één trage slow | Iedereen houdt iemand vast. Minstens een halve minuut, zonder grapjes te maken.
a g r 60 Noem samen vijftien manieren om een lijk te laten verdwijnen | Om beurt. Praktisch én origineel, en niemand schrijft mee.
a g r 0 Kies wie van jullie het langst zou overleven op straat | Stem tegelijk, met een vinger. De winnaar legt zijn overlevingsplan uit.
a g r 0 Schrijf samen het slechtste overlijdensbericht ooit | Eén iemand van ons is de dode. Elk levert één zin.
a g r 0 Fluister een schandaal de kring rond | De eerste verzint het. De laatste zegt hardop wat er aankwam. Gelukt als niemand het herkent.
a g r 0 Beslis samen wie de volgende president wordt, en wie de coup pleegt | Elk krijgt een functie. Ministers mogen protesteren.
a 1 r 0 X, noem van iedereen hier de slechtste karaktertrek | Eén woord per persoon. Gelukt als niemand echt kwaad wordt.
a 1 r 0 X, vertel hoe jij een perfecte moord zou plegen | Wij zoeken het gat in je plan. Vinden we er geen, dan is het gelukt. En eng.
a 1 r 30 X, noem tien lichaamsdelen van drie of vier letters | Een halve minuut. Wij tellen mee op onze vingers.
a 1 r 0 X, zeg wie hier een geheim draagt, en hoe je dat merkt | Je moet het niet kennen. Kijk goed naar wie er wegkijkt.
a 2 r 0 X en Y, schat elk hoeveel mensen de ander al gekust heeft | Tel af en zeg je getal. Wie er het verst naast zit, geeft het eigen getal.
a 2 r 60 X en Y, bedenk een alibi voor gisteravond | Eén minuut overleg, fluisterend. Daarna ondervragen wij jullie apart. Drie vragen moeten kloppen.
a 2 r 0 X en Y, verdeel de boedel na jullie scheiding | Wie krijgt de hond, het huis en de vrienden hier? Wij zijn de rechter.
a g k 0 Speel een begrafenis waar iedereen opgelucht is | Kies een dode, een weduwe en iemand die niemand kent.
a g k 0 Lach een voor een als een andere slechterik | De ergste lach krijgt een applaus, de braafste een slok.
a g k 60 Verzin een sekte | Naam, dresscode, groet en wat er gebeurt als je wilt stoppen. Eén minuut.
a 1 k 0 X, onthul het duistere verleden van een voorwerp | Een vork, een stoel, een lamp. Jij bent de journalist die alles op het spel zette.
a 1 k -60 X, praat een minuut als een maffiabaas over je weekend | Boodschappen doen wordt “een zaak regelen”. Niemand vraagt door.
a 1 k 0 X, breng iemand hier slecht nieuws, als arts | Je bent vergeten welke patiënt het was en probeert dat te verbergen.
a 1 k 0 X, verleid ons met de handleiding van een wasmachine | Traag. Met pauzes. Kijk iemand aan bij “centrifugeren”.
a 2 k 60 X en Y, jullie begraven iemand en de buur komt kijken | Kies wie de buur is. Er is een spade, en er is geen goede uitleg.
a 2 k 0 X en Y, geef een vechtscène in slow motion | Met geluiden. Er is een winnaar, en die vindt dat zelf ook erg.
a 2 k 60 X en Y, onderhandel over losgeld | X belt als ontvoerder. Y wil de gijzelaar eigenlijk niet terug.
t g r 0 Zoek elk een moordwapen dat niemand verdenkt | Elk één. Een mes is te gemakkelijk. De groep kiest het beste.
t g r 60 Verstop één iemand in dit huis | De rest doet de ogen dicht en telt samen tot zestig. Vinden jullie die persoon binnen de minuut daarna, dan was het slecht.
t 1 r 0 X, open de koelkast en stel een galgenmaal samen | Alleen met wat erin zit. Leg uit wat je op je bord wilt, en wat je misdaad was.
t 1 r 0 X, schenk iedereen blind een even groot glas water in | Ogen dicht. Niets mag overlopen en geen glas mag leeg blijven.
t 2 r 60 X en Y, bind jullie benen aan elkaar en haal iets uit de keuken | Met een sjaal of een riem. Terug binnen de minuut, zonder iemand te raken.
t g k 0 Speel de laatste vijf minuten voor het einde van de wereld | Iedereen biecht één ding op. De meteoor slaat in op het slechtst mogelijke moment.
t 1 k 0 X, sterf op de meest dramatische manier ooit | Je krijgt een kogel, een laatste monoloog en deze hele vloer.
t 2 k 0 X en Y, maak jullie klaar voor een date, als elkaars spiegelbeeld | Eén leidt, de ander volgt. Wij raden wie leidt.
c g r 0 Tik tegelijk op je glas zonder iets af te spreken | Drie pogingen. Oogcontact mag, knikken niet.
c g r 0 Beslis samen wie aan deze tafel een undercoveragent is | Elk geeft één aanwijzing. De verdachte trakteert of ontkent overtuigend.
c 1 r 0 X, vertel drie dingen over de barman die niet kunnen kloppen | Eentje ervan is waarschijnlijk wel waar. Wij raden welk.
c 2 r 0 X en Y, drink zonder jullie eigen glas aan te raken | Elk helpt de ander. Morsen is verliezen.
c g k 0 Klink op de slechtste beslissing van iedereen aan tafel | Elk noemt er één van zichzelf. Daarna gaan de glazen omhoog.
c 1 k 0 X, bestel je volgende drankje als iemand die op de vlucht is | Zacht, snel, en ga met je rug tegen de muur zitten.
c 2 k 60 X en Y, wissel een geheim pakje uit onder de tafel | Eender wat. Kan iemand zeggen wat het is, dan zijn jullie gepakt.
b g r 60 Zoek drie plekken waar je hier een lijk zou verbergen | Een minuut rondkijken en wijzen. De beste plek krijgt een knik van de groep.
b g r 0 Verzin de criminele geschiedenis van het eerste huis dat je ziet | Elk één zin. Het eindigt vandaag, met de huidige bewoners.
b 1 r 0 X, loop tien passen met je ogen dicht | De rest gidst je alleen met “warm”, “koud” en “stop”.
b 2 r 0 X en Y, loop twintig passen perfect in dezelfde maat | Zonder te tellen en zonder te kijken naar elkaars voeten.
b g k 0 Wandel twintig passen als een begrafenisstoet | Iemand draagt de urne. Een fles, tas of schoen volstaat.
b 1 k 0 X, geef live verslag van deze plek als oorlogsreporter | Er gebeurt niets. Dat mag de kijker thuis niet merken.
b 2 k 0 X en Y, speel de laatste scène van een romantische film | Eén vertrekt, één loopt erachteraan. De regen denk je erbij.
`.trim().split('\n').map(l => {
  const [, where, who, mad, sec, title, more] = l.match(/^(\w+) (\w) (\w) (-?\d+) (.+?) \| (.+)$/);
  return { where, who, mad: mad === 'k', sec: +sec, title, more };
});
// Straffen. Met X voor een gelote speler of duo, anders voor de hele groep.
const OPD_STRAF = {
  g: ['Iedereen drinkt een slok. Water mag, medelijden niet.', 'Iedereen zegt één ding waar de linkerbuur slecht in is.', 'Geef samen de schuld aan één iemand. Die krijgt geen weerwoord.', 'Iedereen noemt de laatste leugen die hij of zij vertelde.', 'Kies wie er het minst zijn best deed. Die haalt het volgende drankje.',
    'Iedereen geeft een excuus. Het slechtste excuus drinkt een slok.', 'Iedereen zegt met wie van de groep een onbewoond eiland een straf zou zijn.', 'Doe samen tien kniebuigingen, of geef toe dat jullie oud worden.', 'De jongste stelt de oudste een ongepaste vraag.', 'Zwijg tien tellen en denk na over jullie keuzes.',
    'Iedereen wijst op drie de zwakste schakel aan. Die verdedigt zich.', 'Iedereen zegt welke drank het best bij de linkerbuur past, en waarom dat geen compliment is.', 'Iedereen legt de gsm in het midden. Wie hem voor de volgende opdracht pakt, trakteert.', 'De oudste kiest wie de volgende twee opdrachten geen “ik” mag zeggen.', 'Iedereen bekent iets kleins. Het saaiste geheim drinkt een slok.', 'Stel samen een zondebok aan. Die krijgt de schuld van alles, tot de volgende mislukking.', 'Iedereen kijkt naar de rechterbuur en zucht diep.'],
  1: ['X beantwoordt één vraag van de groep, zonder omwegen.', 'X drinkt een slok en zegt wie er schuldig is.', 'X vertelt over een blunder op het werk.', 'X vertelt een mop. Een slechte kost een tweede.', 'X haalt het volgende drankje voor de hele groep.',
    'X geeft zichzelf een cijfer als minnaar, en één reden.', 'X zegt wie hier de meest irritante gewoonte heeft, en welke.', 'X doet tien pompen, of kiest een ander die het doet.', 'X toont de laatste foto op de gsm, of drinkt een slok.', 'X mag tot de volgende opdracht alleen nog fluisteren.',
    'X laat de groep een woord kiezen dat hij of zij vanavond niet meer mag zeggen.', 'X noemt de naam van een ex, en één ding dat die beter deed.', 'X geeft een compliment aan de persoon die dat het minst verwacht.', 'X is de butler van de groep tot de volgende opdracht gedaan is.', 'X laat de groep één vraag stellen over geld.', 'X zegt wat hij of zij op de eigen grafsteen vreest.', 'X ruilt een kledingstuk of juweel met de linkerbuur, voor twee opdrachten.'],
  2: ['X en Y geven elkaar de schuld, elk in één zin.', 'X en Y drinken een slok met de armen in elkaar gehaakt.', 'X en Y zeggen elk wat ze aan de ander zouden veranderen.', 'X en Y houden elkaars hand vast tot de volgende opdracht gedaan is.', 'X en Y vertellen samen, om beurt een woord, waarom het misliep.',
    'X en Y zijn tot de volgende opdracht elkaars advocaat.', 'X en Y raden elkaars slechtste eigenschap. Wie mis is, drinkt.', 'X en Y kijken elkaar tien tellen teleurgesteld aan.',
    'X en Y verzinnen een koosnaam voor elkaar en gebruiken die de hele avond.', 'X en Y spelen dertig seconden een koppel dat net ruzie had.', 'X en Y mogen tot de volgende opdracht alleen tegen elkaar praten.', 'X en Y zeggen tegelijk wie van hen de schuldige is. Zijn ze het eens, dan drinkt die.', 'X en Y ruilen van stoel en van drankje. Terugruilen kost een geheim.', 'X en Y brengen samen een toost uit op hun mislukking.']
};
const OPD_WAAR = { t: 'Thuis', c: 'Op café', b: 'Onderweg of buiten' };
// Titel voor de groep, van slecht naar perfect
const OPD_TITEL = [
  ['Een Verloren Zaak', 'De Schande van de Avond', 'Een Waarschuwing voor Anderen'],
  ['De Halve Garen', 'Net Niet Goed Genoeg', 'De Verzachtende Omstandigheden'],
  ['De Gewoontedaders', 'Betrouwbaar Slecht Gezelschap', 'De Gedeelde Schuld'],
  ['De Georganiseerde Misdaad', 'Zonder Berouw', 'De Slechte Invloed'],
  ['De Onaantastbaren', 'Volledig Zonder Schaamte', 'Staatsgevaarlijk']
];
const OPD_SLOT = ['Zelfs jullie pogingen waren gênant.', 'Een deel lukte. Over de rest wordt morgen gezwegen.', 'Meer gelukt dan mislukt. Dat had niemand verwacht.', 'Bijna alles gelukt. Jullie zijn samen een slecht idee, en een goed team.', 'Alles gelukt. Jullie hebben geen enkele rem.'];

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
  id: 'opdracht', group: 'beleven', name: 'Uitdagingen', min: 2, time: '15 tot 30 minuten',
  pitch: 'De app beslist wat jullie doen. Schaamte is optioneel.',
  steps: [
    ['Kies waar jullie zijn', 'Thuis, op café of onderweg: de app kiest opdrachten die daar kunnen. Je kiest ook hoe ver jullie gaan.'],
    ['Lees de opdracht voor', 'Soms doet de hele groep mee, soms loot de app een speler of een duo. Iedereen komt ongeveer even vaak aan de beurt.'],
    ['Doe het gewoon', 'Staat er een klok bij, start die dan pas als iedereen klaar is. Voor foto’s neem je het best een andere gsm.'],
    ['Gelukt of mislukt?', 'De groep beslist. Bij mislukt krijg je één herkansing, of een straf.'],
    ['Geen zin?', 'Een andere opdracht of een andere straf nemen mag altijd, zonder uitleg. Water drinken is ook drinken.']
  ],
  points: 'Jullie spelen samen: elke gelukte opdracht is 1 punt voor de groep. Op het einde krijgen jullie een titel.',
  defaults: { where: 't', mad: true, n: 10 },
  options: () => choice('Waar zijn jullie?', 'where', Object.entries(OPD_WAAR), opt().where === 'b' ? 'Wie rijdt, houdt de ogen op de weg en doet niet mee. Zijn jullie buiten, blijf dan uit de buurt van het verkeer.' : opt().where === 'c' ? 'Alles kan aan tafel, zonder iemand anders te storen.' : '')
    + choice('Hoe ver gaan jullie?', 'mad', [[false, 'Beheerst'], [true, 'Schaamteloos']], opt().mad ? 'Flirten, acteren en jezelf belachelijk maken horen erbij.' : 'Praten, bekennen en bouwen. Niemand hoeft op te treden.')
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
      return `<div class="stage solo"><div class="in"><p>${r.again ? 'Ook de herkansing liep mis' : 'Mislukt. Dit is jullie straf'}</p><h1 class="question long" style="--n:${longest(opdText(r, r.penalty))}" tabindex="-1">${esc(opdText(r, r.penalty))}</h1>${opdFigs(r)}</div></div>
${dock(go('next', r.step + 1 === r.total ? 'Naar het einde' : 'Volgende opdracht'), (r.again ? '' : link('retry', 'Herkansing')) + link('other', 'Andere straf') + (r.again ? LEAVE : ''))}`;
    },
    final() {
      const r = S.round, won = r.log.filter(l => l.ok), lost = r.log.filter(l => !l.ok), share = won.length / r.total;
      const rows = l => `<ul class="opd-log">${l.map(o => `<li><b>${esc(o.text)}</b>${o.again ? '<small>In de herkansing</small>' : ''}</li>`).join('')}</ul>`;
      return `<div class="stage"><div class="in" style="text-align:center"><p style="margin-inline:auto">Vanaf nu heten jullie</p><h1 class="question" style="--n:${longest(r.name)}" tabindex="-1">${r.name}</h1><p style="margin-inline:auto"><b>${won.length} van de ${r.total} gelukt.</b> ${OPD_SLOT[r.level]}</p>${feest(crowd())}</div></div>
<div class="body"><div class="in">${won.length ? `<section><h2>Dit is gelukt</h2>${rows(won)}</section>` : ''}${lost.length ? `<section><h2>Dit was te moeilijk</h2>${rows(lost)}</section>` : ''}</div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { opdDeal(S.round); S.round.turn++; },
    play() { S.round.timer = { left: Math.abs(S.round.sec), end: null }; runClock(); S.screen = 'play'; },
    ok() { stopClock(); geluid('goed'); this.log(true); },
    fail() { stopClock(); geluid('fout'); this.other(); S.screen = 'failed'; },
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
      geluid('winst', .35); S.screen = 'final';
    }
  }
});
