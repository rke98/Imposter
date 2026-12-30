const WORDS = {
  'Dieren': 'olifant,pinguïn,giraf,egel,dolfijn,krokodil,vlinder,kameel,eekhoorn,haai,uil,kangoeroe,schildpad,papegaai,spin,octopus,wolf,flamingo,mol,zebra,kikker,ijsbeer,slak,paard,vleermuis',
  'Eten en drinken': 'pizza,wafel,frietjes,spaghetti,chocolade,soep,pannenkoek,sushi,kaas,koffie,ijsje,mosselen,banaan,hamburger,popcorn,croissant,limonade,ananas,stoofvlees,boterham,honing,aardbei,lasagne,mayonaise,taart',
  'Plaatsen': 'strand,ziekenhuis,bibliotheek,luchthaven,zwembad,supermarkt,kasteel,dierentuin,museum,bakkerij,camping,gevangenis,kerk,pretpark,bioscoop,boerderij,station,kapsalon,restaurant,sauna,begraafplaats,casino,apotheek,rechtbank,hotel',
  'Beroepen': 'brandweerman,tandarts,kok,piloot,leraar,kapper,politieagent,loodgieter,rechter,fotograaf,astronaut,boer,dokter,begrafenisondernemer,architect,slager,goochelaar,postbode,duiker,journalist,dirigent,imker,elektricien,ober,detective',
  'Sport en spel': 'voetbal,tennis,schaken,zwemmen,wielrennen,boksen,judo,golf,basketbal,skiën,bowling,surfen,turnen,darts,roulette,poker,hockey,klimmen,badminton,marathon,monopoly,paardrijden,schermen,biljart,schaatsen',
  'In huis': 'stofzuiger,koelkast,spiegel,bed,wasmachine,paraplu,tandenborstel,kaars,klok,zetel,sleutel,lamp,schaar,kussen,trap,gordijn,strijkijzer,douche,afstandsbediening,broodrooster,ladder,hamer,deurbel,emmer,wekker',
  'Vervoer': 'fiets,trein,vliegtuig,tractor,duikboot,helikopter,bus,step,luchtballon,ambulance,zeilboot,raket,tram,motor,taxi,vrachtwagen,skateboard,kano,caravan,kabelbaan,metro,slee,bulldozer,ferry,limousine',
  'Natuur': 'regenboog,vulkaan,woestijn,waterval,sneeuw,onweer,bos,eiland,maan,paddenstoel,cactus,storm,rivier,grot,zonnebloem,mist,gletsjer,komeet,oerwoud,zonsondergang,berg,koraal,hagel,moeras,ster',
  'Kleding': 'hoed,laars,sjaal,bikini,stropdas,pyjama,handschoen,riem,jeans,zonnebril,trouwjurk,sok,regenjas,pet,hakschoen,ring,badjas,trui,smoking,pantoffel,short,rugzak,oorbel,muts,horloge',
  'Feest en vrije tijd': 'verjaardag,vuurwerk,kerstboom,carnaval,barbecue,festival,huwelijk,karaoke,picknick,discobal,sinterklaas,halloween,ballon,vakantie,kampvuur,confetti,circus,toneelstuk,puzzel,dansen,kermis,wijnproeverij,vissen,quiz,champagne',
  'Bekende figuren': 'Harry Potter,Batman,Shrek,Kuifje,Super Mario,Darth Vader,Sherlock Holmes,Pinokkio,James Bond,Dracula,Robin Hood,Barbie,King Kong,Hannibal Lecter,Homer Simpson,Rambo,Frankenstein,Cleopatra,Napoleon,Elvis Presley,Marilyn Monroe,Einstein,Casanova,Al Capone,Freddie Mercury',
  'Na middernacht': 'kater,onenightstand,stripclub,tequila,handboeien,condoom,vrijgezellenfeest,nachtclub,lingerie,datingapp,buitenwipper,tattoo,alcoholtest,striptease,massage,shotje,ex,vreemdgaan,nachtbus,zatlap,naaktstrand,kebab,politiecel,voorspel,wandeling van schaamte'
};
for (const c in WORDS) WORDS[c] = WORDS[c].split(',');

