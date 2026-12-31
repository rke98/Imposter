// Gesprekskaarten: om beurt een vraag voorlezen en beantwoorden, daarna mag de groep reageren.
ART.gesprek = '<g transform="rotate(-20 96 200)">' + shape('M44 48 118 44 122 164 48 168z', K) + shape('M51 55 112 51 115 157 54 161z', '#2f6bff') + shape('M61 68 97 66 98 77 62 79zM62 88 86 87 87 98 63 99z', '#fff') + '</g><g transform="rotate(20 104 200)">' + shape('M82 44 156 48 152 168 78 164z', K) + shape('M88 51 149 55 146 161 85 157z', '#ffd21f') + shape('M137 63 146 72 141 86 128 88 117 78 119 66 128 69z', K) + '</g>'
  + shape('M50 16 146 10 154 160 58 166z', K, 'transform="translate(6 5)"') + shape('M50 16 146 10 154 160 58 166z', '#fff') + shape('M70 56 84 34 114 32 131 50 127 74 111 88 113 104 91 106 89 80 106 66 106 56 97 52 90 65z', '#e3122c') + shape('M92 114 114 113 115 134 93 135z', '#e3122c')
  + shape('M42 204 26 176 28 138 40 128 50 138 52 156 84 146 94 152 90 164 100 160 106 168 100 178 108 180 110 190 98 204z', K, 'transform="translate(4 -3)"') + shape('M42 204 26 176 28 138 40 128 50 138 52 156 84 146 94 152 90 164 100 160 106 168 100 178 108 180 110 190 98 204z', '#ffe3c2') + shape('M58 166 90 164 92 168 60 172zM62 181 100 178 101 182 63 186z', '#e0a97c') + shape('M26 176 42 204 98 204 104 197 60 192z', '#e0a97c');

