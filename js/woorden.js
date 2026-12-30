const WORDS = {
  'Dieren': 'olifant,pinguïn,giraf,egel,dolfijn,krokodil,vlinder,kameel,eekhoorn,haai,uil,kangoeroe,schildpad,papegaai,spin,octopus,wolf,flamingo,mol,zebra,kikker,ijsbeer,slak,paard,vleermuis',
  'Eten en drinken': 'pizza,wafel,frietjes,spaghetti,chocolade,soep,pannenkoek,sushi,kaas,koffie,ijsje,mosselen,banaan,hamburger,popcorn,croissant,limonade,ananas,stoofvlees,boterham,honing,aardbei,lasagne,mayonaise,taart',
  'Plaatsen': 'strand,ziekenhuis,bibliotheek,luchthaven,zwembad,supermarkt,kasteel,dierentuin,museum,bakkerij,camping,gevangenis,kerk,pretpark,bioscoop,boerderij,station,kapsalon,restaurant,sauna,begraafplaats,casino,apotheek,speeltuin,hotel',
  'Beroepen': 'brandweerman,tandarts,kok,piloot,leraar,kapper,politieagent,loodgieter,rechter,fotograaf,astronaut,boer,dokter,clown,architect,slager,goochelaar,postbode,duiker,journalist,dirigent,imker,elektricien,ober,detective',
  'Sport en spel': 'voetbal,tennis,schaken,zwemmen,wielrennen,boksen,judo,golf,basketbal,skiën,bowling,surfen,turnen,darts,verstoppertje,poker,hockey,klimmen,badminton,marathon,monopoly,paardrijden,trampoline,biljart,schaatsen',
  'In huis': 'stofzuiger,koelkast,spiegel,bed,wasmachine,paraplu,tandenborstel,kaars,klok,zetel,sleutel,lamp,schaar,kussen,trap,gordijn,strijkijzer,douche,afstandsbediening,broodrooster,ladder,hamer,deurbel,emmer,wekker',
  'Vervoer': 'fiets,trein,vliegtuig,tractor,duikboot,helikopter,bus,step,luchtballon,ambulance,zeilboot,raket,tram,motor,taxi,vrachtwagen,skateboard,kano,caravan,kabelbaan,metro,slee,bulldozer,ferry,limousine',
  'Natuur': 'regenboog,vulkaan,woestijn,waterval,sneeuw,onweer,bos,eiland,maan,paddenstoel,cactus,storm,rivier,grot,zonnebloem,mist,gletsjer,komeet,oerwoud,zonsondergang,berg,koraal,hagel,moeras,ster',
  'Kleding': 'hoed,laars,sjaal,bikini,stropdas,pyjama,handschoen,riem,jeans,zonnebril,trouwjurk,sok,regenjas,pet,hakschoen,ring,badjas,trui,smoking,pantoffel,short,rugzak,oorbel,muts,horloge',
  'Feest en vrije tijd': 'verjaardag,vuurwerk,kerstboom,carnaval,barbecue,festival,huwelijk,karaoke,picknick,discobal,sinterklaas,halloween,ballon,vakantie,kampvuur,confetti,circus,toneelstuk,puzzel,dansen,kermis,breien,vissen,quiz,champagne',
  'Bekende figuren': 'Harry Potter,Spider-Man,Batman,Shrek,Pippi Langkous,Kuifje,Super Mario,Darth Vader,Sneeuwwitje,Sherlock Holmes,Assepoester,Pinokkio,James Bond,Nijntje,Mickey Mouse,Dracula,Robin Hood,Elsa,Pikachu,Asterix,Barbie,Garfield,Peter Pan,King Kong,Mega Mindy'
};
for (const c in WORDS) WORDS[c] = WORDS[c].split(',');

