// Ontspoord verhaal: elk schrijft één zin en ziet alleen de vorige.
ART.verhaal = shape('M52-6 150-12 158 96 60 102z', K, 'transform="translate(6 4)"') + shape('M52-6 150-12 158 96 60 102z', '#fff')
  + shape('M66 12 138 7 139 17 67 22z', K) + shape('M64 30 144 25 146 45 66 50zM66 57 140 52 142 71 68 76z', '#ff5442')
  + shape('M14 82 186 74 190 100 18 108z', K) + shape('M4 78 18 77 22 114 8 115zM182 68 196 67 200 104 186 105z', '#ffd21f')
  + shape('M30 100 172 94 194 204 6 204z', '#e3122c') + shape('M140 95 172 94 194 204 150 204z', '#a50a20') + shape('M44 116 160 111 176 184 28 188z', K)
  + '<g fill="#fff">' + [[56, 131], [80, 130], [104, 129], [128, 128], [151, 127], [51, 150], [77, 149], [104, 148], [130, 147], [156, 146]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7.500"/>`).join('') + '</g>' + shape('M56 166 150 162 152 175 54 179z', '#ffd21f');

const VERHAAL_OPEN = [
  'Niemand in de straat wist wat de buurman in zijn garage verborg, tot het begon te ruiken.',
  'Om drie uur ’s nachts ging de bel, en voor de deur stond mijn ex met een schop.',
  'De burgemeester had maar één regel, en die werd vanochtend door zijn eigen vrouw overtreden.',
  'Toen oma stierf, bleek ze drie echtgenoten te hebben, en ze waren alle drie op de begrafenis.',
  'Het was de eerste dag van de vakantie en de camping stond al in brand.',
  'In de laatste bus van de avond zat maar één andere passagier, en die droeg mijn jas.',
  'De slager verkocht al jaren hetzelfde gehakt, tot iemand vroeg wat erin zat.',
  'De bruidegom was er, de taart was er, maar van de bruid lag alleen nog een schoen in de kerk.',
  'Al veertig jaar bleef de achterste kamer van het café op slot, en vanavond stond de deur open.',
  'Het pakje was niet voor mij, maar ik had het al opengemaakt.',
  'De priester luisterde naar mijn biecht en vroeg toen om een voorschot.',
  'De lift stopte tussen de derde en de vierde verdieping, en toen begon mijn baas te huilen.',
  'Ik had gezegd dat ik dokter was, en dat was mijn eerste fout.',
  'In het hotel was alles perfect, behalve dat er al iemand in ons bed lag.',
  'Alles was goed gegaan als niemand het licht had aangedaan.',
  'De waarzegster keek in haar kaarten, werd bleek en gaf me mijn geld terug.',
  'Op mijn eerste werkdag kreeg ik een pistool, een bonnetje en geen enkele uitleg.',
  'De hond kwam terug van zijn wandeling met een hand in zijn bek.',
  'We hadden de tent eindelijk recht, en toen hoorden we iemand graven.',
  'De inbreker had aan alles gedacht, behalve aan de vrouw des huizes.',
  'Op de foto van het familiefeest stond iemand die al tien jaar dood was.',
  'De taxichauffeur nam de verkeerde afslag, glimlachte en deed de deuren op slot.',
  'Mijn dubbelganger bleek een veel beter seksleven te hebben dan ik.',
  'De huwelijksnacht begon met een misverstand en eindigde met de brandweer.',
  'Het testament telde één zin, en die was een belediging.',
  'Ik werd wakker met een trouwring aan, in een land waar ik nooit geweest was.',
  'De dokter bekeek de foto van mijn buik en vroeg of ik onlangs een sleutel had ingeslikt.',
  'Mijn therapeut nam ontslag na onze eerste sessie.',
  'De liefdesbrief was duidelijk, alleen lag hij in de brievenbus van zijn vrouw.',
  'Het hele dorp hield de adem in toen de weduwe begon te lachen.',
  'In de koffer van de huurauto lag een zak geld en een half opgegeten broodje.',
  'Na drie weken op het onbewoonde eiland stemden we over het menu.',
  'Niemand op het bedrijfsfeest kon zich herinneren wie de copier had besteld, laat staan die stripper.',
  'De begrafenisondernemer telde zijn klanten en kwam er één te veel uit.',
  'Vader zei altijd dat je een lijk nooit alleen moet verhuizen.',
  'Het etentje bij mijn schoonouders verliep vlot, tot iemand de kelderdeur opendeed.',
  'De swingersclub had alleen nog plaats op dinsdag, en dinsdag was ook de dag van mijn ouders.',
  'Ze had hem vier keer verlaten, en deze keer nam ze zijn paspoort mee.',
  'Om twee uur ’s nachts belde de politie met goed nieuws en een vreemde vraag.',
  'De minister had zijn toespraak klaar, maar niet zijn broek aan.',
    'De moordenaar had zijn verontschuldigingen al klaar, maar niemand vroeg ernaar.', 'Om middernacht ging in het lege rusthuis alle verlichting aan, en iemand riep bingo.', 'Mijn vrouw was al drie dagen vermist toen ze een vakantiefoto stuurde.', 'De chirurg telde zijn instrumenten na de operatie, en telde toen nog eens.', 'Het contract was duidelijk: één ziel, twee handtekeningen en een gratis weekend aan zee.',
    'Op de reünie ontbrak alleen de jongen die we toen in de kast hadden opgesloten.', 'De tolk vertaalde al een uur niet wat de president echt zei.', 'Hij noemde het liefde, de rechter noemde het stalking, en ik noemde het dinsdag.', 'De nieuwe huurder betaalde stipt, sprak nooit en kocht elke week een vat zuur.', 'Achter de spiegel in onze slaapkamer zat een tweede kamer, met een stoel en een camera.',
    'De non had haar gelofte op één punt nagelaten te lezen.', 'Er stonden vier borden op tafel, en we waren maar met drie.', 'Vlak voor de executie vroeg de veroordeelde wie er dan voor zijn katten zou zorgen.', 'De sekteleider bleek allergisch te zijn aan de heilige geit.', 'Ik erfde een kasteel, een schuld en een man in de kelder.',
    'De huwelijksreis was geboekt voor twee, maar we vertrokken met drie.'
];
const VERHAAL_TAAK = [
  'Er moet een dier in voorkomen.', 'Iemand begint te huilen.', 'Er vloeit bloed.', 'Iemand vertelt een leugen.', 'Er gaat iets kapot.', 'Er moet een geluid in, zoals “krak” of “plof”.',
  'Iemand zegt iets, tussen aanhalingstekens.', 'Er moet een getal boven de honderd in.', 'Er duikt een beroemdheid op.', 'Het begint plots te stinken.', 'Stel een vraag.', 'Noem een kledingstuk.',
  'Iemand valt.', 'Er moet een misdaad in voorkomen.', 'Iemand wordt verliefd.', 'Gebruik het woord “helaas”.', 'Gebruik het woord “alimentatie”.', 'Gebruik het woord “stiekem”.', 'Gebruik het woord “minnares”.', 'Gebruik het woord “string”.',
  'Gebruik het woord “ambtenaar”.', 'Gebruik het woord “bovendien”.', 'Gebruik het woord “kettingzaag”.', 'Er belt iemand op.', 'Het weer slaat om.', 'Er verschijnt een familielid.', 'Er moet een plaats uit eigen land in voorkomen.',
  'Er moet een ver land in voorkomen.', 'Er moet een lichaamsdeel in voorkomen.', 'Iemand trekt iets uit.', 'Er wordt iets gestolen.', 'Iemand wordt gechanteerd.', 'Er moet een voertuig in voorkomen.', 'Begin je zin met “Plots”.',
  'Begin je zin met “Volgens de politie”.', 'Begin je zin met “Gelukkig”.', 'Begin je zin met “Wat niemand wist”.', 'Begin je zin met “Drie jaar later”.', 'Begin je zin met “Ondertussen”.', 'Houd het op hoogstens vijf woorden.',
  'Gebruik minstens vijftien woorden.', 'Laat iemand iets heel doms doen.', 'Schrijf alsof het een sportverslag is.', 'Schrijf alsof het een weerbericht is.', 'Schrijf alsof het een erotische roman is.', 'Schrijf alsof het een recept is.',
  'Laat iemand uit deze kamer de slechterik zijn.', 'Er moet een beroep in voorkomen.', 'Iemand verkleedt zich.', 'Er moet een meubelstuk in voorkomen.', 'Er wordt vreemdgegaan.', 'Iemand heeft dringend een toilet nodig.', 'Er zit iets in een doos.',
  'Overdrijf schandalig.', 'Laat twee woorden op elkaar rijmen.', 'Er gaat iemand dood.', 'Iemand onthult een geheim.', 'Er komt een nieuw personage bij, met een naam.', 'Er wordt ruzie gemaakt om iets kleins.', 'Er moet een wapen in voorkomen.',
    'Er duikt een lijk op, of een deel ervan.', 'Iemand wordt vergiftigd.', 'Laat een personage iets heel verkeerds begrijpen.', 'Er blijkt een tweede gezin te bestaan.', 'Iemand loopt naakt door het beeld.',
    'Begin je zin met “Tot ieders walging”.', 'Begin je zin met “De advocaat glimlachte en”.', 'Begin je zin met “Zijn moeder had het al gezegd”.', 'Gebruik het woord “kelder”.', 'Gebruik het woord “losgeld”.',
    'Gebruik het woord “obductie”.', 'Gebruik het woord “orgie”, maar het mag onschuldig zijn.', 'Schrijf alsof het een contactadvertentie is.', 'Schrijf alsof je onder ede staat.', 'Schrijf alsof het een overlijdensbericht is.',
    'Iemand blijkt al die tijd dood te zijn.', 'Er wordt iets begraven.', 'Iemand biecht op bij de verkeerde persoon.', 'Laat iemand uit deze groep opduiken, in een beschamende situatie.', 'Er breekt brand uit, en niemand vindt dat erg.',
    'Vermeld een prijs in euro.', 'Laat het heel even romantisch worden.', 'Iemand verliest een lichaamsdeel.', 'Draai alles om: wat we dachten, klopt niet.'
];
const VERHAAL_SLOT = [
  'Laat het goed aflopen, maar niet voor iedereen.', 'Eindig met een wijze les.', 'Eindig met een huwelijk.', 'Laat iemand het laatste woord zeggen.', 'Laat zien wie er al die tijd achter zat.', 'Eindig in bed.',
  'Laat de deur open voor een vervolg.', 'Eindig met een begrafenis.', 'Laat iemand wakker worden, maar het was geen droom.', 'Eindig met een knal.', 'Vertel wat er vandaag nog van te zien is.', 'Eindig in de gevangenis.',
  'Zorg dat iemand er schatrijk van wordt.', 'Eindig met de woorden “en daarom doen we dat nooit meer”.', 'Laat het verhaal opnieuw beginnen.', 'Eindig met een dier dat het beter weet.',
    'Laat de rechter het laatste woord hebben.', 'Zorg dat de verkeerde betaalt.', 'Eindig met een rekening.', 'Laat iedereen sterven, behalve de saaiste.', 'Eindig met wat er op de grafsteen staat.',
    'Laat de moeder van iemand binnenkomen.', 'Eindig met een stem achter de deur.', 'Eindig met de woorden “en de hond wist het”.'
];
// Kant-en-klare zinnen, voor wie niet wil typen. Ze passen achter eender welke zin.
const VERHAAL_ZIN = [
  'En precies op dat moment ging de telefoon.',
  'Gelukkig had iemand een kettingzaag bij.',
  'Pas toen viel op dat er al een uur niemand meer ademde in de hoek.',
  'De buurvrouw zag alles, en ze had haar verrekijker niet voor niets gekocht.',
  'Er lag plots een vinger in het bestek.',
  'Wie goed keek, zag dat er een geit op de achterbank zat.',
  'Drie jaar later kwam daar een rechtszaak van.',
  'Het rook naar verbrand haar en goedkope parfum.',
  '“Dat is niet mijn onderbroek”, zei iemand iets te snel.',
  'Volgens de politie was dat het moment waarop het fout liep.',
  'Niemand durfde te zeggen dat het de verkeerde kist was.',
  'Toen viel er een brief uit de jas, in het handschrift van een dode.',
  'Er werd geklopt, drie keer kort en één keer lang.',
  'De ambulance reed eerst nog langs de frituur.',
  'Achteraf bleek dat de hond al die tijd de leiding had.',
  'Iemand lachte, en dat was het begin van de vechtpartij.',
  'Het bloed kwam gelukkig van iemand anders.',
  'Ondertussen stond de minnares nog altijd in de kast.',
  'Dat kostte precies 4.312 euro, zonder btw.',
  'De priester trok zijn schoenen uit en zei dat hij dit al eens had meegemaakt.',
  'Er zat maar één ding op: alles begraven en naar Spanje vertrekken.',
  'Wat niemand wist, was dat er een camera hing.',
  'Toen gleed de pruik eraf en was alles duidelijk.',
  'Iemand moest het lijk toch vasthouden, dus deden ze het om beurt.',
  'De alimentatie was op dat moment nog niet eens betaald.',
  'Een man in een duikerspak vroeg of dit de rij voor het toilet was.',
  'Het pistool was nep, maar de paniek was heel echt.',
  'Moeder had gewaarschuwd voor precies dit soort situaties.',
  'Er kwam rook onder de deur vandaan, en gekreun.',
  'Plots stond er een halfnaakte notaris in de kamer.',
  '“Wij kennen elkaar”, zei de vreemdeling, en trok een litteken bloot.',
  'Dat was al de derde keer die week.',
  'De rest van het geld zat in de diepvries, onder de erwten.',
  'Helaas had iemand het gif en de suiker verwisseld.',
  'De burgemeester belde persoonlijk om te vragen of het wat stiller kon.',
  'Er bleek een tweede gezin te bestaan, met exact dezelfde hond.',
  'In de verte huilde een wolf, of een heel tevreden ambtenaar.',
  'Het testament werd ter plekke aangepast met een balpen van de bank.',
  'Een getuige beschreef het later als “eerder vochtig”.',
  'Toen begon het te hagelen, en de cabrio stond nog open.',
  'Iemand had het slot vervangen, en de sloten van de buren ook.',
  'De tand zat nog in de appel.',
  'Er volgde een stilte waarin je een string kon horen vallen.',
  'De oplossing was simpel, verboden en verrassend lekker.',
  'Bovendien was de vloer pas geboend.',
  'Niemand vroeg waarom er een badkuip in de gang stond.',
  'De tweeling keek elkaar aan en ontkende alles in koor.',
  'Even later dreef er een schoen voorbij, met de voet er nog in.',
  'De dierenarts zei dat hij dit alleen tegen dubbel tarief deed.',
  'Er werd gestemd, en de verkeerde verloor.'
];
const VERHAAL_SLOTZIN = [
  'En de hond? Die wist het al van in het begin.',
  'Ze trouwden, en drie van de vijf leven nog.',
  'De rechter schudde het hoofd, en vroeg toen om de foto’s.',
  'Op de grafsteen staat nog altijd de verkeerde naam.',
  'Het geld is nooit teruggevonden, de vinger wel.',
  'Sindsdien heeft niemand in het dorp nog gehakt gegeten.',
  'En daarom doen we dat nooit meer op een dinsdag.',
  'De rekening kwam een week later, en die was voor jou.',
  'Alles was weer rustig, tot er onder de vloer werd geklopt.',
  'Hij kreeg levenslang, zij kreeg het huis en de kat kreeg gelijk.',
  'Er was maar één overlevende, en die vertelt dit verhaal elke avond aan de toog.',
  'De moraal: controleer altijd de koffer.',
  'Wie er toen bij was, groet elkaar niet meer.',
  'Vandaag is het een zwembad, en het water ruikt nog altijd vreemd.',
  'Moeder deed het licht uit en zei dat ze het altijd al geweten had.',
  'Ze begroeven de rest in stilte en gingen daarna iets eten.',
  'De dader bleek de verteller te zijn.',
  'Het verzekeringsgeld was genoeg voor een boot, en die boot is ook gezonken.',
  'Niemand werd vervolgd, want de enige getuige was een papegaai.',
  'Ze werden nog lang en ongelukkig, elk met een ander.',
  'Toen ging de bel, en stond alles weer bij het begin.',
  'De film komt uit in het najaar, zonder toestemming van de familie.',
  'Achter de deur fluisterde iemand: “Nu jij.”',
  'Zo eindigde de avond waarop wij allemaal onze handtekening zetten.'
];
const VERHAAL_HELDZIN = [
  '{X} zweeg, en dat was nog nooit gebeurd.',
  'Alleen {X} vond dit een goed moment om de broek uit te trekken.',
  'Toen bleek dat {X} de hele tijd de sleutel had.',
  '{X} ontkende alles, met het bloed nog aan de handen.',
  'Niemand keek verbaasd toen {X} een tweede paspoort bovenhaalde.',
  '{X} bood aan om het lijk te dragen, tegen vergoeding.',
  'Volgens drie getuigen begon {X} toen te kussen.',
  '{X} had dit gedroomd, maar dan met minder kleren.',
  'In de jaszak van {X} zat een oor.',
  'Een ex van {X} stond al die tijd achter het gordijn.',
  '{X} riep iets heldhaftigs en viel van de trap.',
  'Dat was de avond waarop {X} werd opgenomen in de sekte.'
];
const VERHAAL_HELDSLOT = [
  '{X} zit nog altijd vast, en schrijft ons nooit.',
  'Op de begrafenis van {X} werd er opvallend goed gegeten.',
  'En {X}? Die heeft er een standbeeld en een straatverbod aan overgehouden.',
  '{X} deed alsof er niets gebeurd was, tot vanavond.'
];
// Soorten verhalen, met eigen openingen en opdrachten. Bij “alles” doen ze gewoon allemaal mee.
const VERHAAL_SOORT = {
  misdaad: { open: [
    'De inspecteur stapte over het lijk en vroeg eerst of er koffie was.',
    'Er waren zeven verdachten, en ze hadden alle zeven bekend.',
    'De bankoverval duurde vier minuten, de ruzie in de vluchtauto drie dagen.',
    'Het slachtoffer had zelf nog gebeld om de moord te melden.',
    'In de kluis lag geen geld, maar een man die sliep.',
    'De advocaat raadde zijn cliënt aan om vooral niet te glimlachen.',
    'Het perfecte alibi heette Sonja en was al drie weken dood.',
    'De huurmoordenaar kwam te laat, en dat was voor iedereen een teleurstelling.',
    'Op het mes zaten de vingerafdrukken van de rechter.',
    'De politiehond had het lijk gevonden, en toen begonnen de problemen.',
    'Zes mensen kenden de code, en vijf daarvan lagen in het kanaal.',
    'De getuige loog slecht, maar wel met overgave.'
  ], taak: [
    'Er duikt een nieuw bewijsstuk op.',
    'Iemand bekent, maar de verkeerde misdaad.',
    'Er wordt een getuige het zwijgen opgelegd.',
    'Gebruik het woord “alibi”.',
    'De politie maakt een blunder.',
    'Iemand blijkt undercover te zijn.',
    'Er wordt een lijk verplaatst.',
    'Schrijf alsof het een politieverslag is.',
    'Er verdwijnt een koffer.',
    'Iemand verraadt een vriend.',
    'Er wordt gemarteld, maar heel onhandig.',
    'Iemand slaat op de vlucht.'
  ], zin: [
    'De inspecteur noteerde alles, behalve dat.',
    'Op het moordwapen stond een prijskaartje van een winkel twee straten verder.',
    'Het alibi was waterdicht, het lijk jammer genoeg niet.',
    'De vluchtauto stond fout geparkeerd en was al weggesleept.',
    'Eén van de verdachten begon spontaan te bekennen, maar het ging over een andere zaak.',
    'De koffer was leeg, op een handgeschreven “sorry” na.',
    'De undercoveragent vergat zijn valse naam en gaf een visitekaartje.',
    'Er ontbrak een kogel, en later ook een agent.',
    'De getuige werd omgekocht met een mixer.',
    'Toen bleek dat ze allemaal voor dezelfde baas werkten.',
    'De vingerafdrukken waren van iemand die al in 1998 was begraven.',
    'De advocaat klapte zijn map dicht en nam ontslag.',
    'Het losgeld werd betaald in maaltijdcheques.',
    'Iemand had het lijk verplaatst, en het had nu een zonnebril op.'
  ] },
  erotiek: { open: [
    'De loodgieter belde drie keer en had zijn gereedschap al in de hand.',
    'Ze hadden afgesproken om alleen te praten, en dat hield elf minuten stand.',
    'De barones liet haar handschoen vallen, en daarna bijna alles.',
    'Het hotel had nog één kamer, één bed en veel te dunne muren.',
    'Haar tangoleraar rook naar leer, zweet en gebroken beloften.',
    'Hij las het contract voor met een stem waar je eigenlijk een vergunning voor nodig had.',
    'In de stoomcabine kon niemand zien wie wie was, en dat was net de bedoeling.',
    'De tuinman werkte alleen met ontbloot bovenlijf, ook in januari.',
    'Ze droeg niets onder haar toga, en de hele rechtbank wist het.',
    'De yogales voor gevorderden begon met het licht uit.',
    'Hun ogen ontmoetten elkaar boven de vleestoog.',
    'Op bladzijde één was iedereen al half uitgekleed.'
  ], taak: [
    'De spanning stijgt, maar er belt iemand aan.',
    'Beschrijf iemands handen.',
    'Er komt slagroom aan te pas.',
    'Iemand fluistert iets heel onhandigs.',
    'Er scheurt een kledingstuk.',
    'Gebruik het woord “begeerte”.',
    'Gebruik het woord “zwetend”.',
    'Vergelijk iets met fruit.',
    'Iemand roept de verkeerde naam.',
    'Er komt iemand bij, en die blijft.',
    'Een meubelstuk begeeft het.',
    'Laat het bijna gebeuren, maar net niet.'
  ], zin: [
    'De knoop sprong los en landde in de champagne.',
    '“Niet hier”, fluisterde ze, maar ze deed zelf het licht uit.',
    'Zijn handen waren ruw, warm en juridisch niet in orde.',
    'Het bed begaf het, en de buren klapten.',
    'Er viel een zweetdruppel, traag, precies op het contract.',
    'Iemand kreunde de verkeerde naam, en dan nog een tweede verkeerde.',
    'Zij beet op haar lip, hij beet op de afstandsbediening.',
    'De slagroom was over datum, maar de begeerte niet.',
    'Toen ging de deur open, en er kwam iemand bij die niemand kende.',
    'De handboeien waren van hem, de sleutel lag bij zijn moeder.',
    'Haar rits klemde, en er kwam een brandweerman kijken.',
    'Ze keken elkaar aan zoals twee mensen naar het laatste stuk vlees kijken.',
    'Tussen de lakens lag al iemand te wachten, met leesbril.',
    'Het duurde vier minuten, en daar wordt nu nog over gesproken.'
  ] },
  griezel: { open: [
    'Het kind op de foto stond elke avond een stap dichter bij de camera.',
    'De babyfoon kraakte, en toen zei een oude stem dat het genoeg was.',
    'In onze nieuwe kelder zat een deur die niet op het plan stond.',
    'Oma was al een week begraven toen ze de telefoon opnam.',
    'Er krabde iets aan de binnenkant van de kist.',
    'De spiegel in het hotel liep een halve tel achter.',
    'Het dorp had geen kinderen, maar wel veel nieuwe vogelverschrikkers.',
    'Elke nacht om 3.07 uur stond de hond op en gromde naar mij.',
    'De pop had gisteren nog blauwe ogen.',
    'Toen het licht terugkwam, waren we met één te veel.',
    'De vorige bewoners waren niet verhuisd.',
    'Iemand had van binnenuit “niet openen” op het raam geschreven.'
  ], taak: [
    'Er klinkt een geluid boven hun hoofd.',
    'Iemand is niet wie die lijkt.',
    'Het licht valt uit.',
    'Er zit iets onder het bed.',
    'Gebruik het woord “kist”.',
    'Gebruik het woord “geruisloos”.',
    'Iemand gaat alleen de kelder in.',
    'Een dode zegt iets.',
    'Er druppelt iets van het plafond.',
    'Er ontbreekt iemand, en niemand weet wie.',
    'Laat het eerst onschuldig lijken.',
    'Er staat iemand voor het raam. Op de derde verdieping.'
  ], zin: [
    'De trap kraakte, maar iedereen zat al beneden.',
    'In de spiegel stonden ze met één meer.',
    'Uit de afvoer kwam een stem die om een handdoek vroeg.',
    'De deur ging vanzelf open, heel beleefd.',
    'Er druppelde iets van het plafond, en het was nog warm.',
    'Het kind wees naar de lege stoel en zei: “Die meneer wil ook taart.”',
    'Alle klokken stonden stil op het uur van morgen.',
    'Onder het bed werd er gegniffeld.',
    'De voetsporen gingen de kelder in, en er kwamen er geen terug.',
    'Iemand hield haar hand vast in het donker, en het was niemand van de groep.',
    'Op de babyfoon werd er zachtjes meegezongen.',
    'De kist was leeg, en van binnenuit gepoetst.',
    'Toen telden ze de lijken opnieuw, en kwamen ze er één te kort.',
    'Voor het raam op de derde verdieping stond iemand te zwaaien.'
  ] }
};
// Met iemand van de groep in de hoofdrol. {X} wordt de naam.
const VERHAAL_HELD = [
    'Toen {X} wakker werd, lag er een vreemde in bed en een pistool op het nachtkastje.',
    'Niemand geloofde {X}, en dat was voor één keer onterecht.',
    'Op de begrafenis van {X} werd er verdacht veel gelachen.',
    '{X} had de sleutel van de kelder altijd aan een ketting om de hals.',
    'Het gerucht over {X} klopte niet, want de waarheid was veel erger.',
    'De politie zocht al drie weken naar iemand die sprekend op {X} leek.',
    '{X} zou maar één drankje drinken, zoals altijd.',
    'Op het naaktstrand liep {X} de verkeerde persoon tegen het lijf.',
    '{X} had een geheime tweede familie, en die stond nu voor de deur.',
    'Volgens het contract was de ziel van {X} al sinds dinsdag verkocht.',
    'De sekte had eindelijk een nieuwe leider gevonden, en die heette {X}.',
    '{X} erfde een kasteel, op voorwaarde dat het lijk bleef liggen.',
    'In de rechtbank glimlachte {X} iets te vroeg.',
    'Toen de lift bleef steken, bleek {X} de enige met een schaar.',
    '{X} had in het buitenland een heel andere naam, en een heel ander beroep.',
    'De eerste keer dat {X} iemand doodreed, was het echt een ongeluk.'
];
const VERHAAL_HELDTAAK = [
    'Laat {X} iets liegen.',
    '{X} doet iets waar iedereen in deze kamer zich voor zou schamen.',
    '{X} verliest een kledingstuk.',
    'Iemand is stiekem verliefd op {X}.',
    '{X} wordt gearresteerd, of bijna.',
    'Er verschijnt een ex van {X}.',
    'Laat {X} iets zeggen dat {X} echt altijd zegt.',
    '{X} blijkt een geheim talent te hebben.',
    '{X} maakt een vreselijke fout.',
    'Iemand wil {X} uit de weg ruimen.',
    '{X} vindt een lijk en doet het verkeerde.',
    'Laat {X} heel even de held zijn, en verpest het dan.'
];
// Voor wie de klok te snel af is en nog niets schreef.
const VERHAAL_STILTE = ['Daarna werd er een hele tijd gezwegen.', 'Niemand wist nog wat te zeggen.', 'Wat er toen gebeurde, is nooit opgehelderd.', 'De enige getuige was op dat moment bewusteloos.', 'Dit stuk is geschrapt door de rechtbank.', 'En toen viel het licht uit.', 'Iedereen keek naar de grond.', 'De rest van die nacht is uit de archieven verdwenen.'];
const verhaalX = (r, s) => s.replace(/\{X\}/g, r.held);
// Meer uit de eigen lijst dan uit de algemene, zodat de soort voelbaar blijft.
const verhaalKeus = (r, algemeen, soort, held) => {
  const eigen = VERHAAL_SOORT[r.soort]?.[soort], alles = [...algemeen, ...Object.values(VERHAAL_SOORT).flatMap(s => s[soort])];
  return verhaalX(r, fresh(r.held && held && rnd(3) === 0 ? held : eigen && (soort === 'open' || rnd(2)) ? eigen : eigen ? algemeen : alles));
};
const verhaalOpen = r => r.held ? verhaalX(r, fresh(VERHAAL_HELD)) : verhaalKeus(r, VERHAAL_OPEN, 'open');
// Titels met een woord uit het verhaal zelf, plus een paar die altijd passen.
const VERHAAL_TITEL = [
  w => `De wraak van de ${w}`, w => `Het geheim van de ${w}`, w => `Alles voor de ${w}`, w => `Vermoord door de ${w}`, w => `Een nacht met de ${w}`, w => `Ode aan de ${w}`, w => `De terugkeer van de ${w}`,
  w => `Weg met de ${w}`, w => `Het jaar van de ${w}`, w => `Eerst de ${w}, dan de rest`, w => `Wie redt de ${w}?`, w => `Meer dan alleen de ${w}`
];
const VERHAAL_TITEL_LOS = [
  'Zo is het echt gebeurd', 'Een doodgewone dinsdag', 'Niemand had dit zien aankomen', 'Het had slechter kunnen gaan', 'Vraag niet hoe het kwam', 'Alles liep volgens plan', 'Dit moet onder ons blijven',
  'En toen werd het raar', 'Wat de buren nooit mochten weten', 'Het verhaal zonder plan', 'Te veel koks, te weinig soep', 'Waarom we thuis moesten blijven',
    'Geen enkele getuige', 'Met de deur op slot', 'De lijkschouwer zweeg', 'Een dure vergissing', 'Liefde, dood en parkeerboetes',
    'Het bewijs is opgegeten', 'Bijna een happy end', 'Niemand belde de politie'
];
const VERHAAL_GEEN = 'vier vijf zes zeven acht tien elf twaalf honderd ander gouden zilveren houten stenen papieren wollen open eigen dronken gebroken verloren gestolen verborgen vergeten hele'.split(' ');

const VERHAAL_MAX = 200;
const verhaalLeeg = s => !/[\p{L}\p{N}]/u.test(s || '');
// Hoofdletter vooraan en een punt achteraan, zodat alles samen als één tekst leest. Ook “’t Was” en “IJs”.
const verhaalNet = s => {
  s = s.trim().replace(/\s+/g, ' ').replace(/^(['’‘][stkn] |[^\p{L}\p{N}]*)(ij|\p{L})/iu, (_, a, b) => a + b.toUpperCase());
  return /[.!?…][^\p{L}\p{N}]*$/u.test(s) ? s : /["”'’)]$/.test(s) ? s + '.' : s.replace(/[\s,;:-]+$/, '') + '.';
};
const verhaalAantal = r => S.players.length * r.laps;
const verhaalSchrijver = r => S.players[(r.start + r.turn) % S.players.length];
const verhaalLaatste = r => r.turn + 1 === verhaalAantal(r);
const verhaalTaak = r => { r.task = !r.tasks ? '' : verhaalLaatste(r) ? fresh(VERHAAL_SLOT) : verhaalKeus(r, VERHAAL_TAAK, 'taak', VERHAAL_HELDTAAK); };
const verhaalTips = r => { r.tips = [0, 1, 2].map(() => verhaalLaatste(r) ? verhaalX(r, fresh(r.held && !rnd(4) ? VERHAAL_HELDSLOT : VERHAAL_SLOTZIN)) : verhaalKeus(r, VERHAAL_ZIN, 'zin', VERHAAL_HELDZIN)); };
const verhaalBeurt = r => { verhaalTaak(r); verhaalTips(r); };
const verhaalRondes = () => opt().laps ?? Math.max(1, Math.round(8 / S.players.length));
const verhaalZinnen = r => [r.open, ...r.lines.map(l => l.text)];
function verhaalTitels(r) {
  // Zonder (?<!...): dat kennen iPhones van voor iOS 16.4 niet, en dan laadt dit hele bestand niet.
  // Na “de” staat een zelfstandig naamwoord of een bijvoeglijk naamwoord op -e; dat laatste valt weg.
  const words = [...new Set([...verhaalZinnen(r).join(' ').matchAll(/(?:^|[^\p{L}])de (\p{Ll}{3,14})(?![\p{L}-])/giu)].map(m => m[1]))].filter(w => !w.endsWith('e') && !VERHAAL_GEEN.includes(w));
  const n = S.players.length, old = r.titles || [], some = shuffle(words), forms = shuffle(VERHAAL_TITEL);
  const own = some.slice(0, 2).map((w, i) => forms[i](w));
  const loose = shuffle([...VERHAAL_TITEL_LOS, `${verhaalZinnen(r).length} zinnen te ver`, `${n} schrijvers, geen enkel plan`]).filter(t => !old.includes(t));
  return [...own, ...loose].slice(0, 3);
}
const verhaalLetters = s => `--q:${(1.15 / Math.sqrt(Math.max(14, s.length))).toFixed(4)};--n:${longest(s)}`;
const verhaalNamen = r => esc(list([...new Set(r.lines.map(l => l.name))]));

GAMES.push({
  id: 'verhaal', group: 'maken', name: 'Ontspoord verhaal', min: 3, time: '10 tot 20 minuten',
  pitch: 'Elk één zin, tegen de klok. Je ziet alleen de vorige.',
  steps: [
    ['Begin met een openingszin', 'De app geeft een eerste zin, of jullie schrijven er zelf een. Lees die samen hardop.'],
    ['Voeg één zin toe', 'Geef de gsm door. Je ziet alleen de zin van de vorige speler en maakt er in het geheim één bij. Typ zelf iets bij de opdracht, zoals “Er wordt vreemdgegaan”, of tik een kant-en-klare zin aan. Is de tijd om, dan telt wat er staat.'],
    ['De laatste maakt het af', 'De laatste schrijver krijgt te zien dat het de slotzin wordt, en moet er dus een einde aan breien.'],
    ['Lees het voor', 'Eén speler leest het hele verhaal voor, zin voor zin. Daarna kiezen jullie een titel en zie je wie wat schreef.']
  ],
  points: 'Er is geen winnaar. Hoe ernstiger je het voorleest, hoe grappiger het wordt.',
  defaults: { laps: null, tasks: true, soort: 'alles', held: false, tijd: 60 },
  options() {
    const n = S.players.length, l = verhaalRondes(), keep = S.keep.verhaal || [];
    return choice('Wat voor verhaal?', 'soort', [['alles', 'Alles kan'], ['misdaad', 'Misdaad'], ['erotiek', 'Erotiek'], ['griezel', 'Horror']])
      + choice('Wie speelt de hoofdrol?', 'held', [[false, 'Verzonnen mensen'], [true, 'Iemand van ons']], opt().held ? 'De app loot wie het wordt. Toestemming is niet nodig.' : '')
      + choice('Hoeveel tijd per zin?', 'tijd', [[30, '30 seconden'], [60, '1 minuut'], [0, 'Geen klok']], 'Met een klok wordt het korter, dommer en beter.')
      + choice('Hoeveel zinnen per speler?', 'laps', [[1], [2], [3], [4]], `Met ${n} spelers worden dat ${n * l} zinnen.`, l)
      + choice('Opdracht bij elke zin?', 'tasks', [[true, 'Ja'], [false, 'Nee']], 'Een kleine opdracht maakt het verhaal gekker en helpt als je geen idee hebt.')
      + (keep.length ? `<section><h2>Eerdere verhalen</h2><ul class="verhaal-bundel">${keep.map((s, i) => `<li><button data-a="reread" data-v="${i}">${esc(s.title)}</button></li>`).join('')}</ul>${link('burn', 'Verhalen wissen')}</section>` : '');
  },
  hide: { write: 'turn' },
  timeUp() { if (S.screen === 'write') this.actions.submit(true); },
  start() {
    S.round = { turn: 0, step: 0, start: rnd(S.players.length), laps: verhaalRondes(), tasks: opt().tasks, soort: opt().soort, held: opt().held ? nameOf(S.players[rnd(S.players.length)]) : '', tijd: opt().tijd, own: false, lines: [], draft: [], task: '', swapped: false };
    S.round.open = verhaalOpen(S.round);
    S.screen = 'opening';
  },
  views: {
    opening() {
      const r = S.round;
      return r.own ? `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Schrijf de eerste zin</h1><p>Verzin samen hoe het verhaal begint. Iedereen mag deze zin zien.</p>
<div class="write verhaal-schrijf"><textarea id="w-0" data-w="0" maxlength="${VERHAAL_MAX}" aria-label="De eerste zin" placeholder="Op een dag…" enterkeyhint="done">${esc(r.draft[0] || '')}</textarea><p class="verhaal-rest" aria-live="polite"></p></div><p class="verhaal-links">${link('own', 'Neem een zin van de app')}</p></div></div>
${dock(go('begin', 'Begin het verhaal'), LEAVE)}`
        : `<div class="stage verhaal-lees"><div class="in"><p>Zo begint jullie verhaal. Lees het hardop.</p><h1 class="verhaal-zin" style="${verhaalLetters(r.open)}" tabindex="-1">${esc(r.open)}</h1><p class="verhaal-links">${link('reopen', 'Andere zin') + link('own', 'Zelf schrijven')}</p></div></div>
${dock(go('begin', 'Begin het verhaal'), LEAVE)}`;
    },
    turn() {
      const r = S.round, last = verhaalLaatste(r);
      return passTo(verhaalSchrijver(r), 'Geef de gsm aan', 'write', verhaalLeeg(r.draft[0]) ? 'Toon de vorige zin' : 'Schrijf verder', `<p>${last ? 'Jij schrijft de allerlaatste zin.' : `Zin ${r.turn + 1} van ${verhaalAantal(r)}. De anderen kijken niet mee.`}</p>`);
    },
    write() {
      const r = S.round, last = verhaalLaatste(r);
      return `<div class="stage" style="flex:1"><div class="in"><div class="verhaal-top"><h1 class="verhaal-kop" tabindex="-1">${last ? 'De slotzin' : 'De volgende zin'}</h1>${r.timer ? clock() : ''}</div>
<div class="verhaal-vorig"><small>${r.turn ? 'Alleen jij ziet de vorige zin' : 'Zo begint het verhaal'}</small><p>${esc(verhaalZinnen(r).at(-1))}</p></div>
<div class="write verhaal-schrijf">${r.task ? `<p class="verhaal-taak"><b>${last ? 'Slotopdracht' : 'Opdracht'}</b> ${esc(r.task)}</p>` : last ? '<p class="verhaal-taak"><b>Let op</b> Hierna is het verhaal afgelopen. Maak er een einde aan.</p>' : ''}
<textarea id="w-0" data-w="0" maxlength="${VERHAAL_MAX}" aria-label="${last ? 'De slotzin' : 'Jouw zin'}" placeholder="${last ? 'En zo…' : 'En toen…'}" enterkeyhint="done">${esc(r.draft[0] || '')}</textarea><p class="verhaal-rest" aria-live="polite"></p></div>
<div class="verhaal-tips"><p>Of tik een zin aan ${link('tips', 'Andere')}</p><ul class="compzin">${r.tips.map((s, i) => `<li><button data-a="tip" data-v="${i}" aria-pressed="${r.draft[0] === s}">${esc(s)}</button></li>`).join('')}</ul></div></div></div>
${dock(go('submit', 'Klaar, verberg mijn zin'), r.task && !r.swapped ? link('swap', 'Andere opdracht') : '')}`;
    },
    ready() {
      const p = byId(S.round.reader);
      return `<div class="stage solo"><div class="in"><p>Het verhaal is af.</p><h1 class="fit" style="--n:${longest(nameOf(p))}" tabindex="-1">${esc(nameOf(p))} <small>leest voor</small></h1><p>Zet je beste vertelstem op en lees traag, zin voor zin.</p>${fig(p)}</div></div>
${dock(go('read', 'Begin te lezen'), link('reader', 'Iemand anders') + LEAVE)}`;
    },
    read() {
      const r = S.round, all = verhaalZinnen(r), s = all[r.step], end = r.step + 1 === all.length;
      return `<div class="stage verhaal-lees"><div class="in"><p>${end ? 'En de slotzin' : r.step ? `Zin ${r.step + 1} van ${all.length}` : 'Het begin'}</p><h1 class="verhaal-zin" style="${verhaalLetters(s)}" tabindex="-1">${esc(s)}</h1></div></div>
${dock(go('forth', end ? 'Kies een titel' : 'Volgende zin'), r.step ? link('back', 'Vorige zin') + (end ? '' : link('skip', 'Overslaan')) : link('skip', 'Overslaan'))}`;
    },
    title() {
      const r = S.round, own = !verhaalLeeg(r.draft[0]);
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Hoe heet dit verhaal?</h1><ul class="hints verhaal-titels">${r.titles.map((t, i) => `<li><button data-a="mark" data-v="${i}" aria-pressed="${!own && r.pick === i}">${esc(t)}</button></li>`).join('')}</ul>
<div class="write"><input id="w-0" data-w="0" value="${esc(r.draft[0] || '')}" aria-label="Eigen titel" placeholder="Of typ zelf een titel" maxlength="60" autocomplete="off" enterkeyhint="done"></div></div></div>
${dock(go('print', 'Toon het hele verhaal'), link('retitle', 'Andere titels'))}`;
    },
    page() {
      const r = S.round, all = verhaalZinnen(r), parts = [];
      for (let i = 0; i < all.length; i += 4) parts.push(all.slice(i, i + 4));
      if (parts.length > 1 && parts.at(-1).length === 1) parts.at(-2).push(...parts.pop());
      return `<div class="stage"><div class="in"><h1 class="verhaal-titel" style="--n:${longest(r.title)}" tabindex="-1">${esc(r.title)}</h1><p>Een verhaal van ${verhaalNamen(r)}</p></div></div>
<div class="body"><div class="in verhaal-blad">${parts.map(p => `<p>${esc(p.join(' '))}</p>`).join('')}<p class="verhaal-einde">Einde</p></div></div>
${dock(go('credits', 'Wie schreef wat?'), r.old ? link('home', 'Terug') : LEAVE)}`;
    },
    who() {
      const r = S.round;
      return `<div class="stage"><div class="in"><h1 tabindex="-1">Wie schreef wat?</h1><p>${esc(r.title)}</p></div></div>
<div class="body"><div class="in"><ol class="rows verhaal-wie">${r.lines.map(l => `<li>${fig({ id: l.id })}<div><b>${esc(l.name)}</b><p>${esc(l.text)}</p>${l.task ? `<small>Opdracht: ${esc(l.task)}</small>` : ''}</div></li>`).join('')}</ol></div></div>
${dock(go('start', 'Nog een keer'), link('print', 'Lees opnieuw') + link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    reopen() { S.round.open = verhaalOpen(S.round); },
    own() { S.round.own = !S.round.own; S.round.step++; },
    begin() {
      const r = S.round;
      if (r.own) {
        if (verhaalLeeg(r.draft[0])) return tell('Nog geen zin', 'Schrijf eerst hoe het verhaal begint.');
        r.open = verhaalNet(r.draft[0]);
      }
      r.draft = []; r.step = 0; verhaalBeurt(r); S.screen = 'turn';
    },
    write() { const r = S.round; S.screen = 'write'; if (r.tijd) { r.timer = { left: r.tijd, end: null }; runClock(); } },
    swap() { verhaalTaak(S.round); S.round.swapped = true; lock(400); }, // de hoofdknop schuift naar deze plek
    tip(v) { S.round.draft = [S.round.tips[v]]; },
    tips() { verhaalTips(S.round); },
    submit(op) {
      const r = S.round, p = verhaalSchrijver(r);
      if (op === true && verhaalLeeg(r.draft[0])) r.draft = [fresh(VERHAAL_STILTE)];
      if (verhaalLeeg(r.draft[0])) return tell('Nog geen zin', 'Schrijf één zin die past bij de vorige. Het mag zo gek als je wilt.');
      r.lines.push({ id: p.id, name: nameOf(p), text: verhaalNet(r.draft[0]), task: r.tips.includes(r.draft[0]) ? '' : r.task });
      stopClock(); r.timer = null; r.draft = []; r.swapped = false;
      if (++r.turn < verhaalAantal(r)) { verhaalBeurt(r); S.screen = 'turn'; return; }
      r.turn = 0; r.task = ''; r.reader = S.players[rnd(S.players.length)].id; S.screen = 'ready';
    },
    reader() { const r = S.round, o = S.players.filter(p => p.id !== r.reader); r.reader = o[rnd(o.length)].id; r.turn++; },
    read() { S.round.step = 0; S.screen = 'read'; },
    back() { if (S.round.step) S.round.step--; },
    forth() { const r = S.round; if (r.step + 1 < verhaalZinnen(r).length) r.step++; else this.skip(); },
    skip() { const r = S.round; r.titles = verhaalTitels(r); r.pick = 0; r.draft = []; S.screen = 'title'; },
    mark(v) { S.round.pick = +v; S.round.draft = []; },
    retitle() { const r = S.round; r.titles = verhaalTitels(r); r.pick = 0; r.draft = []; },
    print() {
      const r = S.round;
      if (S.screen === 'title') {
        r.title = verhaalLeeg(r.draft[0]) ? r.titles[r.pick] : r.draft[0].trim().replace(/\s+/g, ' ');
        S.keep.verhaal = [{ title: r.title, open: r.open, lines: r.lines }, ...(S.keep.verhaal || [])].slice(0, 8);
      }
      S.screen = 'page';
    },
    credits() { S.screen = 'who'; },
    reread(v) { S.round = { ...S.keep.verhaal[v], old: true, turn: 0, step: 0, draft: [] }; S.screen = 'page'; },
    burn() { ask('Verhalen wissen?', 'Alle eerdere verhalen verdwijnen van deze gsm.', 'Wissen', () => { delete S.keep.verhaal; render(); }); }
  }
});

// Een zin is één regel: Enter sluit het toetsenbord. Bijna vol? Dan telt de app af.
app.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.matches('.verhaal-schrijf textarea')) { e.preventDefault(); e.target.blur(); } });
app.addEventListener('input', e => {
  if (e.target.matches('.verhaal-schrijf textarea')) {
    const left = VERHAAL_MAX - e.target.value.length;
    e.target.nextElementSibling.textContent = left > 30 ? '' : left ? `Nog ${left} ${left > 1 ? 'tekens' : 'teken'}` : 'Het blaadje is vol.';
  } else if (S.game === 'verhaal' && S.screen === 'title') app.querySelectorAll('.verhaal-titels button').forEach((b, i) => b.setAttribute('aria-pressed', verhaalLeeg(e.target.value) && S.round.pick === i));
});
