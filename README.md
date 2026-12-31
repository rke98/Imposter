# Wat doen we vanavond?

Vermaak voor een avond met 2 tot 16 volwassenen, op één gsm. Open `index.html` in een browser en kies op het hoofdscherm wat jullie willen doen; er is geen installatie of server nodig.

## Spelletjes

| Spel | Spelers | Waar gaat het om? |
|---|---|---|
| Imposter | vanaf 3 | Iedereen ziet hetzelfde woord, behalve de verrader. |
| Undercover | vanaf 3 | Eén speler heeft een gelijkend woord, maar weet dat zelf niet. |
| De spion | vanaf 3 | Iedereen kent de locatie, behalve de spion. Vragen stellen tegen de klok. |
| De valse kunstenaar | vanaf 3 | Samen tekenen op de gsm, elk één lijn. Eén speler kent het woord niet. |
| Weerwolven | vanaf 5 | De app is de spelleider. 's Nachts gaat de gsm rond, overdag zoekt het dorp de wolven. |
| Kop op! | vanaf 2 | Gsm op je voorhoofd: raad wat de anderen omschrijven of uitbeelden. Kantelen is juist of overslaan. |
| Verboden woord | vanaf 4 | Twee teams leggen woorden uit zonder de verboden woorden te zeggen. |
| Hoedjesspel | vanaf 4 | Twee teams raden drie rondes lang dezelfde woorden: omschrijven, één woord, uitbeelden. |
| Tikkende bom | vanaf 3 | Noem iets dat past en geef de gsm door voor hij ontploft. |
| Durf te bieden | vanaf 4 | Twee teams bieden tegen elkaar op, tot iemand het moet bewijzen. |
| Wie van ons? | vanaf 3 | Vragen waarbij iedereen tegelijk naar iemand wijst. |
| Golflengte | vanaf 3 | Raad samen met één hint de juiste plek op een schijf. |
| Eén hint | vanaf 4 | Hoogstens zes spelers typen een geheime hint voor de rader; dubbele hints vallen weg. |

## Praten

| Onderdeel | Spelers | Waar gaat het om? |
|---|---|---|
| Gesprekskaarten | vanaf 2 | Om beurt een vraag, van luchtig tot diep of zonder filter. |
| Dilemma's | vanaf 3 | Kies tegelijk een kant. De minderheid legt het uit. |
| Anonieme briefjes | vanaf 3 | Geef elkaar anoniem lof of een steek, zelf geschreven of aangetikt, en lees het voor. |

## Woord en beeld

| Onderdeel | Spelers | Waar gaat het om? |
|---|---|---|
| Van kwaad tot erger | vanaf 4 | Teken een absurde zin, fluister door wat je ziet, en zie wat ervan overblijft. |
| Het schandaal | vanaf 3 | Geef blind een paar woorden. De app maakt er een uitgelekt document van. |
| De robotfoto | vanaf 3 | Een getuige beschrijft de dader, iemand tekent, de rest wijst aan. |
| Het gedrocht | vanaf 2 | Hoofd, lijf en benen, elk door iemand anders. Ook van iemand van jullie, of van een crimineel. |
| Ontspoord verhaal | vanaf 3 | Elk één zin, zelf getypt of aangetikt, en je ziet alleen de vorige. |

## Duistere zaken

| Onderdeel | Spelers | Waar gaat het om? |
|---|---|---|
| Moordmysterie | vanaf 4 | Acht zaken, waarvan enkele inktzwart, met telkens een andere dader. De app leidt de avond. |
| De rechtbank | vanaf 4 | Iemand staat terecht voor iets belachelijks. Pleit, getuig, lieg en vel een vonnis. |
| Geheime missies | vanaf 4 | Voer de hele avond stiekem je missie uit, ook tijdens andere spellen. |
| De kraak | vanaf 3 | Iedereen kent een stukje van de oplossing. Open samen de sloten voor de tijd om is. |
| Duistere raadsels | vanaf 2 | Reconstrueer een misdaad met ja-neevragen, of kraak een breinbreker. |
| Uitdagingen | vanaf 2 | Uitdagingen voor thuis, op café of onderweg. |

