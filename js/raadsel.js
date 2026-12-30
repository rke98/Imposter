// Duistere raadsels. Een zaak: één speler kent de oplossing, de rest stelt ja-neevragen. Een breinbreker: iedereen denkt na, met de duim als teken.
ART.raadsel = shape('M46 66 66 26 104 10 146 22 170 58 168 102 148 126 146 158 66 162 62 130 44 106z', K, 'transform="translate(7 6)"') + shape('M46 66 66 26 104 10 146 22 170 58 168 102 148 126 146 158 66 162 62 130 44 106z', '#fff') + shape('M146 22 170 58 168 102 148 126 146 158 122 159 128 120 142 94 140 50z', '#d8d2cc')
  + shape('M62 74 92 68 98 98 76 110 60 98zM118 67 148 70 152 94 136 108 114 96z', K) + shape('M106 100 118 124 96 126z', K) + shape('M82 138 88 137 89 161 83 161zM103 137 109 136 110 160 104 160zM124 136 130 135 131 159 125 159z', K)
  + shape('M70 86 82 84 84 96 74 98zM128 82 140 84 140 94 130 96z', '#e3122c') + shape('M20 176 180 166 184 192 24 200z', '#e3122c') + shape('M24 188 184 180 184 192 24 200z', '#a50a20');