// Undercover: de groep krijgt het ene woord, de undercover het andere (de app wisselt willekeurig).
const PAIRS = `koffie,thee|kat,hond|gitaar,viool|champagne,cava|trein,tram|zee,meer|pizza,lasagne|voetbal,rugby|zwembad,strand|tandarts,dokter
bril,zonnebril|boek,tijdschrift|bier,wijn|kaars,lamp|sneeuw,hagel|date,sollicitatie|konijn,haas|baas,schoonmoeder|ketchup,mayonaise|wafel,pannenkoek
fiets,step|vliegtuig,helikopter|kater,griep|bioscoop,theater|brandweerman,politieagent|sjaal,muts|zetel,stoel|douche,bad|mes,schaar|tattoo,litteken
kasteel,paleis|Batman,Superman|Sinterklaas,Kerstman|verjaardag,huwelijk|krokodil,hagedis|bij,wesp|dolfijn,haai|leeuw,tijger|huwelijk,begrafenis|minnaar,minnares
frietjes,chips|chocolade,karamel|soep,saus|boter,kaas|melk,yoghurt|tennis,badminton|skiën,snowboarden|judo,boksen|camping,hotel|gevangenis,klooster
bos,park|berg,heuvel|rivier,kanaal|storm,onweer|horloge,wekker|ring,armband|stripclub,nachtclub|laars,sandaal|boxershort,string|spiegel,raam
radio,televisie|foto,schilderij|piano,orgel|maffia,politiek|heks,tovenaar|piraat,ridder|vampier,zombie|circus,kermis|ontslag,scheiding|puzzel,kruiswoordraadsel
citroen,limoen|sinaasappel,mandarijn|massage,voorspel|taart,cake|ijsje,milkshake|barbecue,picknick|bakker,slager|kapper,schoonheidsspecialist|bus,taxi|motor,bromfiets`
  .split(/[|\n]/).map(p => p.split(','));

// De spion: alle mogelijke locaties. De lijst staat tijdens het spel op het scherm.
const PLACES = `Begraafplaats,Bibliotheek,Bioscoop,Camping,Casino,Cruiseschip,Dierentuin,Duikboot,Frituur,Gevangenis,Kapsalon,Kerk,Luchthaven,Museum,Naaktstrand,Nachtclub,Politiekantoor,Rechtbank,Pretpark,Restaurant,Ruimtestation,Sauna,Skipiste,Station,Strand,Stripclub,Supermarkt,Theater,Vliegtuig,Voetbalstadion,Ziekenhuis,Zwembad`.split(',');

// De valse kunstenaar: dingen die je met een paar lijnen kunt tekenen.
const DRAW = {
  'Dieren': 'olifant,giraf,slak,vis,pinguïn,spin,kat,schildpad,uil,slang,vlinder,krokodil,konijn,egel,octopus,kameel',
  'Eten en drinken': 'pizza,ijsje,banaan,hamburger,taart,frietjes,wortel,kaas,ei,druiven,ananas,koffie,lolly,croissant,aardbei',
  'In huis': 'lamp,stoel,schaar,paraplu,sleutel,bed,kaars,bril,trap,klok,theepot,tandenborstel,televisie,badkuip,hamer',
  'Vervoer': 'fiets,zeilboot,vliegtuig,tractor,raket,luchtballon,helikopter,trein,duikboot,bus,skateboard,vrachtwagen',
  'Buiten': 'boom,vulkaan,regenboog,cactus,paddenstoel,zonnebloem,sneeuwman,tent,vuurtoren,kasteel,molen,eiland,brug,iglo',
  'Lichaam en kleding': 'hand,oog,hoed,neus,voet,trui,handschoen,kroon,tand,stropdas,snor,bh,hakschoen,string',
  'Nacht en misdaad': 'cocktail,wijnfles,sigaret,handboeien,pistool,doodskist,skelet,mes,galg,bom,doodshoofd,bierglas,dobbelsteen,spook'
};
for (const c in DRAW) DRAW[c] = DRAW[c].split(',');