// Undercover: de groep krijgt het ene woord, de undercover het andere (de app wisselt willekeurig).
const PAIRS = `koffie,thee|kat,hond|gitaar,viool|appel,peer|trein,tram|zee,meer|pizza,lasagne|voetbal,rugby|zwembad,strand|tandarts,dokter
bril,zonnebril|boek,tijdschrift|bier,wijn|kaars,lamp|sneeuw,hagel|vlinder,libel|konijn,haas|wolf,vos|ketchup,mayonaise|wafel,pannenkoek
fiets,step|vliegtuig,helikopter|maan,ster|bioscoop,theater|brandweerman,politieagent|sjaal,muts|zetel,stoel|douche,bad|mes,schaar|potlood,balpen
kasteel,paleis|Batman,Superman|Sinterklaas,Kerstman|verjaardag,huwelijk|krokodil,hagedis|bij,wesp|dolfijn,haai|leeuw,tijger|kikker,pad|kip,eend
frietjes,chips|chocolade,karamel|soep,saus|boter,kaas|melk,yoghurt|tennis,badminton|skiën,snowboarden|judo,boksen|camping,hotel|school,universiteit
bos,park|berg,heuvel|rivier,kanaal|storm,onweer|horloge,wekker|ring,armband|rugzak,koffer|laars,sandaal|deken,kussen|spiegel,raam
radio,televisie|foto,schilderij|piano,orgel|trommel,tamboerijn|heks,tovenaar|piraat,ridder|vampier,zombie|circus,kermis|ballon,zeepbel|puzzel,kruiswoordraadsel
citroen,limoen|sinaasappel,mandarijn|aardbei,framboos|taart,cake|ijsje,milkshake|barbecue,picknick|bakker,slager|kapper,schoonheidsspecialist|bus,taxi|motor,bromfiets`
  .split(/[|\n]/).map(p => p.split(','));

// De spion: alle mogelijke locaties. De lijst staat tijdens het spel op het scherm.
const PLACES = `Bakkerij,Begraafplaats,Bibliotheek,Bioscoop,Boerderij,Camping,Casino,Dierentuin,Duikboot,Frituur,Gevangenis,Kapsalon,Kasteel,Kerk,Luchthaven,Museum,Politiekantoor,Pretpark,Restaurant,Ruimtestation,School,Skipiste,Station,Strand,Supermarkt,Theater,Vliegtuig,Voetbalstadion,Ziekenhuis,Zwembad`.split(',');

// De valse kunstenaar: dingen die je met een paar lijnen kunt tekenen.
const DRAW = {
  'Dieren': 'olifant,giraf,slak,vis,pinguïn,spin,kat,schildpad,uil,slang,vlinder,krokodil,konijn,egel,octopus,kameel',
  'Eten en drinken': 'pizza,ijsje,banaan,hamburger,taart,frietjes,wortel,kaas,ei,druiven,ananas,koffie,lolly,croissant,aardbei',
  'In huis': 'lamp,stoel,schaar,paraplu,sleutel,bed,kaars,bril,trap,klok,theepot,tandenborstel,televisie,badkuip,hamer',
  'Vervoer': 'fiets,zeilboot,vliegtuig,tractor,raket,luchtballon,helikopter,trein,duikboot,bus,skateboard,vrachtwagen',
  'Buiten': 'boom,vulkaan,regenboog,cactus,paddenstoel,zonnebloem,sneeuwman,tent,vuurtoren,kasteel,molen,eiland,brug,iglo',
  'Lichaam en kleding': 'hand,oog,hoed,schoen,neus,voet,trui,handschoen,kroon,tand,oor,stropdas,sok,snor'
};
for (const c in DRAW) DRAW[c] = DRAW[c].split(',');