// Per regel: titel | verhaal | oplossing | hint 1 | hint 2 | hint 3
const RAADSEL_ZAAK = `
Proost | Een gastheer vult de glazen van zijn familie en brengt een toast uit. Iedereen drinkt uit dezelfde fles. Alleen hij valt dood neer. | Hij had de fles vergiftigd om zijn familie uit te moorden, en vooraf een tegengif genomen. Zijn vrouw had dat door en verving de fles door gewone wijn. Het tegengif is zelf dodelijk voor wie geen gif in het lijf heeft. | Er zat geen gif in de fles. | De gastheer had die avond nog iets anders ingenomen. | Hij was zelf de moordenaar, maar zijn plan werd ontdekt.
In de zon | Een man zet een vakantiefoto online: hij en zijn vrouw naast het zwembad, met grote hoed en cocktail. Een uur later belt iemand de politie. | In zijn zonnebril weerspiegelt het zwembad, met een lichaam erin. Dat is zijn vrouw. De vrouw naast hem is zijn minnares, met de hoed van zijn vrouw op. | Kijk goed naar wat hij draagt. | De vrouw op de foto is niet wie hij zegt. | Er staat nog een derde persoon op de foto.
Geen gehoor | Een man belt elke avond hetzelfde nummer. Er neemt nooit iemand op, en dat is precies wat hij wil. Op een avond neemt er toch iemand op. Hij sterft ter plekke. | Zijn vrouw was een jaar eerder gestorven. Hij belde om haar stem op de voicemail te horen. Haar nummer was aan iemand anders gegeven, en die nam op. Zijn hart begaf het. | Hij belde om iets te horen. | Het nummer was van iemand die er niet meer is. | Een onbekende nam op.
Twintig getuigen | Een vrouw sterft thuis. Twintig collega’s zweren dat haar man toen gewoon aan het werk was, en dat klopt. Toch heeft hij haar vermoord. | Hij werkt bij de noodcentrale. Zijn vrouw belde met een hartaanval en kreeg hem toevallig aan de lijn. Hij stuurde de ambulance naar een verkeerd adres. | Zijn beroep is belangrijk. | Ze leefde nog toen ze hem sprak. | Hij deed gewoon zijn werk, op één detail na.
Het huwelijksgeschenk | Een uur voor haar trouw maakt een bruid een geschenk open. Er zit iets kleins in, met een kaartje: “Veel geluk ermee.” Het huwelijk gaat niet door. | In de doos zat een trouwring met de naam van haar bruidegom erin. Afzender: zijn vrouw. Hij was nooit gescheiden. | Het voorwerp was gebruikt. | De afzender kent de bruidegom heel goed. | Er stond een naam in gegraveerd.
Kurkdroog | Een man ligt verdronken in zijn zetel. Zijn kleren zijn droog en in heel het huis is geen druppel gemorst. | Die middag had zijn broer hem in het zwembad te lang onder water geduwd, zogezegd voor de grap. Hij ging naar huis met water in zijn longen en stikte uren later in zijn zetel. | Hij is thuis gestorven, maar daar begon het niet. | Er was water, vroeger op de dag. | Iemand vond het een goede grap.
Wekelijks bezoek | Een oude vrouw laat haar hele fortuin na aan de man die haar moest vermoorden. Ze wist wie hij was. | Ze was eenzaam en ziek, en had zelf een huurmoordenaar besteld. Hij kreeg het niet over zijn hart en kwam daarna elke week koffie drinken. Hij was de enige die nog langskwam. | De man was een beroeps. | De opdracht kwam van iemand die hij goed leerde kennen. | Hij heeft haar nooit iets aangedaan.
Staande ovatie | Een man sterft voor de ogen van achthonderd mensen. Niemand helpt. Ze staan recht en applaudisseren. | Hij was illusionist en deed een ontsnappingstruc in een waterbak. De truc mislukte. Het publiek dacht dat zijn doodsstrijd bij de act hoorde. | Zijn werk is gevaarlijk. | Het publiek had ervoor betaald. | Iedereen dacht dat het zo hoorde.
Verse bloemen | Elke zondag legt een vrouw bloemen op het graf van een man die ze nooit gekend heeft. Net daardoor vliegt ze in de cel. | Ze had haar echtgenoot vermoord en begraven in een graf dat al klaarlag, onder de kist van een onbekende. De familie van die onbekende vroeg zich af wie die bloemen bracht en schakelde de politie in. | De bloemen waren niet voor de man op de grafsteen. | Haar eigen man is vermist. | In dat graf liggen er twee.
Vijf sterren | Een chirurg bestelt stoofvlees in een restaurant. Het is het beste dat hij ooit at. Hij betaalt, geeft een fooi en belt de politie. | In zijn stoofvlees zat een kleine schroef. Hij herkende ze: hij had ze een jaar eerder zelf in iemands knie gezet. | Hij vond iets op zijn bord. | Zijn beroep verklaart waarom net hij het herkende. | Het stoofvlees was geen rund.
Eerste klas | Een man reist vier uur met het vliegtuig, met zijn vrouw en dochter naast hem. Bij de landing stelt een arts vast dat hij al drie dagen dood is. | Hij was op vakantie gestorven. Een lijk naar huis laten brengen kost een fortuin. Dus zetten ze hem een zonnebril op, duwden hem in een rolstoel het vliegtuig in en zeiden dat hij sliep. | Zijn familie wist het. | Het ging om geld. | Hij had een zonnebril op en stelde geen enkele vraag.
De inbreker | Een man schiet midden in de nacht een indringer neer in zijn slaapkamer. De hele straat noemt hem een held. Een week later zit hij vast voor moord. | De indringer was de minnaar van zijn vrouw. Hij had hem met haar gsm zelf uitgenodigd: “Hij is weg. Het raam staat open.” | De indringer kwam niet om te stelen. | Hij was uitgenodigd. | Zijn vrouw kende de indringer beter dan goed was.
De kalender | Een vrouw meldt ’s avonds dat haar man die ochtend verdwenen is. De agent krijgt een kop koffie in de keuken, ziet niets vreemds en arresteert haar daarna toch. | Aan de muur hing de familiekalender. Ze had alle afspraken van haar man al geschrapt, tot en met zijn tandarts van volgende maand. | Er lag nergens bloed. Het zat in iets heel gewoons. | Ze was iets te goed georganiseerd. | Ze wist meer over de toekomst dan ze kon weten.
Weg voor de middag | Een vrouw ligt ’s ochtends dood voor haar deur. De politie zoekt een wapen. Haar buurman is de dader, maar tegen de middag is het bewijs vanzelf verdwenen. | Het vroor die nacht. De buurman goot emmers water over haar trap, en ’s ochtends ging ze onderuit en brak haar nek. Tegen de middag was het ijs gesmolten. | Het seizoen doet ertoe. | Ze is gevallen. | De buurman was die nacht met emmers in de weer.
Kamer 214 | Een koppel klaagt dat het stinkt in hun hotelkamer. Er wordt drie keer gepoetst. De volgende gasten klagen ook. De derde gast slaapt uitstekend en wordt daarna gearresteerd. | In het bed, onder de matras, lag een lijk. De derde gast klaagde niet over de geur, omdat hij het er zelf in gelegd had. Hij was teruggekomen om het weg te halen. | De geur kwam uit het bed. | De derde gast was er al eens geweest. | Hij had de kamer niet geboekt om te slapen.
De jackpot | Een man wint tien miljoen met de loterij. Tegen middernacht heeft hij geen vrouw, geen werk en geen huis meer. En ook geen tien miljoen. | Zijn collega’s haalden een grap uit: ze gaven hem een lotje met de nummers van vorige week en toonden de oude trekking. Hij schold zijn baas uit, verliet zijn vrouw en stak zijn huis in brand. | Hij heeft alles zelf kapotgemaakt. | Hij dacht dat hij gewonnen had. | Zijn collega’s hebben die avond nog hard gelachen, maar niet lang.
Naar rechts | Een vrouw woont alleen. Ze zit ’s avonds op een datingapp en ziet een knappe man. Ze bekijkt zijn foto, laat haar jas hangen en rent het huis uit. | Op de foto zat hij in haar eigen zetel, met de lamp aan die ze die middag pas gekocht had. Volgens de app was hij nog altijd minder dan honderd meter ver. | Ze kende de man niet, maar wel iets anders op de foto. | De foto was heel recent. | De app toont ook de afstand.
De laatste route | Een verdachte wordt vrijgelaten bij gebrek aan bewijs. Hij start zijn auto op de parking van het politiekantoor. De inspecteur hoort één zin en doet hem de boeien weer om. | De gps zei: “Route naar de steengroeve hervatten?” Daar was die ochtend het lichaam gevonden, en alleen de politie en de dader wisten dat. | Hij zei zelf niets. | De stem kwam uit de auto. | Het ging om een plaats.
De ideale luisteraar | Een man biecht zijn moord op aan de enige persoon die gegarandeerd zwijgt. Een jaar later getuigt die persoon tegen hem. | Hij vertelde het aan een collega die in coma lag. Die hoorde elk woord, en werd wakker. | Het was geen priester en geen advocaat. | De luisteraar kon niet antwoorden. | Er stond een bed.
Goed thuisgekomen | Een man rijdt stomdronken naar huis, zet de auto in de garage en slaapt als een blok. Hij herinnert zich niets, en er is ook geen getuige. Toch vindt de politie meteen het bewijs. | Hij had onderweg iemand aangereden. Het slachtoffer lag nog op het dak van zijn auto. | De politie moest niet ver zoeken. | Er was onderweg iets gebeurd. | Hij was niet alleen thuisgekomen.
Gelukkig nieuwjaar | Een vrouw wordt doodgeschoten op een vol terras. Er staan honderd mensen rond haar. Niemand hoort of merkt iets, tot een halfuur later. | Het was middernacht op oudejaarsavond. Iedereen keek naar het vuurwerk en niemand onderscheidde het schot. Ze zat met een feesthoedje op haar stoel, en iedereen dacht dat ze dronken in slaap gevallen was. | De datum is belangrijk. | Er was die avond heel veel lawaai. | Iedereen keek omhoog.
Het portret | Een verzamelaar koopt een schilderij voor een fortuin. Het hangt nog geen minuut aan zijn muur of hij laat de schilder arresteren. | Het is een portret van zijn zus, met haar arm in het gips. Ze brak die arm op de ochtend van de dag dat ze verdween. Wie haar zo schilderde, moet haar daarna nog gezien hebben. | De vrouw op het schilderij is familie van hem. | Ze is al jaren vermist. | Kijk naar haar arm.
Drie euro korting | Een vrouw krijgt aan de kassa drie euro korting. Ze krijgt er ook dertig jaar cel bij. | Ze had haar vriendin vermoord en gebruikte haar klantenkaart. De politie volgde die kaart al weken. | De korting kreeg ze met een kaart. | Die kaart was niet van haar. | De echte eigenaar van de kaart was vermist.
Zeer realistisch | Een groep vrienden vindt een lijk. Ze gieren van het lachen, maken er een foto mee en geven het bedrijf een prachtige recensie. | Ze speelden een escaperoom met als thema een moord. Ze dachten dat het lijk een pop was. Het was de uitbater, die in zijn eigen decor vermoord was. | Ze hadden ervoor betaald om daar te zijn. | Ze dachten dat het niet echt was. | Ze hadden zestig minuten.
Met zorg verhuisd | Een koppel verhuist naar het zuiden. De vrachtwagen is vier dagen onderweg. Bij aankomst weigert de vrouw om de kleerkast te openen. Haar man glimlacht. | Haar minnaar had zich in de kast verstopt toen haar man onverwacht thuiskwam. Haar man had dat door, timmerde de kast dicht en liet hem als eerste inladen. | In de kast zitten geen kleren. | De man kwam die dag te vroeg thuis. | De kast was dichtgespijkerd.
De mooiste speech | De getuige houdt op een huwelijk een hilarische speech over een wilde nacht met de bruidegom. Iedereen lacht. Nog voor het dessert wordt de bruidegom opgepakt. | De vader van de bruid is inspecteur. De nacht uit de speech was de nacht van een onopgeloste overval, en de bruidegom had altijd gezworen dat hij toen thuis in bed lag. | Een van de gasten luisterde heel aandachtig. | De datum van die nacht was belangrijk. | De bruidegom had over die nacht al eens een verklaring afgelegd.
Een laatste telefoontje | Een vrouw is die middag begraven. ’s Nachts belt ze haar man. Hij neemt op, luistert, en legt neer. | Ze waren samen van plan de levensverzekering op te lichten: zij nam een middel waardoor ze dood leek, hij zou haar ’s nachts opgraven. Hij besloot dat het geld alleen beter zou smaken. | Ze leefde echt nog. | Hij was niet verbaasd dat ze belde. | Ze belde niet van ver weg.
Beterschap | Een man neemt elke avond trouw zijn medicijnen en wordt alsmaar zieker. Op een dag stopt hij ermee, en hij geneest. Zijn vrouw is ontroostbaar. | Zijn vrouw vergiftigde hem al maanden via die pillen. Ze huilde om de erfenis. | De medicijnen waren niet wat hij dacht. | Zij legde ze elke avond klaar. | Ze had al uitgerekend wat ze zou erven.
De bekentenis | Een man bekent een moord die hij niet gepleegd heeft. Als hij vijftien jaar krijgt, kan hij zijn lach amper inhouden. | Op hetzelfde ogenblik had hij aan de andere kant van het land een heel gezin uitgemoord. Zijn valse bekentenis was zijn alibi. | Hij had er voordeel bij om schuldig te zijn. | Het tijdstip van de moord is belangrijk. | Hij had die nacht wel degelijk iets gedaan.
Augustus | Midden in augustus wordt in een weiland een bevroren lijk gevonden. Het is dertig graden en er is in de wijde omtrek geen huis, geen auto en geen diepvries. | Hij was een verstekeling in het landingsgestel van een vliegtuig. Op tien kilometer hoogte vroor hij dood, en hij viel eruit toen de wielen naar buiten kwamen. | Hij is daar niet naartoe gewandeld. | Hij was op reis, zonder ticket. | Kijk omhoog.
Even naar het toilet | Een man zegt op café dat hij even naar het toilet gaat. Zijn vrienden zien hem nooit meer terug. Twaalf jaar later komt hij toch weer boven, vlak naast het café. | Hij kroop langs het toiletraam naar buiten om de rekening niet te betalen. Hij viel in een bouwput, en ’s ochtends werd daar beton gestort. Twaalf jaar later werd het gebouw gesloopt. | Hij wou iets vermijden. | Hij ging niet langs de deur naar buiten. | Naast het café werd er gebouwd.
Een koopje | Een man koopt een tweedehandsauto voor een spotprijs. Een week later wordt hij gearresteerd voor moord, terwijl hij onschuldig is. De verkoper had daarop gerekend. | De verkoper had in die auto zijn vrouw vermoord. Hij verkocht hem met de sporen er nog in, en tipte daarna zelf de politie. | De prijs was niet zomaar laag. | Er zat nog iets in de auto. | De tip kwam van iemand die de auto goed kende.
`;
// Per regel: titel | vraag | oplossing | hint 1 | hint 2
const RAADSEL_BREIN = `
De weduwe | Mag een man trouwen met de zus van zijn weduwe? | Nee, want hij is dood. Anders was zijn vrouw geen weduwe. | De wet doet er niet toe. | Lees het laatste woord nog eens.
De beste koop | Wie het maakt, heeft het niet nodig. Wie het koopt, gebruikt het niet. Wie het gebruikt, weet het niet. Wat is het? | Een doodskist. | Je gebruikt het maar één keer. | De gebruiker ligt.
Erger dan de duivel | De armen hebben het. De rijken hebben het nodig. Als je het eet, ga je dood. Wat is het? | Niets. | Het is geen voorwerp. | Kijk eens op een leeg bord.
De crash | Een vliegtuig stort neer, precies op de grens tussen twee landen. In welk land worden de overlevenden begraven? | Nergens. Overlevenden begraaf je niet. | Het land maakt niet uit. | Lees traag.
Drie glazen | Twee vaders en twee zonen drinken elk een whisky aan de toog. Er staan maar drie glazen, en niemand deelt. Hoe kan dat? | Ze zijn met drie: grootvader, vader en zoon. De middelste is allebei. | Tel de mensen, niet de rollen. | Iemand is twee keer geteld.
De verdwenen euro | Drie vrienden betalen elk 10 euro voor een fles, samen 30. De ober brengt 5 euro terug, steekt er zelf 2 in zijn zak en geeft elk 1 euro. Ze betaalden dus elk 9 euro, samen 27. De ober heeft er 2. Dat is 29. Waar is de laatste euro? | Er is geen euro weg. De 2 euro van de ober zitten al in die 27: 25 voor de fles en 2 voor hem. Tel er de 3 euro bij die ze terugkregen, en je hebt 30. | Zoek niet naar de euro, maar naar de foute optelling. | Moet je die 2 euro er wel bij tellen?
De fles | Een fles wijn kost 10 euro. De wijn kost 9 euro meer dan de lege fles. Hoeveel kost de lege fles? | 50 cent. De wijn kost dan 9,50 euro, precies 9 euro meer. | Het is niet 1 euro. | Reken je antwoord na: hoe groot is het verschil?
Dronken naar huis | Een man wankelt van het café naar huis. Hij zet telkens drie stappen vooruit en dan twee achteruit. Zijn deur is 20 stappen ver. Na hoeveel stappen staat hij er? | Na 88 stappen. Na 17 rondjes van vijf stappen staat hij op 17. Met de volgende drie stappen vooruit is hij er. | Het is niet 100. | Op het einde moet hij niet meer achteruit.
Vier op de brug | Vier dronken vrienden moeten in het donker over een brug. Ze hebben één zaklamp, en die moet altijd mee. De brug houdt twee mensen. Ze hebben 1, 2, 5 en 10 minuten nodig, en een duo gaat zo traag als de traagste. Wat is de snelste tijd? | 17 minuten. Eerst 1 en 2 (2 min.), 1 brengt de lamp terug (1), dan 5 en 10 samen (10), 2 brengt de lamp terug (2), en 1 en 2 gaan samen (2). | Het kan sneller dan 19 minuten. | Laat de twee traagsten samen gaan.
De vergiftigde fles | Een van je acht flessen wijn is vergiftigd. Het gif werkt pas na een dag, en morgen is het feest. Hoeveel proevers heb je minstens nodig om de juiste fles te vinden? | Drie. Elke proever drinkt van een andere combinatie van flessen. Met drie mensen die sterven of blijven leven, zijn er acht mogelijke uitkomsten: één per fles. | Een proever mag van meer dan één fles drinken. | Hoeveel uitkomsten zijn er als elke proever kan sterven of overleven?
Drie leugenaars | Anna zegt dat Bert liegt. Bert zegt dat Carla liegt. Carla zegt dat Anna en Bert allebei liegen. Wie spreekt de waarheid? | Alleen Bert. Als Anna eerlijk was, zou Carla ook eerlijk zijn, maar die noemt Anna een leugenaar. Als Carla eerlijk was, zou Bert liegen en had Anna dus gelijk. | Er is maar één iemand eerlijk. | Ga er telkens van uit dat één van hen gelijk heeft, en kijk of het klopt.
Twee bewakers | Je zit in een cel met twee deuren: vrijheid of dood. Bij elke deur staat een bewaker. De ene liegt altijd, de andere nooit, en je weet niet wie wie is. Je mag één vraag stellen. Welke? | “Welke deur zou de andere bewaker aanwijzen als vrijheid?” Neem dan de andere deur. Beiden wijzen naar de dood. | Laat beide bewakers hetzelfde antwoord geven. | Vraag de ene naar de andere.
De drie deuren | Achter een van drie deuren staat een sportwagen, achter de andere twee een geit. Je kiest een deur. De spelleider weet waar de auto staat, opent een andere deur en toont een geit. Mag je wisselen, doe je dat dan? | Ja. Wisselen wint in twee op de drie gevallen. Je eerste keuze was maar één keer op drie juist, en dat verandert niet als er een deur opengaat. | Het is geen vijftig procent kans. | Hoe groot was de kans dat je eerste keuze fout was?
De barman controleert | De regel: wie alcohol drinkt, is minstens 18. Je ziet vier gasten. Een drinkt bier, een drinkt cola, een is 25 en een is 16. Bij wie moet je iets controleren? | Bij de bierdrinker (hoe oud?) en bij de gast van 16 (wat zit er in dat glas?). De andere twee kunnen de regel niet breken. | Het zijn er twee. | Wie van de vier kan de regel eigenlijk breken?
Wit en rood | Je doet een lepel rode wijn in een glas witte. Je roert, en doet een even grote lepel van het mengsel terug bij de rode. Zit er nu meer rood in de witte, of meer wit in de rode? | Evenveel. Beide glazen zijn weer even vol, dus wat er aan rood weg is, is vervangen door precies evenveel wit. | Je moet niets uitrekenen. | Hoe vol zijn de glazen op het einde?
Vier liter | Je hebt een vat rum, een kan van 5 liter en een kan van 3 liter, zonder maatstreepjes. Hoe meet je precies 4 liter af? | Vul de 5 en giet over in de 3. Er blijft 2 over. Maak de 3 leeg en giet die 2 erin. Vul de 5 opnieuw en giet over tot de 3 vol is: er gaat 1 liter uit, dus er blijft 4 over. | Teruggieten in het vat mag. | Zorg dat er 2 liter in de kleine kan zit.
Twee touwen | Je hebt twee touwen. Elk brandt in precies een uur op, maar niet gelijkmatig. Hoe meet je 45 minuten? | Steek het eerste touw aan beide kanten aan en het tweede aan één kant. Is het eerste op, dan is er een halfuur om. Steek nu ook de andere kant van het tweede aan: dat is nog een kwartier. | Een touw heeft twee uiteinden. | Begin met een halfuur.
Drie schakelaars | Beneden zijn drie schakelaars. Eén ervan bedient een gloeilamp op zolder, die je beneden niet ziet. Je mag maar één keer naar boven. Hoe weet je welke het is? | Zet de eerste tien minuten aan en weer uit. Zet de tweede aan en ga kijken. Brandt de lamp, dan is het de tweede. Is ze uit maar warm, de eerste. Is ze koud, de derde. | Kijken is niet genoeg. | Een gloeilamp geeft niet alleen licht.
De valse munt | Je hebt negen gouden munten. Eén is vals en iets zwaarder. Je hebt een balans. Hoe vaak moet je minstens wegen om zeker de valse te vinden? | Twee keer. Leg drie tegen drie. Je weet dan in welk groepje van drie hij zit. Leg daarna één tegen één. | Leg niet alles op de balans. | Maak drie groepjes.
De kelder van de smokkelaar | Er staan drie kisten: “gin”, “rum” en “gin en rum”. Alle drie de etiketten zijn fout. Je mag één fles uit één kist nemen. Uit welke, zodat je alles weet? | Uit de kist “gin en rum”. Die is zeker niet gemengd, dus je fles vertelt meteen wat erin zit. Omdat ook de andere etiketten fout zijn, volgt de rest vanzelf. | Alle etiketten zijn fout, zonder uitzondering. | Welke kist kan zeker niet gemengd zijn?
Handen schudden | Tien mensen komen op een feest en geven elkaar allemaal één keer een hand. Hoeveel handdrukken zijn dat? | 45. Iedereen schudt negen handen, samen negentig, maar elke handdruk telt voor twee mensen. | Het is minder dan 90. | Een handdruk doe je met twee.
Zelfde verjaardag | Hoeveel gasten moet je uitnodigen om meer kans te hebben dat er twee op dezelfde dag jarig zijn dan dat iedereen een andere dag heeft? | 23. Met 23 gasten kun je al 253 verschillende duo’s vormen. | Het zijn er veel minder dan 183. | Het aantal ligt tussen 15 en 30. Elke gok die één ernaast zit, telt.
Het jacht | Aan een jacht hangt een ladder met de onderste sport net boven het water. De sporten staan 30 cm uit elkaar. Het water stijgt 20 cm per uur. Na hoeveel uur staan er drie sporten onder water? | Nooit. Het jacht stijgt gewoon mee. | Je moet niet rekenen. | Een jacht drijft.
Oudejaar | “Eergisteren was ik 38, en volgend jaar word ik 41.” De man liegt niet. Hoe kan dat? | Hij is jarig op 31 december en zegt dit op 1 januari. Eergisteren was hij nog 38, gisteren werd hij 39, eind dit jaar wordt hij 40, en volgend jaar 41. | De datum waarop hij het zegt, is belangrijk. | Hij was gisteren jarig.
Loon naar werken | Je baas verhoogt je loon met 50 procent. Een maand later verlaagt hij het met 50 procent. Ben je er beter of slechter aan toe dan in het begin, en hoeveel? | Slechter: je verliest een kwart. Van 100 naar 150, en de helft daarvan is 75. | Het is niet gelijk. | Reken het uit met 100 euro.
Eén lucifer | Je komt verkleumd een donkere hut binnen met één lucifer. Er zijn een kaars, een olielamp en een haard. Wat steek je eerst aan? | De lucifer. | Het is geen van de drie. | Wat heb je daarvoor nodig?
Zes dochters | Een man heeft zes dochters. Elke dochter heeft één broer. Hoeveel kinderen heeft hij? | Zeven. Ze delen allemaal dezelfde broer. | Het zijn er geen twaalf. | Wie is de broer van de tweede dochter?
De dokter | Een dokter verliest een broer. Maar de man die gestorven is, had geen broer. Hoe kan dat? | De dokter is een vrouw: hij had een zus. | Niemand liegt, en iedereen is echte familie. | Hoe ziet de dokter in je hoofd eruit?
Breekbaar | Zodra je mijn naam uitspreekt, ben ik gebroken. Wat ben ik? | De stilte. | Je kunt me niet vastnemen. | In een bibliotheek ben ik verplicht.
Verdeel en verlies | Als je mij hebt, wil je me delen. Als je me deelt, heb je me niet meer. Wat ben ik? | Een geheim. | Geld is het niet. | Vanavond zijn er al een paar gesneuveld.
Van jou, voor anderen | Het is van jou, maar anderen gebruiken het vaker dan jij. Wat is het? | Je naam. | Je draagt het je hele leven mee. | Je kreeg het van je ouders.
Hoe meer, hoe minder | Hoe meer er van mij is, hoe minder je ziet. Wat ben ik? | Duisternis. | Ik kom elke dag terug. | Een schakelaar jaagt me weg.
Groter en groter | Hoe meer je ervan wegneemt, hoe groter het wordt. Wat is het? | Een gat. | Je kunt erin vallen. | Een doodgraver maakt er elke week een paar.
Het touw | Er ligt een touw strak rond de evenaar. Je maakt het één meter langer en tilt het overal even hoog op. Kan er een kat onderdoor? | Ja. Het touw hangt overal 16 centimeter hoog, want een meter extra omtrek geeft een meter gedeeld door twee keer pi extra straal. Hoe groot de bol is, maakt niet uit. | Je gevoel liegt. | Denk aan de formule voor de omtrek van een cirkel.
Vol om middernacht | In een vat verdubbelt een schimmel elke minuut. Om middernacht is het vat vol. Wanneer was het halfvol? | Eén minuut voor middernacht. | Het was niet halverwege de avond. | Denk achteruit.
De laatste loper | Je loopt een wedstrijd en haalt vlak voor de streep de tweede in. Op welke plaats eindig je? | Tweede. Je neemt de plaats over van wie je inhaalt. | Je hebt niet gewonnen. | Wie loopt er nog voor je?
`;
const raadselLees = (s, h) => s.trim().split('\n').map(l => { const [t, v, o, ...hints] = l.split(' | '); return { t, v, o, hints: hints.slice(0, h) }; });
const RAADSELS = { zaak: raadselLees(RAADSEL_ZAAK, 3), brein: raadselLees(RAADSEL_BREIN, 2) };
const RAADSEL_JOKER = 'Zeg alleen “ja”, “nee” of “maakt niet uit”.';

