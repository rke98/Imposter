const WORDS = {
  'Dieren': 'olifant,pinguïn,giraf,egel,dolfijn,krokodil,vlinder,kameel,eekhoorn,haai,uil,kangoeroe,schildpad,papegaai,spin,octopus,wolf,flamingo,mol,zebra,kikker,ijsbeer,slak,paard,vleermuis,struisvogel,piranha,luipaard,kwal,vleesvlieg,nijlpaard,gier,ratelslang,schorpioen,gorilla,kreeft,bloedzuiger,fret,zwarte weduwe',
  'Eten en drinken': 'pizza,wafel,frietjes,spaghetti,chocolade,soep,pannenkoek,sushi,kaas,koffie,ijsje,mosselen,banaan,hamburger,popcorn,croissant,limonade,ananas,stoofvlees,boterham,honing,aardbei,lasagne,mayonaise,taart,oester,knoflook,bitterbal,kaviaar,bloedworst,chilipeper,tiramisu,kroket,garnaal,slagroom,tartaar,tapas,whisky,absint,espresso',
  'Plaatsen': 'strand,ziekenhuis,bibliotheek,luchthaven,zwembad,supermarkt,kasteel,dierentuin,museum,bakkerij,camping,gevangenis,kerk,pretpark,bioscoop,boerderij,station,kapsalon,restaurant,sauna,begraafplaats,casino,apotheek,rechtbank,hotel,moskee,klooster,kelder,snelweg,vuurtoren,crematorium,ambassade,loopgraaf,bordeel,rusthuis,festivalweide,parkeergarage,rommelmarkt,wijnkelder,redactie',
  'Beroepen': 'brandweerman,tandarts,kok,piloot,leraar,kapper,politieagent,loodgieter,rechter,fotograaf,astronaut,boer,dokter,begrafenisondernemer,architect,slager,goochelaar,postbode,duiker,journalist,dirigent,imker,elektricien,ober,detective,chirurg,priester,barman,makelaar,deurwaarder,therapeut,beul,spion,tatoeëerder,croupier,crimineel,influencer,politicus,verpleger,escorte',
  'Sport en spel': 'voetbal,tennis,schaken,zwemmen,wielrennen,boksen,judo,golf,basketbal,skiën,bowling,surfen,turnen,darts,roulette,poker,hockey,klimmen,badminton,marathon,monopoly,paardrijden,schermen,biljart,schaatsen,kaartspel,duivensport,yoga,sumoworstelen,formule 1,parachutespringen,armworstelen,curling,polsstokspringen,schieten,lotto,paaldansen,boogschieten,bungeejump,strippoker',
  'In huis': 'stofzuiger,koelkast,spiegel,bed,wasmachine,paraplu,tandenborstel,kaars,klok,zetel,sleutel,lamp,schaar,kussen,trap,gordijn,strijkijzer,douche,afstandsbediening,broodrooster,ladder,hamer,deurbel,emmer,wekker,kluis,matras,vuilnisbak,dildo,zolder,sigarettenpeuk,tapijt,toiletborstel,wijnrek,vaatwasser,bewakingscamera,diepvries,kruimeldief,behang,gootsteen',
  'Vervoer': 'fiets,trein,vliegtuig,tractor,duikboot,helikopter,bus,step,luchtballon,ambulance,zeilboot,raket,tram,motor,taxi,vrachtwagen,skateboard,kano,caravan,kabelbaan,metro,slee,bulldozer,ferry,limousine,lijkwagen,cabrio,rolstoel,cruiseschip,vluchtauto,heftruck,koets,jetski,ruimteschip,riksja,combi,gondel,hovercraft,winkelkar,zwemvest',
  'Natuur': 'regenboog,vulkaan,woestijn,waterval,sneeuw,onweer,bos,eiland,maan,paddenstoel,cactus,storm,rivier,grot,zonnebloem,mist,gletsjer,komeet,oerwoud,zonsondergang,berg,koraal,hagel,moeras,ster,aardbeving,lawine,drijfzand,eclips,orkaan,klif,krater,poollicht,bliksem,savanne,dageraad,vloedgolf,varen,brandnetel,kadaver',
  'Kleding': 'hoed,laars,sjaal,bikini,stropdas,pyjama,handschoen,riem,jeans,zonnebril,trouwjurk,sok,regenjas,pet,hakschoen,ring,badjas,trui,smoking,pantoffel,short,rugzak,oorbel,muts,horloge,string,korset,bontjas,netkous,kilt,onderbroek,toga,bivakmuts,zwembroek,manchetknoop,luier,bretel,kogelvrij vest,sluier,jarretel',
  'Feest en vrije tijd': 'verjaardag,vuurwerk,kerstboom,carnaval,barbecue,festival,huwelijk,karaoke,picknick,discobal,sinterklaas,halloween,ballon,vakantie,kampvuur,confetti,circus,toneelstuk,puzzel,dansen,kermis,wijnproeverij,vissen,quiz,champagne,afterparty,babyborrel,kroegentocht,bruiloft,personeelsfeest,escaperoom,straatfeest,cocktailbar,vuurspuwer,polonaise,speeddate,schoolreünie,vrijgezellendag,receptie,koffietafel',
  'Bekende figuren': 'Harry Potter,Batman,Shrek,Kuifje,Super Mario,Darth Vader,Sherlock Holmes,Pinokkio,James Bond,Dracula,Robin Hood,Barbie,King Kong,Hannibal Lecter,Homer Simpson,Rambo,Frankenstein,Cleopatra,Napoleon,Elvis Presley,Marilyn Monroe,Einstein,Casanova,Al Capone,Freddie Mercury,Donald Trump,Fidel Castro,Kim Kardashian,Madonna,Michael Jackson,Dexter,Tony Soprano,de paus,Rasputin,Jack the Ripper,Mona Lisa,Lady Gaga,Pablo Escobar,Julius Caesar,Zorro',
  'Na middernacht': 'kater,onenightstand,stripclub,tequila,handboeien,condoom,vrijgezellenfeest,nachtclub,lingerie,datingapp,buitenwipper,tattoo,alcoholtest,striptease,massage,shotje,ex,vreemdgaan,nachtbus,zatlap,naaktstrand,kebab,politiecel,voorspel,wandeling van schaamte,morning-afterpil,jaloezie,trio,kotszak,katerontbijt,naaktfoto,geheime relatie,zuigzoen,dronken sms,verkeerde bed,paaldanseres,glijmiddel,sixpack,wodka,minibar'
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
citroen,limoen|sinaasappel,mandarijn|massage,voorspel|taart,cake|ijsje,milkshake|barbecue,picknick|bakker,slager|kapper,schoonheidsspecialist|bus,taxi|motor,bromfiets
priester,dominee|sauna,jacuzzi|whisky,cognac|gin,wodka|begraven,cremeren|minnaar,ex|sigaret,sigaar|naaktstrand,sauna
bh,bikini|parfum,deodorant|pistool,geweer|dief,oplichter|therapeut,priester|horoscoop,voorspelling|vrijgezellenfeest,personeelsfeest|Tinder,sollicitatiegesprek
echtgenoot,huisgenoot|kater,jetlag|luier,maandverband|escorte,politicus|botox,make-up|spion,detective|advocaat,rechter|rusthuis,gevangenis
erfenis,loterij|coma,slaap|tango,worstelen|dagboek,testament|flirten,liegen|matras,luchtbed|ezel,paard|kikker,pad
sneeuwman,standbeeld|wijnkelder,schuilkelder|hypotheek,huwelijk|toast,speech|parkeerboete,belasting|kwal,octopus|vuurwerk,schietpartij|masker,make-up
lift,roltrap|biecht,ondervraging|chirurg,slager`
  .split(/[|\n]/).map(p => p.split(','));

// De spion: alle mogelijke locaties. De lijst staat tijdens het spel op het scherm.
const PLACES = `Begraafplaats,Bibliotheek,Bioscoop,Bordeel,Camping,Casino,Crematorium,Cruiseschip,Dierentuin,Duikboot,Escaperoom,Festivalweide,Frituur,Gevangenis,Kapsalon,Kerk,Klooster,Luchthaven,Museum,Naaktstrand,Nachtclub,Politiekantoor,Pretpark,Rechtbank,Restaurant,Ruimtestation,Rusthuis,Sauna,Skipiste,Station,Strand,Stripclub,Supermarkt,Tatoeagezaak,Theater,Trouwzaal,Vliegtuig,Voetbalstadion,Ziekenhuis,Zwembad`.split(',');

// De valse kunstenaar: dingen die je met een paar lijnen kunt tekenen.
const DRAW = {
  'Dieren': 'olifant,giraf,slak,vis,pinguïn,spin,kat,schildpad,uil,slang,vlinder,krokodil,konijn,egel,octopus,kameel,haai,flamingo,varken,schorpioen,vleermuis,kreeft,kwal,papegaai,muis,zwaan',
  'Eten en drinken': 'pizza,ijsje,banaan,hamburger,taart,frietjes,wortel,kaas,ei,druiven,ananas,koffie,lolly,croissant,aardbei,spiegelei,champignon,wijnglas,kip aan het spit,sushi,garnaal,chilipeper,worst,donut,watermeloen',
  'In huis': 'lamp,stoel,schaar,paraplu,sleutel,bed,kaars,bril,trap,klok,theepot,tandenborstel,televisie,badkuip,hamer,toilet,spiegel,kluis,mixer,strijkijzer,wasmachine,deurbel,ladder,stopcontact,vaas',
  'Vervoer': 'fiets,zeilboot,vliegtuig,tractor,raket,luchtballon,helikopter,trein,duikboot,bus,skateboard,vrachtwagen,lijkwagen,motor,kano,step,rolstoel,ufo,takelwagen,parachute,kruiwagen',
  'Buiten': 'boom,vulkaan,regenboog,cactus,paddenstoel,zonnebloem,sneeuwman,tent,vuurtoren,kasteel,molen,eiland,brug,iglo,waterput,spinnenweb,grafsteen,fontein,bliksem,palmboom,vogelverschrikker,kampvuur',
  'Lichaam en kleding': 'hand,oog,hoed,neus,voet,trui,handschoen,kroon,tand,stropdas,snor,bh,hakschoen,string,bil,mond,bikini,baard,onderbroek,litteken,wenkbrauw,riem,navel',
  'Nacht en misdaad': 'cocktail,wijnfles,sigaret,handboeien,pistool,doodskist,skelet,mes,galg,bom,doodshoofd,bierglas,dobbelsteen,spook,gifflesje,bankkluis,bivakmuts,bijl,vampier,sigaar,hanger met schedel,lippenstift,zaklamp,gemaskerde dief'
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
brug:rivier,over,water,rijden|belastingen:geld,betalen,staat,aangifte|kermis:molen,botsauto,suikerspin,attractie|heks:bezem,toveren,neus,ketel|supermarkt:kopen,winkel,kar,kassa
tattoo:inkt,naald,huid,tekening|condoom:seks,rubber,zwanger,veilig|testament:erfenis,dood,notaris,geld|jaloezie:partner,vreemd,gevoel,verdacht|sauna:heet,naakt,zweten,hout|hittegolf:warm,zomer,zon,graden|moord:dood,mes,dader,politie|gijzelaar:losgeld,ontvoering,vast,bank
kannibaal:mens,vlees,eten,Hannibal|crematorium:as,dood,vuur,urne|doping:sport,winnen,drugs,wielrennen|roddel:praten,geheim,achter,verhaal|vluchtauto:bank,overval,snel,politie|dieet:eten,vermageren,kilo,gezond|therapie:praten,probleem,zetel,psycholoog|onenightstand:nacht,seks,onbekende,ochtend
sekte:leider,geloof,groep,volgen|bodybuilder:spieren,gewichten,fitness,sterk|botox:rimpels,spuiten,gezicht,jong|casino:gokken,geld,roulette,Las Vegas|cholesterol:bloed,vet,hart,dokter|deurwaarder:schuld,geld,brief,meubels|dictator:macht,land,leider,Hitler|dronkaard:alcohol,fles,café,verslaafd
gijzeling:losgeld,bank,politie,wapen|guillotine:hoofd,Frankrijk,revolutie,vallen|horoscoop:sterren,teken,toekomst,maagd|huurmoordenaar:geld,schieten,opdracht,dood|invalidenparking:blauw,auto,plaats,kaart|kerkhof:graf,dood,bloemen,begraven|lijkwagen:zwart,dood,kist,auto|loterij:winnen,nummers,miljoen,geluk
narcist:zelf,ego,spiegel,mooi|nonkel:familie,broer,tante,feest|pokerface:gezicht,kaarten,emotie,bluf|puberteit:hormonen,puistjes,tiener,stem|rode loper:sterren,film,Hollywood,foto|ruzie:schreeuwen,kwaad,discussie,koppel|scheet:stinken,lucht,geluid,wc|slaapwandelen:nacht,bed,droom,onbewust
snurken:slapen,geluid,neus,partner|spijt:sorry,fout,achteraf,gevoel|sprinkhaan:groen,insect,plaag,poten|tepel:borst,melk,bh,lichaam|vasectomie:man,kinderen,knippen,dokter|voodoo:pop,naald,vloek,Haïti|waarzegster:toekomst,bol,kaarten,hand|wc-papier:rol,billen,vegen,wit
zelfbruiner:oranje,zon,huid,crème|zombie:levend,dood,hersenen,traag
adoptie:kind,ouders,papieren,gezin|affaire:geheim,minnaar,hotel,bedriegen|airbag:auto,botsing,ballon,stuur|alarm:sirene,inbreker,lawaai,code|ambulance:ziekenwagen,sirene,spoed,ongeval
anesthesist:verdoven,slapen,operatie,dokter|antiek:oud,meubel,veiling,waarde|aphrodisiacum:oesters,lust,opwinden,seks|archeoloog:graven,oud,botten,museum|asbak:sigaret,roken,peuk,tafel
autopsie:lijk,snijden,dokter,doodsoorzaak|babysit:kinderen,avond,ouders,oppassen|badjas:douche,hotel,aantrekken,zacht|balkon:buiten,appartement,verdieping,roken|bankoverval:geld,masker,kluis,wapen
bekentenis:toegeven,schuldig,politie,waarheid|bh:borsten,sluiting,ondergoed,cup|biecht:priester,zonde,kerk,vergeven|bierbuik:drinken,dik,man,pint|blinddoek:ogen,zien,donker,binden
bloedgroep:positief,donor,letter,transfusie|bommelding:ontruimen,telefoon,dreigen,ontploffen|bordeel:betalen,rode,hoer,seks|burn-out:werk,moe,stress,thuis|buurman:naast,wonen,heg,lawaai
cameltoe:broek,strak,vrouw,zichtbaar|carnaval:verkleden,stoet,Aalst,masker|catwalk:model,mode,lopen,show|chirurg:snijden,operatie,ziekenhuis,mes|commune:samen,wonen,hippies,delen
complottheorie:geheim,geloven,regering,plat|cryptomunt:bitcoin,digitaal,geld,koers|decolleté:borsten,diep,jurk,kijken|diploma:school,papier,studeren,geslaagd|doodskist:begraven,hout,lijk,deksel
douche:water,wassen,nat,zeep|drugshond:snuffelen,politie,neus,luchthaven|duel:twee,pistool,vechten,eer|ego:groot,ik,zelf,trots|eiland:zee,water,palmboom,onbewoond
erectie:stijf,penis,man,pil|escort:betalen,gezelschap,hotel,seks|euthanasie:sterven,dokter,keuze,lijden|exorcist:duivel,priester,uitdrijven,film|fetisj:voeten,leer,opwinden,raar
flatulentie:scheet,wind,stinken,buik|flitspaal:snelheid,foto,boete,auto|fooi:ober,restaurant,geld,extra|gebit:tanden,mond,vals,glas|geheugenverlies:vergeten,hoofd,herinneren,ongeluk
gemeentehuis:trouwen,burgemeester,paspoort,loket|gerechtsdokter:lijk,dood,onderzoeken,misdaad|geweten:slecht,goed,schuldgevoel,stem|gifbeker:Socrates,drinken,dood,vergif|glijmiddel:nat,seks,tube,glad
gluurder:kijken,raam,verrekijker,stiekem|god:hemel,geloof,bidden,kerk|grafsteen:naam,dood,marmer,kerkhof|hallucinatie:zien,echt,paddenstoel,drugs|hamster:wiel,wangen,kooi,knaagdier
hernia:rug,pijn,tillen,schijf|hersenspoeling:sekte,geloven,hoofd,manipuleren|hondendrol:trappen,schoen,stoep,zakje|huisarrest:enkelband,binnen,straf,buitenkomen|hypnose:slapen,slinger,ogen,trance
inbreker:stelen,nacht,raam,bivakmuts|incontinentie:plassen,luier,oud,ophouden|jackpot:winnen,casino,geld,gokkast|karma:terugkrijgen,goed,slecht,boeddhisme|klokkenluider:geheim,bedrijf,onthullen,lekken
kogelvrij:vest,schieten,wapen,beschermen|koorddanser:evenwicht,circus,hoog,touw|leugendetector:waarheid,test,politie,liegen|libido:zin,seks,hormonen,drang|lijfwacht:beschermen,ster,groot,zonnebril
losgeld:ontvoeren,betalen,koffer,eisen|maagzuur:branden,eten,pil,slokdarm|maîtresse:geheim,vrouw,getrouwd,koning|masochist:pijn,graag,zweep,genieten|massage:rug,olie,handen,ontspannen
menopauze:vrouw,opvliegers,leeftijd,hormonen|menstruatie:bloed,maand,tampon,vrouw|moestuin:groenten,planten,aarde,tomaten|motief:reden,moord,waarom,dader|mummie:Egypte,doeken,piramide,dood
naaktstrand:kleren,bloot,zee,zonnen|naturist:bloot,kleren,camping,natuur|nachtmerrie:dromen,slapen,wakker,eng|notaris:huis,handtekening,akte,kopen|ontgroening:student,vernederen,club,drinken
ontvoering:losgeld,kind,busje,verdwijnen|orgasme:hoogtepunt,klaarkomen,seks,kreunen|orgie:groep,seks,Romeinen,samen|paaldanseres:strippen,club,draaien,stang|paparazzi:foto,bekend,achtervolgen,roddelblad
pedicure:voeten,nagels,eelt,verzorgen|piercing:gaatje,ring,naald,navel|pincode:cijfers,kaart,bank,vier|placebo:nep,pil,werken,medicijn|poetsvrouw:schoonmaken,dweil,huis,stofzuiger
polygamie:meerdere,trouwen,vrouwen,man|preek:priester,kerk,lang,luisteren|quarantaine:ziek,binnen,besmet,dagen|rechter:hamer,vonnis,toga,schuldig|regisseur:film,acteurs,stoel,actie
reïncarnatie:leven,terugkomen,dood,dier|rolstoel:zitten,wielen,duwen,verlamd|rouwkrans:bloemen,begrafenis,lint,rond|seriemoordenaar:doden,slachtoffers,meerdere,dader|skelet:botten,schedel,lichaam,binnenkant
slaappil:nacht,wakker,innemen,medicijn|smeergeld:omkopen,politicus,betalen,corrupt|spermabank:donor,potje,zwanger,invriezen|spiekbriefje:examen,school,stiekem,antwoorden|spookrijder:snelweg,verkeerd,richting,auto
stalker:achtervolgen,volgen,geobsedeerd,ex|stamboom:familie,voorouders,takken,opa|standbeeld:brons,plein,stil,duiven|swingers:koppels,ruilen,seks,club|taxidermist:opzetten,dieren,dood,vullen
toyboy:jong,oudere,vrouw,minnaar|valscherm:springen,vliegtuig,lucht,zweven|verjaring:misdaad,tijd,straf,jaren|vibrator:trillen,batterij,vrouw,seksspeeltje|viagra:blauw,pil,man,stijf
vingerafdruk:politie,spoor,hand,uniek|vluchtmisdrijf:auto,ongeval,doorrijden,dader|voyeur:kijken,gluren,stiekem,bloot|vreemdgaan:bedriegen,partner,minnaar,trouw|vrijgezellenfeest:trouwen,bruid,vrienden,stripper
weduwe:man,dood,zwart,vrouw|weegschaal:kilo,gewicht,badkamer,dieet|wijnkelder:flessen,rood,koel,ondergronds|witwassen:geld,zwart,maffia,crimineel|zweetvoeten:stinken,sokken,schoenen,kaas
zwemvest:drijven,boot,oranje,redden`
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
zou morgen spijt hebben van vandaag?
zou het best overleven in de gevangenis?
neemt de meeste geheimen mee in het graf?
heeft de vuilste keuken?
is het snelst beledigd?
zou een lifter meenemen en er spijt van krijgen?
zou op een begrafenis iemand proberen te versieren?
heeft de duurste smaak en de leegste rekening?
zou de beste vriend verraden voor strafvermindering?
wordt later de meest gevreesde bewoner van het rusthuis?
geeft het slechtste cadeau?
zou een wildvreemde kussen voor een weddenschap?
wenst de baas het vaakst dood?
is het slechtst in doen alsof hij of zij luistert?
heeft de meeste ongelezen berichten, en doet alsof niet?
zou een lijk vinden en eerst een foto maken?
is het gevaarlijkst achter het stuur?
zou een realityprogramma winnen door iedereen te bedriegen?
is het irritantst op reis?
zou als eerste huilen in de cel?
heeft ooit iemand geghost die dat niet verdiende?
zou voor een nacht met een beroemdheid alles riskeren?
komt terug van het toilet met een nieuw liefdesverhaal?
zou de slechtste verpleger zijn?
krijgt ooit een true-crimedocumentaire?
zou zonder blikken of blozen in een lijkwagen slapen?
eet stiekem iets van een ander uit de koelkast?
is de grootste snob?
maakt van elke mug een olifant?
zou het langst zonder seks kunnen?
houdt het nog geen week vol zonder seks?
zou een ex uitnodigen op het eigen huwelijk?
heeft de beste alibi’s?
zou zichzelf aangeven uit schuldgevoel?
zou met een kunstmatige intelligentie trouwen?
weet het meest over de anderen, en zwijgt erover?
zou de laatste reddingsboot nemen zonder om te kijken?
verandert het hardst in gezelschap van een knap iemand?
zou vanavond de rekening ontlopen?
heeft het grootste talent om ruzie te stoken?
heeft een nummer in de gsm onder een valse naam?`
  .split('\n');

// Tikkende bom: opdrachten. Iedereen noemt om beurt iets dat past.
const BOMB = `Iets in een koelkast|Een dier met vier poten|Een land in Europa|Iets dat rood is|Een beroep|Een soort fruit|Een groente|Iets op een strand|Een automerk|Een reden om te scheiden
Een smoes om een date vroeg te stoppen|Iets in een badkamer|Een sport met een bal|Iets dat vliegt|Een smaak van ijs|Een film|Een instrument|Iets in een nachtkastje|Een lichaamsdeel|Iets dat plakt
Een stad in België|Een hoofdstad|Iets op een pizza|Een drank|Iets dat lawaai maakt|Een kledingstuk|Iets in een ziekenhuis|Een stripfiguur of tekenfilmfiguur|Iets dat je in een koffer steekt|Een soort seksspeeltje of iets dat erop lijkt
Iets dat je niet zegt tegen je schoonmoeder|Een zanger, zangeres of groep|Iets dat rond is|Een reden om te laat te komen|Iets dat je op een festival ziet|Een cocktail of sterke drank|Iets in een garage|Iets dat stinkt|Een misdaad|Een dier in de zee
Iets waar je bang van kunt zijn|Een slechte openingszin|Iets in een pretpark|Een tv-programma|Iets dat koud is|Een vogel|Iets van hout|Iets dat je kunt kopen voor minder dan 5 euro|Een gerecht met kaas|Iets dat je beter niet dronken doet
Een verslaving|Een moordwapen|Iets in een handtas|Een bekende Belg|Iets met wielen|Een gezelschapsspel|Iets dat kan breken|Een fout in bed|Iets dat je verbergt als je ouders op bezoek komen|Een scheldwoord dat op televisie mag
Een ziekte of kwaal|Een woord met OE|Een woord met UI|Een woord met ST|Een reden om ontslagen te worden|Een woord dat eindigt op -TJE|Een woord dat begint met K|Een woord dat begint met B|Iets dat duurder is dan het waard is|Een plek om een lijk te verbergen
Iets dat je zegt om van iemand af te raken|Iets waar je spijt van krijgt|Een bekende crimineel of dictator|Een beroep dat je nooit zou willen|Een woord dat rijmt op “huis”|Een woord dat rijmt op “kat”|Een woord dat rijmt op “zee”|Een woord dat rijmt op “maan”|Een woord van drie letters|Iets dat je vindt na een wild feest
Iets dat je roept tijdens een ruzie|Een reden om iemand te ghosten|Iets in de kelder van een seriemoordenaar|Iets dat je niet googelt op het werk|Een manier om dood te gaan|Een zin die elk feest verpest|Een plek voor stiekeme seks|Iets dat je zegt met een kater
Een smoes voor de politie|Een beroemde schurk|Iets dat je steelt uit een hotel|Een reden om te huilen|Iets dat niet in een lichaamsopening hoort|Een koosnaam|Iets op een begrafenis|Een slecht cadeau
Een woord voor geld|Een synoniem voor dronken|Iets dat je alleen doet als niemand kijkt|Een beroemdheid die je aantrekkelijk vindt|Iets dat je mist op een onbewoond eiland|Een politicus|Iets in een politiekantoor|Iets waar mensen over liegen op een datingapp
Een reden om te verhuizen|Een horrorfilm of thriller|Iets dat je niet leent aan anderen|Een drug of verslavend middel|Iets dat je in de goot vindt|Een beroemd koppel|Een zonde|Iets dat je doet voor geld
Iets dat jeukt|Iets dat je hoort door een dunne muur|Een ergernis in het verkeer|Een vloek in het dialect|Iets dat je na je dertigste niet meer doet|Iets dat elke schoonfamilie zegt|Een woord met OU|Een woord dat eindigt op -LIJK`
  .split(/[|\n]/);

// Golflengte: de twee uiteinden van de schaal.
const SCALES = `koud,warm|goedkoop,duur|saai,spannend|ongezond,gezond|zacht,hard|traag,snel|lelijk,mooi|ongevaarlijk,levensgevaarlijk|voor kinderen,voor volwassenen|braaf,strafbaar
onschuldige leugen,onvergeeflijke leugen|slechte film,meesterwerk|overschat,onderschat|makkelijk,moeilijk|slechte reden om te scheiden,goede reden om te scheiden|slecht cadeau,perfect cadeau|vies,lekker|ouderwets,hip|normaal,vreemd|nuchter idee,dronken idee
onbekend,wereldberoemd|romantisch,helemaal niet romantisch|slechte gewoonte,goede gewoonte|afknapper,opwindend|marginaal,beschaafd|ontspannend,stresserend|onenightstand,trouwmateriaal|slecht moordwapen,perfect moordwapen|vergeef je meteen,vergeef je nooit|grappig,ernstig
slechte superkracht,geweldige superkracht|slechte smoes,geloofwaardige smoes|zeg je tegen iedereen,neem je mee in je graf|gênant,cool|zou ik nooit doen,zou ik elke dag doen|ruikt slecht,ruikt lekker|weinig werk,veel werk|slechte uitvinding,geniale uitvinding|niet eng,doodeng|zoet,zout
beleefd,onbeleefd|gewoon,chique|zeldzaam,overal te vinden|slechte eerste date,perfecte eerste date|geluk,talent|pijnloos,pijnlijk|niet seksueel,heel seksueel|alleen thuis,gerust in het openbaar|snack,maaltijd|flauwe mop,sterke mop
nuchter te verdragen,alleen dronken te verdragen|eerlijk,manipulatief|onschuldige hobby,verdachte hobby|slechte plek voor seks,goede plek voor seks|zachte dood,gruwelijke dood|vriend,vijand|voor één nacht,voor het leven|goede leider,gevaarlijke leider
kleine zonde,recht naar de hel|zou ik vergeten,trauma voor het leven|privé,openbaar|preuts,losbandig|slechte grafrede,perfecte grafrede|klein risico,groot risico|slecht alibi,waterdicht alibi|arm,schatrijk
waardeloos beroep,droomberoep|slechte vader of moeder,ouder van het jaar|geen ego,gigantisch ego|zegt niets over je,zegt alles over je|mag op het werk,ontslag op staande voet|slechte laatste maaltijd,perfecte laatste maaltijd|beschamende muziek,goede muziek|niet verslavend,zwaar verslavend
wijs,dom|fatsoenlijke scheldnaam,kwetsende scheldnaam|overleef je,overleef je niet|modern,middeleeuws|liefde,lust|iets voor maandag,iets voor zaterdagnacht`
  .split(/[|\n]/).map(s => s.split(','));
