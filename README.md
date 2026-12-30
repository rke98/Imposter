# Groepsspellen

Elf partyspellen voor 3 tot 16 spelers op één gsm. Open `index.html` in een browser en kies een spel; er is geen installatie of server nodig.

| Spel | Spelers | Waar gaat het om? |
|---|---|---|
| Imposter | vanaf 3 | Iedereen ziet hetzelfde woord, behalve de verrader. |
| Undercover | vanaf 3 | Eén speler heeft een gelijkend woord, maar weet dat zelf niet. |
| De spion | vanaf 3 | Iedereen kent de locatie, behalve de spion. Vragen stellen tegen de klok. |
| De valse kunstenaar | vanaf 3 | Samen tekenen op de gsm, elk één lijn. Eén speler kent het woord niet. |
| Weerwolven | vanaf 5 | De app is de spelleider. 's Nachts gaat de gsm rond, overdag zoekt het dorp de wolven. |
| Verboden woord | vanaf 4 | Twee teams leggen woorden uit zonder de verboden woorden te zeggen. |
| Hoedjesspel | vanaf 4 | Twee teams raden drie rondes lang dezelfde woorden: omschrijven, één woord, uitbeelden. |
| Tikkende bom | vanaf 3 | Noem iets dat past en geef de gsm door voor hij ontploft. |
| Wie van ons? | vanaf 3 | Vragen waarbij iedereen tegelijk naar iemand wijst. |
| Golflengte | vanaf 3 | Raad samen met één hint de juiste plek op een schijf. |
| Eén hint | vanaf 4 | Iedereen typt een geheime hint voor de rader; dubbele hints vallen weg. |

De volledige uitleg staat in de app: op de startpagina van elk spel en tijdens het spelen achter "Uitleg".

Namen vul je één keer in en gelden voor alle spellen. Namen, instellingen en scores blijven bewaard in de browser van het toestel.

## Opbouw van de code

- `index.html` en `style.css`: de pagina en het uiterlijk. Elk spel heeft zijn kleuren in een `[data-look=...]`-regel.
- `js/woorden.js`: alle woorden, woordparen, locaties, kaartjes en vragen. Hier pas je de inhoud aan.
- `js/kern.js`: gedeelde schermen (voorpagina, uitleg en spelers, aftellen), scores en klok.
- `js/plaatjes.js`: de prent van elk spel en de gezichten van de spelers.
- `js/geheim.js`: de motor voor spellen met een geheime rol. Imposter, Undercover, De spion en De valse kunstenaar gebruiken die.
- `js/teams.js`: gedeeld door de spellen met twee teams (Verboden woord en Hoedjesspel).
- `js/<spel>.js`: één bestand per spel.
- `js/start.js`: koppelt de knoppen en laadt wat bewaard is.

## Een spel toevoegen

1. Maak `js/mijnspel.js` met `GAMES.push({...})`. `js/wievanons.js` is een kort voorbeeld.
2. Vul in: `id`, `group`, `name`, `pitch`, `min`, `time`, `steps` (de uitleg), `points`, `defaults`, `options`, `start`, `views` en `actions`.
3. Voeg het bestand toe in `index.html`, vóór `js/start.js`, geef het kleuren in `style.css` en teken een prent in `ART` (`js/plaatjes.js`).
