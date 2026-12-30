GAMES.push(secretGame({
  id: 'spion', group: 'rol', name: 'De spion', min: 3, time: '5 tot 10 minuten', single: true, earlyOnly: true,
  pitch: 'Iedereen weet waar jullie zijn, behalve de spion. Stel slimme vragen.',
  art: () => sprite('#0b5f6b', HAT[4], -2.5, '', '<path d="M74 84l14 22" stroke="#40220f" stroke-width="7" stroke-linecap="round"/><circle cx="68" cy="72" r="15" fill="#c5ecee" fill-opacity=".85" stroke="#240811" stroke-width="5"/><path d="M60 70q3-7 9-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
  role: { one: 'spion', many: 'spionnen' },
  steps: [
    ['Bekijk je kaart', 'Geef de gsm door. Iedereen ziet dezelfde locatie, behalve de spion.'],
    ['Stel vragen', 'Start de klok. De eerste speler stelt iemand een vraag over de plek, zoals “Kom je hier vaak?”. Wie antwoordt, stelt de volgende vraag aan iemand anders. Je mag niet meteen terugvragen.'],
    ['De spion mag gokken', 'Zolang de klok loopt, mag de spion zich bekendmaken en één keer de locatie raden. Alle mogelijke locaties staan op het scherm. Daarna is de ronde voorbij.'],
    ['Wijs tegelijk', 'Is de tijd om of zijn jullie er eerder uit? Leg de gsm in het midden. Bij “Wijs!” wijst iedereen op hetzelfde moment. Tik aan wie de meeste vingers kreeg.']
  ],
  points: `De spion krijgt ${PTS_ESCAPE} punten bij een juiste gok, bij gelijke stand of als jullie de verkeerde aanwijzen. Anders krijgt iedereen in de groep ${PTS_CAUGHT} punt.`,
  defaults: { minutes: 6 },
  options: () => choice('Hoelang duurt een ronde?', 'minutes', [[4, '4 minuten'], [6, '6 minuten'], [8, '8 minuten']], 'Met meer dan 6 spelers kies je best 8 minuten.'),
  deal: () => ({ word: fresh(PLACES), timer: { left: opt().minutes * 60, end: null } }),
  card: (r, evil) => evil ? ['Je weet niet waar je bent', 'Jij bent de spion', 'Ontdek de locatie zonder op te vallen.'] : ['Jullie zijn hier', r.word, 'Laat de spion dit niet merken.'],
  guessText: 'op welke locatie jullie zijn', showWord: 'Toon de locatie', wordWas: 'De locatie was',
  views: {
    talk() {
      const r = S.round, t = r.timer, first = nameOf(order(r)[0]);
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${esc(first)} stelt de eerste vraag</h1>${clock()}
<p style="margin-inline:auto">Wie antwoordt, stelt de volgende vraag aan iemand anders. Je mag niet meteen terugvragen.</p></div></div>
<div class="body"><div class="in">${t.begun ? `<section><div class="opts">${t.end ? press('pause', '', false, 'Pauze') : press('run', '', false, 'Klok verder laten lopen')}${press('early', '', false, 'De spion wil gokken')}</div></section>` : ''}
<section><h2>Alle mogelijke locaties</h2><ul class="places">${PLACES.map(p => `<li>${p}</li>`).join('')}</ul></section></div></div>
${dock(t.begun ? go('topoint', 'Klaar om te wijzen') : go('run', 'Start de klok'), LEAVE)}`;
    }
  },
  timeUp() { S.round.timeUp = true; S.screen = 'point'; },
  actions: {
    early() { ask('Wil de spion gokken?', 'De spion maakt zich nu bekend en mag één keer de locatie raden. Daarna is de ronde voorbij.', 'Ja, de spion gokt', () => { stopClock(); S.round.early = true; S.screen = 'guess'; render(); }); }
  }
}));