const raadselZaak = r => r.soort === 'zaak';
const raadselWaard = r => 3 - Math.min(2, r.hint); // zonder hulp 3 punten, met één hint 2, daarna 1
const raadselBewaker = r => S.players[(r.start + r.step) % S.players.length];
const raadselSpeurders = r => raadselZaak(r) ? S.players.filter(p => p.id !== raadselBewaker(r).id) : S.players;
const raadselPunten = n => n === 1 ? '1 punt' : n + ' punten';
function raadselNieuw(r) {
  r.q = fresh(RAADSELS[r.soort], q => q.t); r.hint = 0; r.wie = []; r.turn++;
  S.screen = raadselZaak(r) ? 'geef' : 'vraag';
}
const raadselHints = r => r.hint ? `<ul class="mis-log raad-hints">${r.q.hints.slice(0, r.hint).map((h, i) => `<li><b>Hint ${i + 1}.</b> ${h}</li>`).join('')}</ul>` : '';

GAMES.push({
  id: 'raadsel', group: 'beleven', name: 'Duistere raadsels', min: 2, time: '15 tot 30 minuten',
  pitch: 'Een lijk, een vreemd verhaal en alleen ja-neevragen.',
  steps: [
    ['Kies je raadsels', 'Bij de zaken reconstrueren jullie samen een misdaad. Breinbrekers zijn korter: logica, woorden en valstrikken.'],
    ['Een zaak: één iemand weet alles', 'De app duidt een bewaker aan. Die leest het verhaal hardop voor en ziet als enige de oplossing. De anderen stellen vragen, de bewaker antwoordt alleen met ja, nee of maakt niet uit.'],
    ['Een breinbreker: iedereen denkt mee', 'Leg de gsm in het midden. Weet je het? Steek je duim op en zwijg, zodat de rest nog kan zoeken. Zeg de antwoorden pas als iedereen klaar is.'],
    ['Loopt het vast?', 'Neem een hint. Dat kost wel een punt. Wie het echt niet vindt, geeft op en krijgt de oplossing.']
  ],
  points: 'Wie het raadsel kraakt, krijgt 3 punten. Na één hint nog 2, na twee hints nog 1. Vonden jullie het samen, duid dan iedereen aan die hielp.',
  defaults: { soort: 'zaak', n: 3 },
  options: () => choice('Welke raadsels?', 'soort', [['zaak', 'Zaken'], ['brein', 'Breinbrekers']], opt().soort === 'zaak' ? 'Eén speler kent de oplossing, de rest ondervraagt. Reken op vijf tot tien minuten per zaak.' : 'Iedereen denkt tegelijk na. Reken op een paar minuten per raadsel.')
    + choice('Hoeveel raadsels?', 'n', [[3], [5], [8]]),
  hide: { geheim: 'geef' },
  start() {
    S.round = { step: 0, turn: 0, total: opt().n, soort: opt().soort, start: rnd(S.players.length), pts: {}, log: [] };
    raadselNieuw(S.round);
  },
  views: {
    geef: () => passTo(raadselBewaker(S.round), `Zaak ${S.round.step + 1} van ${S.round.total}. Geef de gsm aan`, 'open', 'Open het dossier', '<p>Jij bewaakt de oplossing. De anderen kijken niet mee.</p>'),
    geheim() {
      const r = S.round, q = r.q;
      return `<div class="stage"><div class="in"><p>Lees dit hardop voor</p><h1 class="raad-kop" style="--n:${longest(q.t)}" tabindex="-1">${q.t}</h1><p class="raad-tekst">${q.v}</p>${r.hint ? '' : `<p>${link('swap', 'Andere zaak')}</p>`}</div></div>
<div class="body"><div class="in"><section><h2>Alleen voor jou</h2><p>${q.o}</p><p class="note"><b>${RAADSEL_JOKER}</b></p></section>
<section><h2>Hints</h2>${raadselHints(r) || '<p>Zitten ze vast? Geef dan een hint en lees die voor.</p>'}${r.hint < q.hints.length ? link('hint', r.hint ? 'Nog een hint' : 'Geef een hint') : ''}</section></div></div>
${dock(go('kraak', 'De zaak is opgelost'), link('op', 'Ze geven op') + LEAVE)}`;
    },
    vraag() {
      const r = S.round, q = r.q;
      return `<div class="stage" style="flex:1"><div class="in"><p>Raadsel ${r.step + 1} van ${r.total}</p><h1 class="raad-kop" style="--n:${longest(q.t)}" tabindex="-1">${q.t}</h1><p class="raad-tekst">${q.v}</p>${raadselHints(r)}${r.hint < q.hints.length ? `<p>${link('hint', r.hint ? 'Nog een hint' : 'Geef een hint')}</p>` : ''}<p class="note">Weet je het? Duim omhoog, en zwijg.</p></div></div>
${dock(go('kraak', 'Toon de oplossing'), link('swap', 'Ander raadsel') + LEAVE)}`;
    },
    oplossing() {
      const r = S.round, q = r.q;
      return `<div class="stage" style="flex:1"><div class="in"><p>${q.t}</p><h1 tabindex="-1">${raadselZaak(r) ? 'Zo is het gegaan' : 'De oplossing'}</h1><p class="raad-tekst">${q.o}</p><details class="raad-terug"><summary>Lees ${raadselZaak(r) ? 'het verhaal' : 'de vraag'} opnieuw</summary><p>${q.v}</p></details></div></div>
${dock(r.op ? go('niemand', 'Verder') : go('wie', raadselZaak(r) ? 'Wie heeft dit gekraakt?' : 'Wie had het juist?'), r.op ? '' : link('niemand', 'Niemand'))}`;
    },
    wie() {
      const r = S.round, n = r.wie.length;
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">${raadselZaak(r) ? 'Wie heeft dit gekraakt?' : 'Wie had het juist?'}</h1><p>${raadselZaak(r) ? 'Duid iedereen aan die de doorbraak bracht.' : 'Wees eerlijk. Duid iedereen aan die het wist.'} Goed voor ${raadselPunten(raadselWaard(r))}.</p>${pickList(raadselSpeurders(r), r.wie)}</div></div>
${dock(go('geefPunten', n ? `Geef ${raadselPunten(raadselWaard(r))}` : 'Duid eerst iemand aan', !n), link('niemand', 'Niemand'))}`;
    },
    final() {
      const r = S.round, best = Math.max(0, ...Object.values(r.pts)), top = S.players.filter(p => best && r.pts[p.id] === best), ok = r.log.filter(l => l.wie.length).length;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${!top.length ? 'Alles bleef onopgelost' : top.length === S.players.length ? 'Jullie zijn even scherp' : top.length > 3 ? 'Een gedeelde eerste plaats' : `${esc(list(top.map(nameOf)))} ${top.length > 1 ? 'denken' : 'denkt'} het scherpst`}</h1><p style="margin-inline:auto">${ok} van de ${r.total} opgelost.</p>${top.length ? feest(`<div class="duo ${top.length > 2 ? 'small' : ''}">${top.slice(0, 8).map(p => fig(p)).join('')}</div>`) : crowd()}</div></div>
<div class="body"><div class="in"><section><h2>Scorebord</h2>${ranking(r.pts)}</section><section><h2>Jullie raadsels</h2><ul class="mis-log">${r.log.map(l => `<li><b>${l.t}</b> ${l.wie.length ? `Opgelost door ${esc(list(l.wie.map(nm)))}.` : 'Niet opgelost.'}</li>`).join('')}</ul></section></div></div>
${dock(go('start', 'Nog een ronde'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    open() { S.screen = 'geheim'; },
    hint() { const r = S.round; r.hint++; lock(400); },
    swap() { raadselNieuw(S.round); },
    kraak() { S.round.op = false; S.screen = 'oplossing'; },
    op() { S.round.op = true; S.screen = 'oplossing'; },
    wie() { S.screen = 'wie'; },
    pick(v) { const r = S.round, id = +v; r.wie = r.wie.includes(id) ? r.wie.filter(x => x !== id) : [...r.wie, id]; },
    niemand() { S.round.wie = []; this.verder(); },
    geefPunten() {
      const r = S.round, n = raadselWaard(r);
      for (const id of r.wie) { r.pts[id] = (r.pts[id] || 0) + n; addScore(id, n); }
      this.verder();
    },
    verder() {
      const r = S.round;
      r.log.push({ t: r.q.t, wie: r.wie });
      if (++r.step < r.total) return raadselNieuw(r);
      beep(990, 500); S.screen = 'final';
    }
  }
});