// Verboden woord: eerst het woord, daarna de vier woorden die je niet mag zeggen.
const TABOO = `strand:zee,zand,zon,zwemmen|koelkast:koud,eten,keuken,bewaren|brandweer:vuur,blussen,water,rood|pizza:Italië,kaas,rond,oven|verjaardag:taart,cadeau,jaar,feest
olifant:slurf,groot,grijs,Afrika|tandarts:tanden,boren,mond,pijn|minnaar:vreemdgaan,geheim,partner,bed|voetbal:bal,doel,ploeg,schoppen|trein:spoor,station,rijden,wagon
kapper:haar,knippen,schaar,salon|vampier:bloed,tanden,Dracula,nacht|paraplu:regen,nat,droog,openen|bibliotheek:boeken,lezen,lenen,stil|piraat:schip,schat,papegaai,zee
kerstboom:lichtjes,ballen,groen,december|astronaut:ruimte,maan,raket,pak|midlifecrisis:veertig,motor,leeftijd,auto|spiegel:zien,glas,jezelf,badkamer|barbecue:vlees,vuur,buiten,zomer
luchthaven:vliegtuig,reizen,koffer,vakantie|begrafenis:dood,kist,kerk,verdriet|chocolade:zoet,bruin,cacao,reep|huwelijk:trouwen,bruid,ring,kerk|hypotheek:huis,bank,lening,betalen
gitaar:snaren,muziek,spelen,instrument|ziekenhuis:dokter,ziek,bed,verpleger|vulkaan:lava,berg,uitbarsting,heet|goochelaar:truc,konijn,hoed,toveren|schaken:koning,bord,zwart,paard
stofzuiger:vuil,vloer,proper,zuigen|dierentuin:dieren,kooi,leeuw,bezoeken|koffie:drinken,wakker,bruin,tas|camping:tent,vakantie,slapen,caravan|detective:moord,zoeken,oplossen,Sherlock
kater:drank,hoofdpijn,ochtend,feest|sushi:vis,Japan,rijst,rauw|zonnebril:ogen,zomer,donker,licht|lift:boven,trap,verdieping,knop|scheiding:trouwen,ex,advocaat,ruzie
fiets:wielen,trappen,rijden,ketting|erfenis:dood,geld,familie,testament|marathon:lopen,ver,kilometer,sport|tandpasta:poetsen,tanden,tube,mond|kasteel:ridder,koning,toren,oud
stripper:kleren,uit,dansen,paal|kompas:noorden,richting,naald,weg|karaoke:zingen,microfoon,muziek,tekst|maffia:Italië,misdaad,baas,familie|fotograaf:foto,camera,beeld,flits
gevangenis:cel,dief,misdaad,opsluiten|robot:machine,computer,mens,metaal|vuurwerk:oudjaar,knal,lucht,kleuren|horloge:tijd,pols,uur,klok|pinguïn:zwart,wit,ijs,vogel
wafel:Brussel,Luik,suiker,deeg|kampvuur:hout,vlam,warm,zingen|datingapp:swipen,foto,afspreken,match|ontslag:werk,baas,job,verliezen|handboeien:politie,vast,polsen,arresteren
cactus:woestijn,stekels,plant,groen|chantage:geld,geheim,dreigen,foto|alibi:politie,moord,bewijs,misdaad|zwembad:water,duiken,chloor,zwemmen|circus:clown,tent,acrobaat,dieren
dokter:ziek,ziekenhuis,medicijn,patiënt|sleutel:deur,slot,openen,huis|frietjes:aardappel,frituur,zout,saus|quiz:vraag,antwoord,winnen,weten|schoonmoeder:partner,familie,trouwen,moeder
brug:rivier,over,water,rijden|belastingen:geld,betalen,staat,aangifte|kermis:molen,botsauto,suikerspin,attractie|heks:bezem,toveren,neus,ketel|supermarkt:kopen,winkel,kar,kassa`
  .split(/[|\n]/).map(l => { const [word, no] = l.split(':'); return { word, no: no.split(',') }; });