const GESP_DIEP = [['samen', 'Steeds dieper'], ['luchtig', 'Luchtig'], ['persoonlijk', 'Persoonlijk'], ['diep', 'Diep'], ['filter', 'Zonder filter']];
const GESP_VRAGEN = {
  luchtig: `Wat is de slechtste date die je ooit had?
Wat is het slechtste cadeau dat je ooit met een glimlach hebt aangenomen?
Welk liedje zing je luidkeels mee, terwijl je officieel een betere smaak hebt?
Wat is het nuttelooste talent dat je bezit? Een demonstratie mag.
Welke aankoop vond je geniaal, tot het pakje thuis aankwam?
Welk kapsel uit je verleden verdient een openbare verontschuldiging?
Over welk onderwerp kun je een halfuur praten zonder enige voorbereiding?
Wat ligt er al jaren bij jou thuis zonder dat iemand weet waarom?
Welke kleine ergernis maakt van jou in drie seconden een brombeer?
Welke leugen vertel je standaard op een sollicitatiegesprek?
Welke film heb je schandalig vaak gezien?
Wat eet je alleen als er niemand kijkt?
Welk woord heb je jarenlang verkeerd uitgesproken?
Als de muren van je slaapkamer konden praten, waar begonnen ze dan mee?
Wat is het raarste dat je ooit aan een onbekende hebt verteld?
Welke huisregel van vroeger snap je nog altijd niet?
Met welk personage uit een film of serie zou je morgen een weekend weggaan?
Wat is jouw vaste smoes om vroeg naar huis te gaan?
Waar geef je schandalig veel geld aan uit, en weet je partner of familie dat?
Waarin ben je veel te fanatiek?
Wat koop je in de supermarkt altijd, terwijl er thuis nog vier van staan?
Welke mode van vroeger zou je morgen opnieuw invoeren?
Waar ben je ooit hopeloos verdwaald, en wiens schuld was dat volgens jou?
Welk klusje stel je uit tot het echt pijnlijk wordt?
Je opent morgen een café. Hoe heet het, en wat staat er zeker op de kaart?
Welke gewoonte van je ouders heb je ondertussen zelf?
Wat is het domste dat je ooit deed met te veel drank op?
Welke app op je gsm zou je maar met tegenzin aan de groep tonen?
Wat is het onhandigste dat je ooit in het openbaar hebt gedaan?
Welke bekende persoon zou een vreselijke buur zijn, en waarom?
Wat doe je het eerst als je eindelijk alleen thuis bent?
Welk drankje raak je nooit meer aan, en wat is er toen gebeurd?
Welke vakantie ging van begin tot eind mis?
Wat is het laatste dat je stal, hoe klein ook?
Welke leraar herinner je je nog haarscherp, en waarom?
Wat is het vreemdste dat je de voorbije maand hebt opgezocht op het internet?
Wat is het gekste compliment dat je ooit hebt gekregen?
Met wie in deze groep zou je een dag van leven willen ruilen, en wat zoek je dan als eerste op?
Welk nummer kies jij in een karaokebar, en wie sleur je mee het podium op?
Welke beleefdheid vind jij pure tijdverspilling?
Waaraan merken je huisgenoten dat ze je beter even met rust laten?
Wat was je eerste baantje, en wat heb je er vooral níét geleerd?
Welk gerecht van vroeger wil je nooit meer op je bord?
Wie uit je kennissenkring zou het eerst in de gevangenis belanden, en waarvoor?
In welke sport zou je nog kampioen kunnen worden als je vanavond begon te trainen?
Wat is het beste dat je ooit op straat of op een rommelmarkt hebt gevonden?
Welk bericht stuurde je ooit naar de verkeerde persoon?
Wat kun je heel goed, maar verzwijg je omdat je het anders altijd moet doen?
Wat is jouw kenmerkende dansbeweging, en hoe reageren omstanders daarop?
Welk gedrag van medereizigers op de trein zou je meteen verbieden?
Wat is het duurste dat je ooit kapot hebt gemaakt?
Welke voornaam zou je kiezen als je er morgen een nieuwe moest nemen?
Welk vooroordeel over jou klopt helaas volledig?
Wat is jouw beste verhaal over een feest dat uit de hand liep?
Wat zou er op je grafsteen staan als je beste vriend hem mocht schrijven?
Wat gaat er altijd mee op reis en komt altijd ongebruikt terug?
Welk gezelschapsspel zorgde bij jou thuis voor de grootste ruzie?
Welke kleine luxe zou je nooit meer willen missen?
Welke mop vertel je al jaren, ook al lacht er nooit iemand?
Op welk moment van de dag spreken mensen jou beter niet aan?
Wat snapte je pas pijnlijk laat over relaties of seks?
Welke wereldberoemde plek viel jou lelijk tegen?
Welke combinatie van eten vind jij heerlijk en de rest van de wereld walgelijk?
Welke serie keek je helemaal uit, terwijl ze na twee afleveringen al slecht was?
Welk kledingstuk van jou zou iemand anders graag stiekem weggooien?
Wat heb je ooit gewonnen, hoe klein de prijs ook was?
Wat heb jij ooit met plakband opgelost waar eigenlijk een vakman voor nodig was?
Je bent morgen burgemeester. Wat verander je al op de eerste dag?
Welk accent of welke stem kun jij verrassend goed nadoen? Laat maar horen.
Voor welk bedrag zou je morgen je job opzeggen zonder uitleg?
Wat is het gênantste bericht dat nog altijd op je gsm staat?
Welk bijgeloof heb je, ook al weet je beter?
Hoeveel wekkers heb jij nodig, en wat gebeurt er tussen de eerste en de laatste?
Van welke avond hoop je dat er geen beelden bestaan?
Aan welk tv-programma zou jij morgen meedoen, en in welke ronde lig je eruit?
Wat is de slechtste raad die je ooit braaf hebt opgevolgd?
Welke misdaad zou jij het elegantst plegen?
Wat is het domste waarvoor je ooit veel geld betaalde?
Welke beroemdheid zou je na één etentje al niet meer verdragen?
Wat is het slechtste idee dat je ooit met volle overtuiging verdedigde?
Voor welk eten zou je een vriendschap opgeven?
Wat staat er in jouw politiedossier, als er een was?
Welke regel breek je elke week zonder enige spijt?
Waarover heb je ooit gelogen op je cv?
Welk drankje wil je nooit meer ruiken, en wat ging daaraan vooraf?
Wat is de slechtste raad die je ooit kreeg, en volgde je hem?
Welke vakantie zou je zelfs gratis niet overdoen?
Met welk excuus kom je altijd weg?
Welk dier zou jou het snelst doden, en waarom zou het gelijk hebben?
Wat zou je als eerste kopen met gestolen geld?
Welk woord spreek je al je hele leven verkeerd uit?
Wat is de raarste plek waar je ooit wakker werd?
Welk onnozel conflict heb jij veel te lang volgehouden?
Wat doe je als je denkt dat niemand je ziet in de auto?`,
  persoonlijk: `Van wie leerde je iets dat je vandaag nog elke week gebruikt?
Wanneer was je voor het laatst echt trots op jezelf?
Welke vriendschap van jou begon op een manier die niemand gelooft?
Wat waardeer je aan de persoon links van je?
Welke kleine gewoonte maakt jouw week beter?
Welk moment leek heel gewoon, maar bleek achteraf een keerpunt?
Wie mag jou midden in de nacht bellen, en wie heeft dat al gedaan?
Wat mogen vrienden altijd aan jou vragen, omdat je het graag doet?
Bij wie of waar kun je helemaal jezelf zijn?
Wat heb je pas als volwassene leren waarderen?
Welk compliment draag je al jaren met je mee?
Welke plek voelt als thuis, behalve je eigen huis?
Waaraan kunnen vrienden merken dat je ergens mee zit?
Welke beslissing nam je op je buikgevoel, en hoe liep dat af?
Om welke ruzie van vroeger kun je nu hartelijk lachen?
Wat denken mensen vaak bij de eerste ontmoeting over jou, en wat klopt daar niet van?
In welk opzicht ben je het meest veranderd sinds je achttiende?
Welk boek, welk lied of welke film kwam precies op het juiste moment?
Je krijgt een vrij jaar en genoeg geld. Wat ga je doen?
Wat wil je over vijf jaar goed kunnen dat je nu nog niet kunt?
Wie uit je schooltijd zou je graag nog eens tegenkomen, en waarom?
Waarvoor werd je ooit afgewezen, en wat kwam er in de plaats?
Wat doe je koppig zelf, ook al kun je beter hulp vragen?
Welke traditie van thuis mag nooit verdwijnen?
Wat was de mooiste dag van het voorbije jaar?
Hoe laat jij zien dat je om iemand geeft?
Welk deel van je werk of studie zou je ook gratis doen?
Waarover ben je de laatste jaren helemaal van mening veranderd?
Waar word je zenuwachtig van, ook al weet je dat het goed komt?
Welke herinnering aan iemand in deze groep maakt je nog altijd blij?
Welke rol speel jij in je familie of vriendengroep, gewild of niet?
Wat heb je ooit gedurfd waar je nu nog van staat te kijken?
Welke raad geef je vaak, maar volg je zelf zelden op?
Wanneer voelde je je voor het eerst echt volwassen?
Wat mis je het meest aan de plek waar je opgroeide?
Waarvan krijg je weer energie als de batterij helemaal leeg is?
Welke gewoonte van jezelf zou je graag kwijt?
Wie kent jou het best, en waaraan merk je dat?
Waar zou je twintigjarige zelf om lachen als die jou nu zag?
Welke kans heb je gegrepen zonder te weten waar je aan begon?
In welk gezelschap word je vanzelf stiller, en in welk net luider?
Wat wil je dit jaar nog voor de allereerste keer doen?
Welke avond zou je graag nog één keer opnieuw beleven?
Wat zeg je tegen jezelf vlak voor je iets spannends doet?
Welk voorwerp zou je nooit wegdoen, en welk verhaal hoort erbij?
Wat is het liefste dat een onbekende ooit voor je deed?
Waarin lijk je meer op je familie dan je wilt toegeven?
Waar was je vroeger bang voor, maar nu niet meer?
Waarvoor schaamde je je vroeger, terwijl je er nu mee pronkt?
Wat zou je partner of beste vriend aan jou veranderen als dat ongestraft kon?
Waar ben je jaloers op, ook al geef je het niet graag toe?
Welke vraag zouden mensen jou vaker mogen stellen?
Met wie zou je vaker willen afspreken, en wat houdt je tegen?
Wat weet je nu over de liefde dat je op je zestiende goed had kunnen gebruiken?
Wat heb je geleerd van iemand die jonger is dan jij?
Wat pak jij bewust anders aan dan de meeste mensen?
Welk hoofdstuk van je leven sla je over als mensen ernaar vragen?
Waarmee kan iemand jou in één zin kwetsen?
Wanneer deed je voor het laatst iets puur voor jezelf, en wat was het?
Welke mening durf je hier wel uit te spreken, maar op het werk niet?
Wat vind je grappig aan jezelf, ook al ziet niemand anders het?
Welk talent van iemand in deze kring zou je een week willen lenen?
Waarover kun je ’s nachts piekeren, terwijl het ’s ochtends niets voorstelt?
Welke verhuizing, reis of nieuwe start heeft jou het meest gevormd?
Wat is het beste advies dat je ooit kreeg, en van wie kwam het?
Welke vriend of vriendin heb je al het langst, en wat is jullie geheim?
Waarbij vergeet jij helemaal de tijd?
Welke belofte heb je gebroken, en weet die persoon dat?
Wat zou je beste vriend of vriendin over jou vertellen in een feestspeech?
Welke ex heeft je het meest geleerd, en was dat de bedoeling?
Wanneer heb je voor het laatst gehuild, en waarom?
Welke maaltijd zul je nooit vergeten, en wie zat er mee aan tafel?
Wanneer moest je voor het laatst je ongelijk toegeven, en hoe ging dat?
Wat heb jij nodig om je ergens welkom te voelen?
Wie in deze groep vertrouw je het grootste geheim toe, en waarom die?
Op welke leeftijd was het leven volgens jou het eenvoudigst?
Bij wie voelde je je ooit het meest bedrogen?
Welke fout van je ouders zie je jezelf herhalen?
Wanneer heb je voor het laatst iemand teleurgesteld, en wist die persoon dat?
Welke versie van jezelf mis je, en welke ben je blij kwijt te zijn?
Wat heb je opgegeven voor de liefde, en was het dat waard?
Van welke vriend heb je nooit echt afscheid genomen?
Wat is het moedigste dat je ooit deed zonder dat iemand het zag?
Waarover maakten ze thuis altijd ruzie?
Welke jaloezie heb je pas laat aan jezelf toegegeven?
Welk compliment geloof je nooit?
Wanneer was je het dichtst bij een heel ander leven?
Wat denken mensen vaak over jou dat gewoon niet klopt?
Welke ruzie zou je vandaag verliezen, maar won je toen?
Wie heeft jou ooit gered, letterlijk of niet?
Wat verzwijg je op een eerste date?
Welke gewoonte heb je overgehouden aan een slechte tijd?
Aan welke begrafenis denk je nog vaak, en waarom net die?
Wat maakt jou oneerlijk?`,
  diep: `Wat is een goed leven volgens jou, en hoe dicht zit je erbij?
Welke vriendschap is verwaterd, en wat zou je die persoon nu willen zeggen?
Waar zou je vaker nee tegen willen zeggen?
Wat zou je proberen als je zeker wist dat het niet kon mislukken?
Welke waarde geef je nooit op, ook niet als het je iets kost?
Wanneer koos je voor zekerheid, en denk je soms nog aan het avontuur?
Wat hoop je dat mensen over je zeggen als je net de kamer uit bent?
Welke droom heb je stilletjes opgeborgen, en wat is er nog van over?
Wat maakt iemand voor jou een echte vriend?
Waarin ben je strenger voor jezelf dan voor anderen?
Wat wil je al heel lang eens tegen iemand zeggen?
Op welk kruispunt in je leven ben je blij met de afslag die je nam?
Wat hoop je over tien jaar niet meer zo belangrijk te vinden?
Wat is voor jou genoeg om tevreden te zijn?
Welke kant van jezelf laat je maar aan weinig mensen zien?
Waarvoor zou je je comfortabele leven op het spel zetten?
Welke overtuiging van vroeger heb je losgelaten, en wat kwam er in de plaats?
Welke vergissing was achteraf eigenlijk een goede leermeester?
Welke keuze van iemand anders heeft jouw leven veranderd?
Waar ben je dankbaar voor, zonder dat je het vaak zegt?
Wanneer voelde je je het best begrepen, en door wie?
Wat had je tien jaar geleden al graag geweten?
Met wie zou je nog iets willen goedmaken, al is het iets kleins?
Welk risico zou je opnieuw nemen, ook al liep het niet zoals gehoopt?
Hoe weet jij dat je echt van iemand houdt?
Hoe is jouw idee van thuis veranderd door de jaren?
Welk stuk van je leven leef je vooral volgens de verwachtingen van anderen?
Wat wil je doorgeven aan de mensen die na jou komen?
Wanneer is eerlijk zijn belangrijker dan lief zijn?
Welke vrijheid zou je voor geen geld van de wereld afstaan?
Wat heeft een moeilijke keuze je geleerd over wie je bent?
Waar wil je later met trots op terugkijken?
Wat geef jij makkelijk in een vriendschap, en wat neem je moeilijk aan?
Welk verschil wil je maken, hoe klein ook?
Voor wie heb je je ooit kleiner gemaakt dan je bent?
Wanneer heb je gezwegen, terwijl je liever iets had gezegd?
Welke vroegere versie van jezelf mis je soms?
Wat slokt te veel van je tijd op, en aan wie of wat zou je die liever geven?
Wat begrijp je nu pas aan de volwassenen van vroeger?
Waaraan herken je dat een keuze echt van jou is?
Welke mening verdedig je vurig, terwijl je stiekem twijfelt?
Wat is het dapperste dat je deed zonder dat iemand het merkte?
Wat vergeef je moeilijk, en wat verrassend makkelijk?
Hoe wil je oud worden, en wie woont er dan om de hoek?
Welke raad zou je tachtigjarige zelf je vanavond geven?
Waar ben je later aan begonnen dan je had gewild?
Waar ben je ooit mee gestopt, en hoe kijk je daar nu op terug?
Wat zoek je in andere mensen dat je bij jezelf minder vindt?
Waar zou je mee doorgaan, ook als niemand het ooit te zien kreeg?
Op welke grote vraag in je leven heb je nog geen antwoord?
Waarin geloof je, ook al kun je het niet bewijzen?
Wat weegt voor jou zwaarder: gelijk krijgen of begrepen worden? Waaraan merk je dat?
Welke ontmoeting die je bijna miste, bleek heel belangrijk?
Geloof je dat mensen echt veranderen, en ben jij daar een bewijs van?
Welke grens heb je leren trekken, en wat heeft dat opgeleverd?
Wanneer was je gelukkiger dan je op dat moment besefte?
Wat probeer je nog altijd te leren over jezelf?
Wat houdt je tegen om hulp te vragen wanneer je die goed kunt gebruiken?
Welk verhaal over jezelf vertel je vaak, terwijl het misschien niet meer klopt?
Hoe groot is jouw ambitie vandaag, vergeleken met vroeger?
Voor wie zou je alles laten vallen, en hoe weet die persoon dat?
Van welke kleine keuze heb je een beetje spijt, en wat zeg je daar nu over tegen jezelf?
Met wie kun je goed zwijgen, en wat maakt die stilte zo fijn?
Wat bewonder je in mensen die heel anders leven dan jij?
Aan wie zou je een echte brief willen schrijven, en hoe luidt de eerste zin?
Hoe kijk je nu anders naar vriendschap dan vroeger?
Waarin ben je milder geworden, en waar komt dat door?
Wat zou je durven als het je niets kon schelen wat anderen denken?
Welk geluk heb je gewoon gekregen, zonder er iets voor te doen?
Welke ongeschreven regel in je leven zou je willen schrappen?
Wat mag deze groep over jou weten, ook al vroeg nog niemand ernaar?
Wat hoop je dat er over twintig jaar tussen ons hetzelfde is gebleven?
Wat heeft je de laatste tijd aan het twijfelen gebracht, op een goede manier?
Wat zou je anders doen als je wist dat je nog vijf jaar had?
Waaraan merk je dat je op de juiste plek zit?
Hoe weet je wanneer je moet volhouden en wanneer je mag loslaten?
Als je morgen sterft, welke ruzie laat je dan onafgewerkt achter?
Wat is het slechtste in jou dat je toch nuttig vindt?
Zou je willen weten hoe anderen over je praten als je dood bent?
Wat heb je iemand aangedaan dat je niet meer goed kunt maken?
Hoeveel van je karakter is eigenlijk angst?
Wanneer heb je voor het laatst gebeden, gesmeekt of gehoopt op een wonder?
Wat zou er van je overblijven zonder je werk, je geld en je uiterlijk?
Bestaat er iets waarvoor je zou doden?
Welk verlies heeft jou het meest veranderd?
Zou je de jongere versie van jezelf mogen?
Welke leugen houdt jouw familie bij elkaar?
Ben je banger om alleen te sterven of om verkeerd geleefd te hebben?
Wat zou je doen als niemand het ooit te weten kwam?
Bestaat onvoorwaardelijke liefde, of zeggen we dat alleen graag?
Welke vraag durf je jezelf niet te stellen?
Wat wil je dat er op je begrafenis níét gezegd wordt?
Van wie heb je pas na een breuk of een overlijden begrepen wat die voor je was?
Wat zou je offeren om één dag opnieuw te mogen doen?`,
  filter: `Wat is het grootste verschil tussen hoe je je voordoet en hoe je bent?
Wat denk je tijdens seks dat je nooit hardop zou zeggen?
Wie in deze groep zou je bellen als je een lijk moest verbergen, en waarom net die?
Wat is het ergste dat je ooit deed zonder betrapt te worden?
Hoeveel verdien je, en vind je dat je het waard bent? Een ruwe schatting mag.
Wat is het gemeenste dat je ooit over iemand hier dacht? Een naam hoeft niet.
Wat vind je stiekem het minst aantrekkelijke aan jezelf in bed?
Ben je ooit ontrouw geweest, of heb je er ernstig over nagedacht?
Welke relatie had je veel vroeger moeten stoppen, en wat hield je tegen?
Wat is het vreemdste dat je ooit opwindend vond?
Voor welk bedrag zou je een maand lang met niemand hier contact hebben?
Waar heb je iemand ooit voor gebruikt?
Wat is de grootste leugen die op dit moment nog loopt?
Welke mening heb je waarvoor je op je werk ontslagen zou worden?
Wie van je exen zou je vanavond nog antwoorden als die een bericht stuurde?
Wat is het langste dat je zonder seks bent geweest, en hoe voelde dat?
Wat heb je ooit gedaan uit pure wraak?
Welke persoon in je leven verdraag je alleen uit beleefdheid?
Waar ben je op je gsm het bangst voor als iemand hem nu zou openen?
Wat is de slechtste seks die je ooit had? Zonder naam, met details naar keuze.
Welk familiegeheim ken je dat je eigenlijk niet hoorde te weten?
Wat zou je doen als je één dag geen gevolgen had?
Wanneer was je zelf de slechterik in het verhaal?
Wat vind je van je eigen lichaam, eerlijk en zonder grapje?
Op wie was je ooit verliefd terwijl dat echt niet kon?
Wat heb je je ouders nooit verteld, en ga je dat nog doen?
Welke vriend zou je vandaag niet meer kiezen als je hem nu pas leerde kennen?
Waar schaam je je voor, ook al zegt iedereen dat het niet hoeft?
Wat is het duurste dat je ooit deed om indruk te maken op iemand?
Hoe wil je absoluut niet doodgaan, en hoe eigenlijk wel?
Wat is het laatste dat je veinsde: interesse, een ziekte of een orgasme?
Aan wie in deze groep zou je je kinderen toevertrouwen, en aan wie zeker niet?
Welke fantasie zou je wel willen vertellen, maar niet willen uitvoeren?
Wat is het ergste dat iemand jou ooit in je gezicht zei, en had die gelijk?
Heb je ooit iemands berichten gelezen zonder dat die het wist? Wat vond je?
Wat zou je je partner of je volgende lief liever niet vertellen over vroeger?
Welk moment zou je uit je geheugen wissen als dat kon?
Wat is de grofste fout die je op het werk hebt verzwegen?
Denk je dat jij een goed mens bent? Geef één bewijs en één tegenbewijs.
Met wie ben je ooit in bed beland om de verkeerde reden?
Wat mis je aan single zijn, of aan een relatie, dat je niet hardop zegt?
Welke van je vrienden heeft de slechtste smaak in partners?
Wat is het laatste waar je echt jaloers op was in deze groep?
Als iedereen hier je eerlijk een cijfer gaf als vriend, wat zou het zijn?
Welke verslaving heb je, klein of groot?
Waarvoor zou je je job, je relatie of je reputatie op het spel zetten?
Wat is de vuilste streek die je ooit uithaalde?
Welke vraag hoop je dat niemand je vanavond stelt?
Wie hier zou je het eerst opofferen in een zombiefilm, en waarom verdient die persoon het?
Wat is het gemeenste dat je ooit in een ruzie zei, en meende je het?
Met hoeveel mensen ben je in bed beland van wie je de achternaam niet kent?
Welke misdaad heb je al eens gepleegd, hoe klein ook?
Heb je ooit iemand gekust uit medelijden, en weet die dat?
Wat zou je partner of je laatste lief over jou klagen tegen vrienden?
Welke vriend zou je bedriegen voor genoeg geld, en wat is genoeg?
Wat is de laatste keer dat je naakt was op een plek waar dat niet hoorde?
Van wiens dood zou je stiekem opgelucht zijn? Een naam hoeft niet.
Wat vind je opwindend waar je je een beetje voor schaamt?
Welk bericht heb je ooit naar de verkeerde gestuurd, en wat stond erin?
Hoe vaak lieg je per dag, en wanneer was de laatste keer?
Wie van deze groep zou het goed doen als sekteleider, en zou jij volgen?
Welke ex heb jij slecht behandeld, en hoe zou die dat vertellen?
Wat heb je ooit met een dronken kop gedaan dat je nog altijd achtervolgt?
Wat is je zwakste excuus om geen seks te hebben, en werkte het?
Welk deel van je leven is op sociale media mooier dan in het echt?
Heb je ooit iemand gestalkt, online of te voet, en hoever ging je?
Wat zou je doen als je zeker wist dat je partner ooit vreemdging?
Wie hier heeft jou ooit gekwetst zonder het te weten?
Wat is het duurste dat je ooit gestolen of “geleend” hebt?
Welke gemene gedachte kwam vanavond al in je op?
Hoeveel seks is genoeg, en krijg je dat?
Wat heb je nog nooit aan iemand verteld, en wat is de eerste letter?`
};
for (const k in GESP_VRAGEN) GESP_VRAGEN[k] = GESP_VRAGEN[k].split('\n');
// Wat de groep doet na het antwoord. Past bij elke vraag en wisselt per kaart.
const GESP_REACTIE = [
  'Daarna mag iedereen één vraag terugstellen.', 'Daarna: wie herkent dit?', 'Kies daarna iemand die dezelfde vraag beantwoordt.', 'Daarna: wie had dit antwoord kunnen voorspellen?',
  'Wie het meest verbaasd kijkt, mag doorvragen.', 'Daarna: wie zou iets heel anders antwoorden?', 'De buur rechts vat het antwoord samen in drie woorden.', 'Daarna: wie wil er iets aan toevoegen?',
  'Wie nog niet veel zei, mag als eerste reageren.', 'Daarna: wie wil het vervolg horen?'
];
const GESP_SLOT = [
  'Welk antwoord van vanavond ga je niet snel vergeten?', 'Wat weet je nu over de persoon links van je dat je vanochtend nog niet wist?', 'Wie heeft je vanavond verrast, en waarmee?',
  'Welke vraag wil je volgende keer zelf aan deze groep stellen?', 'Hoe zou je deze avond beschrijven in precies drie woorden?', 'Waarover wil je nog eens rustig verder praten, en met wie?',
  'Wie gaf vanavond het minst eerlijke antwoord, en op welke vraag?', 'Welk antwoord van vanavond gaat nog tegen iemand gebruikt worden?', 'Wat moeten we volgend jaar zeker samen doen?',
  'Met wie heb je meer gemeen dan je dacht?', 'Welke vraag had je liever niet gekregen?', 'Wat neem je vanavond mee naar huis, behalve een jas die hopelijk van jou is?'
];