// Verboden woord: eerst het woord, daarna de vier woorden die je niet mag zeggen.
const TABOO = `strand:zee,zand,zon,zwemmen|koelkast:koud,eten,keuken,bewaren|brandweer:vuur,blussen,water,rood|pizza:Italië,kaas,rond,oven|verjaardag:taart,cadeau,jaar,feest
olifant:slurf,groot,grijs,Afrika|tandarts:tanden,boren,mond,pijn|regenboog:kleuren,regen,zon,lucht|voetbal:bal,doel,ploeg,schoppen|trein:spoor,station,rijden,wagon
kapper:haar,knippen,schaar,salon|vampier:bloed,tanden,Dracula,nacht|paraplu:regen,nat,droog,openen|bibliotheek:boeken,lezen,lenen,stil|piraat:schip,schat,papegaai,zee
kerstboom:lichtjes,ballen,groen,december|astronaut:ruimte,maan,raket,pak|wekker:slapen,ochtend,opstaan,alarm|spiegel:zien,glas,jezelf,badkamer|barbecue:vlees,vuur,buiten,zomer
luchthaven:vliegtuig,reizen,koffer,vakantie|spin:web,acht,poten,insect|chocolade:zoet,bruin,cacao,reep|huwelijk:trouwen,bruid,ring,kerk|sneeuwman:winter,wortel,koud,maken
gitaar:snaren,muziek,spelen,instrument|ziekenhuis:dokter,ziek,bed,verpleger|vulkaan:lava,berg,uitbarsting,heet|goochelaar:truc,konijn,hoed,toveren|schaken:koning,bord,zwart,paard
stofzuiger:vuil,vloer,proper,zuigen|dierentuin:dieren,kooi,leeuw,bezoeken|koffie:drinken,wakker,bruin,tas|camping:tent,vakantie,slapen,caravan|detective:moord,zoeken,oplossen,Sherlock
trampoline:springen,hoog,tuin,vallen|sushi:vis,Japan,rijst,rauw|zonnebril:ogen,zomer,donker,licht|lift:boven,trap,verdieping,knop|kangoeroe:Australië,springen,buidel,staart
fiets:wielen,trappen,rijden,ketting|spook:wit,eng,laken,dood|marathon:lopen,ver,kilometer,sport|tandpasta:poetsen,tanden,tube,mond|kasteel:ridder,koning,toren,oud
honing:bij,zoet,geel,pot|kompas:noorden,richting,naald,weg|karaoke:zingen,microfoon,muziek,tekst|melk:koe,wit,drinken,kaas|fotograaf:foto,camera,beeld,flits
gevangenis:cel,dief,misdaad,opsluiten|robot:machine,computer,mens,metaal|vuurwerk:oudjaar,knal,lucht,kleuren|horloge:tijd,pols,uur,klok|pinguïn:zwart,wit,ijs,vogel
wafel:Brussel,Luik,suiker,deeg|kampvuur:hout,vlam,warm,zingen|slaapzak:kamperen,tent,nacht,warm|krant:nieuws,papier,lezen,artikel|rugzak:dragen,tas,school,schouders
cactus:woestijn,stekels,plant,groen|ballon:lucht,feest,knallen,blazen|postbode:brief,bus,pakje,brengen|zwembad:water,duiken,chloor,zwemmen|circus:clown,tent,acrobaat,dieren
dokter:ziek,ziekenhuis,medicijn,patiënt|sleutel:deur,slot,openen,huis|frietjes:aardappel,frituur,zout,saus|quiz:vraag,antwoord,winnen,weten|dinosaurus:uitgestorven,groot,oud,skelet
brug:rivier,over,water,rijden|wolk:lucht,regen,wit,hemel|kermis:molen,botsauto,suikerspin,attractie|heks:bezem,toveren,neus,ketel|supermarkt:kopen,winkel,kar,kassa`
  .split(/[|\n]/).map(l => { const [word, no] = l.split(':'); return { word, no: no.split(',') }; });

// Wie van ons? Elke zin volgt op "Wie van ons ...".
const WHO = `zou het langst overleven op een onbewoond eiland?|komt altijd te laat?|zou een bank kunnen overvallen zonder betrapt te worden?|lacht het hardst om eigen grappen?|zou beroemd kunnen worden?
valt als eerste in slaap tijdens een film?|vergeet altijd waar de sleutels liggen?|zou de beste spion zijn?|kan het slechtst tegen verlies?|praat het vaakst tegen dieren?
zou meedoen aan een televisieprogramma?|eet het snelst?|verdwaalt zelfs met een kaart?|zou als eerste gillen in een spookhuis?|heeft de vreemdste muzieksmaak?
zou een marathon kunnen uitlopen?|koopt de meeste dingen die niet nodig zijn?|geeft de beste raad?|zou per ongeluk de keuken in brand steken?|kan het best een geheim bewaren?
stuurt de langste berichten?|zou het eerst wenen bij een droevige film?|zou de wereld rondreizen met alleen een rugzak?|is stiekem de baas van de groep?|zingt het luidst onder de douche?
zou president kunnen worden?|kijkt het vaakst op de gsm?|zou het best een dag zonder internet kunnen?|vertelt de sterkste verhalen?|zou een spin met de hand buitenzetten?
staat het langst voor de spiegel?|zou de lotto winnen en het ticket kwijtspelen?|kan het best koken?|zou een eigen bedrijf beginnen?|heeft altijd honger?
zou het eerst in het koude water springen?|onthoudt elke verjaardag?|zou het langst zwijgen in een wedstrijdje?|danst het best?|zou als eerste een tattoo laten zetten van iets belachelijks?
kan het slechtst liegen?|zou een alien uitnodigen voor koffie?|heeft de netste kamer?|zou het verst gaan voor een weddenschap?|neemt de meeste foto’s?
zou het best voor een klas kunnen staan?|wordt het snelst boos tijdens een gezelschapsspel?|zou een boek kunnen schrijven?|zou het eigen verjaardagsfeest vergeten?|is het vrolijkst in de ochtend?
zou met tien huisdieren eindigen?|kan het best iemand nadoen?|zou als eerste een zombieaanval overleven?|stelt alles uit tot het laatste moment?|zou een week alleen frietjes kunnen eten?
geeft de beste knuffels?|zou in slaap vallen op een festival?|weet altijd de nieuwste roddels?|zou het best een geheime identiteit kunnen verbergen?|zou honderd jaar worden?`
  .split(/[|\n]/);