// Wie van ons? Elke zin volgt op "Wie van ons ...".
const WHO = `komt het eerst in de gevangenis terecht?
zou een lijk kunnen laten verdwijnen zonder paniek?
heeft het meest te verbergen?
zou het eerst vreemdgaan?
belandt het vaakst in bed met de verkeerde?
zou voor een miljoen een vriendschap opblazen?
liegt het vlotst?
kijkt het vaakst nog naar het profiel van een ex?
zou het langst volhouden in een verhoor?
wordt later de lastigste schoonouder?
heeft de slechtste smaak in partners?
zou als eerste een sekte beginnen?
zou het eerst lid worden van een sekte?
wordt het gemeenst na drie glazen?
belt het vaakst dronken iemand op?
zou met de baas naar bed gaan voor promotie?
geeft het meest geld uit aan onzin?
heeft de vuilste gedachten?
is het luidst in bed?
blijft altijd te lang plakken op een feest?
zou als eerste scheiden?
is het meest verslaafd aan de eigen gsm?
heeft het grootste ego?
doet alsof alles goed gaat, terwijl dat niet zo is?
zou een moord plegen uit jaloezie?
komt altijd overal mee weg?
zou een affaire het langst geheimhouden?
is het slechtst in ruzie maken?
praat achter de rug van iedereen?
zou de slechtste ouder zijn, met de beste bedoelingen?
heeft de vreemdste zoekgeschiedenis?
zou in een film als eerste sterven?
zou een zombieaanval overleven door de anderen op te offeren?
moet dringend in therapie?
heeft altijd gelijk, vooral als dat niet zo is?
zou naakt over een voetbalveld lopen voor vijfhonderd euro?
loopt na genoeg drank vanzelf naakt rond?
trouwt voor het geld?
heeft ooit iets gestolen en zwijgt erover?
zou het snelst een geheim van deze avond doorvertellen?
wordt het rijkst?
gaat ooit failliet?
zou de beste drugsdealer zijn?
flirt zonder het zelf te beseffen?
flirt en beseft het maar al te goed?
heeft de slechtste dronken danspasjes?
zou de politie bellen voor de buren?
is in het echt heel anders dan op sociale media?
zou een vriend laten vallen voor een nieuw lief?
heeft het zwakste excuus om af te zeggen?
kan het slechtst tegen kritiek?
zou een tattoo laten zetten van een onenightstand?
wordt nog altijd kwaad om iets van tien jaar geleden?
heeft de meeste exen in dezelfde stad?
zou een geheim tweede leven kunnen leiden?
wordt op een begrafenis betrapt met de slappe lach?
zou het eerst zwichten voor plastische chirurgie?
is de duurste om mee te daten?
valt als eerste in slaap op het feest?
eindigt met zes katten en een wijnkelder?
zou zichzelf aanwijzen bij elke vraag?
is stiekem de baas van deze groep?
bel je beter niet in een noodgeval?
geeft het beste advies en volgt het zelf nooit?
heeft vanavond al gelogen?
zou morgen spijt hebben van vandaag?`
  .split('\n');