De volledige uitleg staat in de app: op de startpagina van elk spel en tijdens het spelen achter "Uitleg".

Namen vul je één keer in en gelden voor alle spellen. Zit iemand op een andere plaats, sleep dan het gezicht naar de juiste plek. Namen, instellingen en scores blijven bewaard in de browser van het toestel. Dat geldt ook voor bewaarde verhalen en monsters, en voor geheime missies die nog lopen. Er gaat niets naar een server, er zijn geen cookies en er wordt niets gemeten.

Zet de pagina op het beginscherm van je gsm en ze opent als een app. Na één keer laden werkt alles ook zonder internet. De inhoud is bedoeld voor wie 18 of ouder is.

## Opbouw van de code

- `index.html` en `style.css`: de pagina en het uiterlijk. Elk spel heeft zijn kleuren in een `[data-look=...]`-regel.
- `fonts/`: de lettertypes (Figtree en Londrina Solid), zodat de app geen andere site nodig heeft. Hun licentie staat in `fonts/OFL.txt`.
- `manifest.webmanifest`, `beeld/` en `sw.js`: naam en icoon op het beginscherm, het plaatje bij een gedeelde link, en spelen zonder internet. `sw.js` opent de bewaarde versie en schakelt over zodra een nieuwe volledig binnen is.
- `versie.sh`: draai dit na elke wijziging in `js/` of `style.css`, vóór het publiceren. Het zet in `index.html` bij elk bestand een nieuwe code, zodat een gsm nooit oude en nieuwe bestanden mengt.
- `pas()` in `js/kern.js`: laat tekst krimpen tot elk woord en elk kaartje past, ook met lange namen of grotere tekst op de gsm.
- `js/woorden.js`: alle woorden, woordparen, locaties, kaartjes en vragen. Hier pas je de inhoud aan.
- `js/kern.js`: gedeelde schermen (hoofdscherm, afdelingen, uitleg en spelers, aftellen), scores en klok.
- Alleen de Tikkende bom maakt geluid, en alleen als dat bij dat spel aan staat (`js/bom.js`). Alle andere spellen blijven van het geluid van de gsm af, zodat muziek uit een andere app blijft spelen. `sein('goed')` in `js/kern.js` toont een kleur over het hele scherm en laat een Android-toestel trillen; de namen staan in `SEIN`.
- `js/plaatjes.js`: de prent van elk spel en de gezichten van de spelers.
- `js/geheim.js`: de motor voor spellen met een geheime rol. Imposter, Undercover, De spion en De valse kunstenaar gebruiken die.
- `js/teken.js`: het tekenblad van Van kwaad tot erger, De robotfoto en Het gedrocht.
- `js/koppen.js`: de stapels met kaartjes van Kop op!. `js/kop.js`: het spel, met de kantelsensor.
- `js/teams.js`: gedeeld door de spellen met twee teams (Verboden woord, Hoedjesspel en Durf te bieden).
- `js/<spel>.js`: één bestand per onderdeel. De nieuwere bevatten ook hun eigen teksten en prent.
- `js/moordzaken.js` en `js/moordzaken2.js`: de verhalen van het Moordmysterie.
- `js/rechtzaken.js`: de zaken, karaktertrekken en straffen van De rechtbank.
- `js/schuif.js`: spelers op de startpagina verslepen naar de plaats waar ze zitten.
- `js/start.js`: koppelt de knoppen en laadt wat bewaard is.

## Een spel toevoegen

1. Maak `js/mijnspel.js` met `GAMES.push({...})`. `js/wievanons.js` is een kort voorbeeld.
2. Vul in: `id`, `group` (bepaalt de afdeling, zie `PARTS` in `js/kern.js`), `name`, `pitch`, `min`, `time`, `steps` (de uitleg), `points`, `defaults`, `options`, `start`, `views` en `actions`.
3. Voeg het bestand toe in `index.html`, vóór `js/start.js`, geef het kleuren in `style.css` en teken een prent in `ART` (`js/plaatjes.js`).