// Tikkende bom: opdrachten. Iedereen noemt om beurt iets dat past.
const BOMB = `Iets in een koelkast|Een dier met vier poten|Een land in Europa|Iets dat rood is|Een beroep|Een soort fruit|Een groente|Iets op een strand|Een automerk|Een jongensnaam
Een meisjesnaam|Iets in een badkamer|Een sport met een bal|Iets dat vliegt|Een smaak van ijs|Een film|Een instrument|Iets in een klaslokaal|Een lichaamsdeel|Iets dat plakt
Een stad in België|Een hoofdstad|Iets op een pizza|Een drank|Iets dat lawaai maakt|Een kledingstuk|Iets in een ziekenhuis|Een stripfiguur of tekenfilmfiguur|Iets dat je in een koffer steekt|Een insect
Iets op een boerderij|Een zanger, zangeres of groep|Iets dat rond is|Een reden om te laat te komen|Iets dat je op een festival ziet|Een soort snoep|Iets in een garage|Iets dat stinkt|Een feest of feestdag|Een dier in de zee
Iets waar je bang van kunt zijn|Een kleur|Iets in een pretpark|Een televisieprogramma|Iets dat koud is|Een vogel|Iets van hout|Iets dat je kunt kopen voor minder dan 5 euro|Een gerecht met kaas|Iets dat je op school leert
Iets dat je ’s ochtends doet|Een smoes om niet te moeten afwassen|Iets in een handtas|Een bekende Belg|Iets met wielen|Een gezelschapsspel|Iets dat kan breken|Een sprookjesfiguur|Iets op een bureau|Een bloem of boom
Een woord met SCH|Een woord met OE|Een woord met UI|Een woord met ST|Een woord met EI|Een woord dat eindigt op -TJE|Een woord dat begint met K|Een woord dat begint met B|Een woord met een dubbele L|Een woord met AU
Een woord dat begint met V|Een woord met IJ|Een woord dat eindigt op -HEID|Een woord met NG|Een woord dat rijmt op “huis”|Een woord dat rijmt op “kat”|Een woord dat rijmt op “zee”|Een woord dat rijmt op “maan”|Een woord van drie letters|Een woord met een X of een Q`
  .split(/[|\n]/);

// Golflengte: de twee uiteinden van de schaal.
const SCALES = `koud,warm|goedkoop,duur|saai,spannend|ongezond,gezond|zacht,hard|traag,snel|lelijk,mooi|ongevaarlijk,levensgevaarlijk|voor kinderen,voor volwassenen|nutteloos,onmisbaar
stil,luid|slechte film,meesterwerk|overschat,onderschat|makkelijk,moeilijk|klein,groot|slecht cadeau,perfect cadeau|vies,lekker|ouderwets,hip|normaal,vreemd|droog,nat
onbekend,wereldberoemd|romantisch,helemaal niet romantisch|slechte gewoonte,goede gewoonte|zomers,winters|onschuldig,strafbaar|ontspannend,stresserend|licht,zwaar|slechte huisdieren,goede huisdieren|kinderachtig,volwassen|grappig,ernstig
slechte superkracht,geweldige superkracht|ontbijt,avondeten|natuurlijk,kunstmatig|kort,lang|zou ik nooit doen,zou ik elke dag doen|ruikt slecht,ruikt lekker|weinig werk,veel werk|slechte uitvinding,geniale uitvinding|niet eng,doodeng|zoet,zout
beleefd,onbeleefd|gewoon,chique|zeldzaam,overal te vinden|slecht idee op een eerste date,goed idee op een eerste date|geluk,talent|pijnloos,pijnlijk|proper,vuil|voor thuis,voor in het openbaar|snack,maaltijd|flauwe mop,sterke mop`
  .split(/[|\n]/).map(s => s.split(','));