// Tikkende bom: opdrachten. Iedereen noemt om beurt iets dat past.
const BOMB = `Iets in een koelkast|Een dier met vier poten|Een land in Europa|Iets dat rood is|Een beroep|Een soort fruit|Een groente|Iets op een strand|Een automerk|Een reden om te scheiden
Een smoes om een date vroeg te stoppen|Iets in een badkamer|Een sport met een bal|Iets dat vliegt|Een smaak van ijs|Een film|Een instrument|Iets in een nachtkastje|Een lichaamsdeel|Iets dat plakt
Een stad in België|Een hoofdstad|Iets op een pizza|Een drank|Iets dat lawaai maakt|Een kledingstuk|Iets in een ziekenhuis|Een stripfiguur of tekenfilmfiguur|Iets dat je in een koffer steekt|Een soort seksspeeltje of iets dat erop lijkt
Iets dat je niet zegt tegen je schoonmoeder|Een zanger, zangeres of groep|Iets dat rond is|Een reden om te laat te komen|Iets dat je op een festival ziet|Een cocktail of sterke drank|Iets in een garage|Iets dat stinkt|Een misdaad|Een dier in de zee
Iets waar je bang van kunt zijn|Een slechte openingszin|Iets in een pretpark|Een tv-programma|Iets dat koud is|Een vogel|Iets van hout|Iets dat je kunt kopen voor minder dan 5 euro|Een gerecht met kaas|Iets dat je beter niet dronken doet
Een verslaving|Een moordwapen|Iets in een handtas|Een bekende Belg|Iets met wielen|Een gezelschapsspel|Iets dat kan breken|Een fout in bed|Iets dat je verbergt als je ouders op bezoek komen|Een scheldwoord dat op televisie mag
Een ziekte of kwaal|Een woord met OE|Een woord met UI|Een woord met ST|Een reden om ontslagen te worden|Een woord dat eindigt op -TJE|Een woord dat begint met K|Een woord dat begint met B|Iets dat duurder is dan het waard is|Een plek om een lijk te verbergen
Iets dat je zegt om van iemand af te raken|Iets waar je spijt van krijgt|Een bekende crimineel of dictator|Een beroep dat je nooit zou willen|Een woord dat rijmt op “huis”|Een woord dat rijmt op “kat”|Een woord dat rijmt op “zee”|Een woord dat rijmt op “maan”|Een woord van drie letters|Iets dat je vindt na een wild feest`
  .split(/[|\n]/);

// Golflengte: de twee uiteinden van de schaal.
const SCALES = `koud,warm|goedkoop,duur|saai,spannend|ongezond,gezond|zacht,hard|traag,snel|lelijk,mooi|ongevaarlijk,levensgevaarlijk|voor kinderen,voor volwassenen|braaf,strafbaar
onschuldige leugen,onvergeeflijke leugen|slechte film,meesterwerk|overschat,onderschat|makkelijk,moeilijk|slechte reden om te scheiden,goede reden om te scheiden|slecht cadeau,perfect cadeau|vies,lekker|ouderwets,hip|normaal,vreemd|nuchter idee,dronken idee
onbekend,wereldberoemd|romantisch,helemaal niet romantisch|slechte gewoonte,goede gewoonte|afknapper,opwindend|marginaal,beschaafd|ontspannend,stresserend|onenightstand,trouwmateriaal|slecht moordwapen,perfect moordwapen|vergeef je meteen,vergeef je nooit|grappig,ernstig
slechte superkracht,geweldige superkracht|slechte smoes,geloofwaardige smoes|zeg je tegen iedereen,neem je mee in je graf|gênant,cool|zou ik nooit doen,zou ik elke dag doen|ruikt slecht,ruikt lekker|weinig werk,veel werk|slechte uitvinding,geniale uitvinding|niet eng,doodeng|zoet,zout
beleefd,onbeleefd|gewoon,chique|zeldzaam,overal te vinden|slechte eerste date,perfecte eerste date|geluk,talent|pijnloos,pijnlijk|niet seksueel,heel seksueel|alleen thuis,gerust in het openbaar|snack,maaltijd|flauwe mop,sterke mop`
  .split(/[|\n]/).map(s => s.split(','));
