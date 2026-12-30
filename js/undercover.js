GAMES.push(secretGame({
  id: 'undercover', group: 'rol', name: 'Undercover', min: 3, time: '10 minuten',
  pitch: 'Eén speler heeft een woord dat er bijna op lijkt, maar weet dat zelf niet.',
  art: () => sprite('#5b2a9d', HAT[1], 2.5, '', '<path d="M30 44h40" stroke="#ffd23f" stroke-width="2.5"/><circle cx="42" cy="46" r="8.5" fill="none" stroke="#ffd23f" stroke-width="2.5"/><circle cx="58" cy="46" r="8.5" fill="none" stroke="#ffd23f" stroke-width="2.5"/><path d="M37 60q13-8 26 0-6 7-13 2-7 5-13-2z" fill="#fff"/>'),
  role: { one: 'undercover', many: 'undercovers' },
  steps: [
    ['Bekijk je woord', 'Geef de gsm door. Bijna iedereen krijgt hetzelfde woord. De undercover krijgt een gelijkend woord, zoals thee in plaats van koffie. Op de kaart staat niet wie dat is, dus het kan jij zijn.'],
    ['Geef hints', 'Zeg om beurt één woord dat bij jouw woord past. Luister goed: klinken de hints van de anderen net niet juist, dan ben jij misschien de undercover en moet je bluffen. Doe twee rondjes.'],
    POINT_STEP,
    ['Laatste kans', 'Is de undercover ontmaskerd? Dan mag die nog raden welk woord de groep had.']
  ],
  points: POINTS('undercover'),
  defaults: { traitors: 1 },
  options() { return this.traitorsOption(); },
  deal() {
    const [word, alt] = shuffle(fresh(PAIRS, p => p[0]));
    return { word, alt };
  },
  card: (r, evil) => ['Jouw woord', cap(evil ? r.alt : r.word), 'Zeg dit woord nooit hardop.'],
  talkText: 'Zeg één woord dat bij jouw woord past, zonder het te verraden. Passen de hints van de anderen niet goed bij jouw woord? Dan ben jij misschien de undercover: praat met hen mee. Doe twee rondjes en overleg dan. Klaar? Dan wijst iedereen op hetzelfde moment.',
  guessText: 'welk woord de groep had', showWord: 'Toon het woord', wordWas: 'Het woord van de groep was'
}));