const gespWie = r => S.players[(r.start + r.turn) % S.players.length];
// “Steeds dieper”: eerst minstens één keer rond (en minstens 6 kaarten) luchtig, dan even lang persoonlijk, dan diep.
const gespPeil = r => {
  if (r.diepte !== 'samen') return r.diepte;
  const n = S.players.length;
  return ['luchtig', 'persoonlijk', 'diep'][Math.min(2, Math.floor(r.turn / Math.min(10, n * Math.ceil(6 / n))))];
};
const gespTrek = r => { r.peil = gespPeil(r); r.q = fresh(GESP_VRAGEN[r.peil]); };

GAMES.push({
  id: 'gesprek', group: 'praten', name: 'Gesprekskaarten', min: 2, time: '15 tot 60 minuten',
  pitch: 'Trek om beurt een vraag. Van onschuldig tot ongemakkelijk eerlijk.',
  steps: [
    ['Trek een kaart', 'Wie aan de beurt is, krijgt de gsm en leest de vraag hardop voor.'],
    ['Geef je antwoord', 'Neem gerust je tijd. Geen zin in deze vraag? Neem een andere kaart. Niemand vraagt waarom.'],
    ['De groep reageert', 'Pas als het antwoord klaar is, mogen de anderen iets vragen of vertellen. Onder de vraag staat telkens een idee.'],
    ['Geef de gsm door', 'Zo gaan jullie de kring rond, zolang het leuk is. Tik op Stoppen voor een laatste vraag aan iedereen.']
  ],
  points: 'Er zijn geen punten en geen foute antwoorden. Wat hier gezegd wordt, blijft hier.',
  defaults: { diepte: 'samen' },
  options: () => choice('Welke vragen?', 'diepte', GESP_DIEP, { samen: 'Jullie beginnen luchtig. Na een tijdje worden de vragen persoonlijker.', luchtig: 'Om te lachen en op te warmen.', persoonlijk: 'Over herinneringen, gewoontes en mensen die tellen.', diep: 'Over keuzes, spijt en vriendschap. Voor later op de avond.', filter: 'Seks, geld, ontrouw en schaamte. Een andere kaart nemen mag altijd.' }[opt().diepte]),
  start() { const r = S.round = { turn: 0, start: rnd(S.players.length), diepte: opt().diepte, log: [] }; gespTrek(r); S.screen = 'kaart'; },
  views: {
    kaart() {
      const r = S.round, p = gespWie(r), next = S.players[(r.start + r.turn + 1) % S.players.length];
      const peil = GESP_DIEP.find(([k]) => k === r.peil)[1], nieuw = r.diepte === 'samen' && r.turn && r.log.at(-1)?.peil !== r.peil;
      return `<div class="stage solo gesp"><div class="in"><p><b>${esc(nameOf(p))}</b>, lees voor en antwoord</p>
<h1 class="gespvraag" style="--n:${longest(r.q)};--k:${r.q.length > 78 ? .86 : r.q.length > 50 ? 1 : 1.2}" tabindex="-1">${r.q}</h1><p>${GESP_REACTIE[(r.turn + r.start) % GESP_REACTIE.length]}</p><div class="prop">${fig(p)}</div></div>
<p class="gesppeil">Kaart ${r.turn + 1}, ${nieuw ? 'vanaf nu ' : ''}${peil.toLowerCase()}</p></div>
${dock(go('next', `Geef door aan ${esc(nameOf(next))}`), link('swap', 'Andere kaart') + LEAVE)}`;
    },
    slot() {
      const r = S.round, n = r.log.length;
      return `<div class="stage"><div class="in"><button class="link back" data-a="meer">‹ Toch nog een kaart</button><h1 tabindex="-1">${n} ${n === 1 ? 'vraag' : 'vragen'} verder</h1><p>Wat hier gezegd is, blijft hier.</p></div></div>
<div class="body"><div class="in"><section><p>Nog een laatste vraag, voor iedereen in de kring:</p><p class="gespslot">${r.slot}</p></section>
<section><h2>Hierover ging het</h2><ol class="rows">${r.log.map(l => `<li>${fig(byId(l.id))}<b>${l.q}<small>${esc(nm(l.id))}</small></b></li>`).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { gespTrek(S.round); lock(400); },
    next() { const r = S.round; r.log.push({ id: gespWie(r).id, q: r.q, peil: r.peil }); r.turn++; gespTrek(r); },
    // Stoppen toont een afsluiter; de kaart die openligt, telt mee. Wie meteen stopt, gaat gewoon terug.
    stop() {
      const r = S.round;
      if (S.screen !== 'kaart') return leave();
      if (!r.turn) return DO.stop();
      r.log.push({ id: gespWie(r).id, q: r.q, peil: r.peil });
      r.slot = fresh(GESP_SLOT); S.screen = 'slot';
    },
    meer() { const r = S.round; r.turn++; gespTrek(r); S.screen = 'kaart'; }
  }
});
