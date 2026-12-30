const CATS = Object.keys(WORDS);
GAMES.push(secretGame({
  id: 'imposter', group: 'rol', name: 'Imposter', min: 3, time: '10 minuten',
  pitch: 'Iedereen ziet hetzelfde woord, behalve de verrader. Wie doet alsof?',
  art: () => sprite('#b5153a', HAT[3], 0, 'evil'),
  role: { one: 'verrader', many: 'verraders' },
  steps: [
    ['Bekijk je kaart', 'Geef de gsm door. Iedereen bekijkt in het geheim zijn kaart. De groep ziet hetzelfde woord, de verrader ziet dat hij of zij de verrader is.'],
    ['Geef hints', 'Zeg om beurt één woord dat bij het geheime woord past. Te vaag maakt je verdacht, te duidelijk helpt de verrader. Doe twee rondjes en overleg dan.'],
    POINT_STEP,
    ['Laatste kans', 'Is de verrader ontmaskerd? Dan mag die nog één keer het woord raden.']
  ],
  points: POINTS('verrader'),
  defaults: { traitors: 1, hint: false, cats: CATS },
  options() {
    const o = opt();
    return `${this.traitorsOption()}${choice('Wat ziet de verrader?', 'hint', [[false, 'Helemaal niets'], [true, 'Alleen de categorie']])}
<section><h2>Categorieën</h2><div class="opts">${CATS.map(c => press('cat', c, o.cats.includes(c), c)).join('')}</div></section>`;
  },
  deal() {
    const [cat, word] = fresh(opt().cats.flatMap(c => WORDS[c].map(w => [c, w])), x => x[1]);
    return { word, cat, hint: opt().hint };
  },
  card: (r, evil) => evil
    ? ['Je krijgt geen woord', 'Jij bent de verrader', r.hint ? 'Categorie: ' + r.cat : 'Doe alsof je het woord kent.']
    : ['Het geheime woord', cap(r.word), r.hint ? 'Categorie: ' + r.cat : 'Laat niet te veel los.'],
  talkText: 'Zeg één woord dat bij het geheime woord past. Te vaag maakt je verdacht, te duidelijk helpt de verrader. Doe twee rondjes en bespreek dan wie jullie verdenken. Klaar? Dan wijst iedereen op hetzelfde moment.',
  guessText: 'welk woord de anderen zagen', showWord: 'Toon het woord', wordWas: 'Het geheime woord was',
  actions: {
    cat(v) { const o = opt(); if (!o.cats.includes(v)) o.cats = [...o.cats, v]; else if (o.cats.length > 1) o.cats = o.cats.filter(c => c !== v); }
  }
}));
