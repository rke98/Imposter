const guesser = r => S.players[(r.start + r.step) % S.players.length];
// Hoogstens zes schrijvers per woord, om beurt: met een grote groep wordt het wachten anders te lang.
const HINTERS = 6;
const writers = r => { const n = S.players.length, m = n - 1, k = Math.min(HINTERS, m); return Array.from({ length: k }, (_, i) => S.players[(r.start + r.step + 1 + (r.step * k + i) % m) % n]); };
// "Katten", "kat" en "KAT" gelden als dezelfde hint.
const plain = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const stem = s => { const w = plain(s); return w.length > 4 && w.endsWith('en') ? w.slice(0, -2).replace(/([^aeiou])\1$/, '$1') : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w; };
const newWord = r => { r.word = fresh(HAT_WORDS.filter(w => !/[\s-]/.test(w))); r.turn = 0; r.hints = []; r.draft = []; r.ok = null; };
const RESULT = { ja: 'Geraden', nee: 'Fout', pas: 'Gepast' };

GAMES.push({
  id: 'eenwoord', group: 'samen', name: 'Eén hint', min: 4, time: '15 minuten',
  pitch: 'Geef de rader elk een geheime hint. Dubbele hints vallen weg.',
  steps: [
    ['Eén speler raadt', 'De rader kijkt even weg. De gsm gaat langs de anderen, die het geheime woord te zien krijgen. Met meer dan zeven spelers geven er telkens zes een hint.'],
    ['Typ één hint', 'Elk typt in het geheim één woord dat helpt om het te raden. Overleg niet.'],
    ['Dubbele hints vallen weg', 'Hebben twee spelers dezelfde hint, dan verdwijnen die allebei. Kies dus niet het meest voor de hand liggende. Bekijk samen de lijst en schrap ook hints die bijna hetzelfde zijn.'],
    ['Raad het woord', 'De rader ziet de hints die overblijven en mag één keer raden, of passen. Daarna is iemand anders de rader.']
  ],
  points: 'Jullie spelen samen: elk geraden woord is 1 punt voor de hele groep.',
  defaults: { n: 6 },
  options: () => choice('Hoeveel woorden?', 'n', [[4], [6], [8], [12]]),
  hide: { write: 'turn' },
  start() { S.round = { step: 0, total: opt().n, start: rnd(S.players.length), pts: 0, log: [] }; newWord(S.round); S.screen = 'away'; },
  views: {
    away: () => { const r = S.round, g = guesser(r); return `<div class="stage solo"><div class="in"><p>Woord ${r.step + 1} van ${r.total}</p><h1 class="fit" style="--n:${longest(nameOf(g))}" tabindex="-1">${esc(nameOf(g))} <small>raadt</small></h1><p>${esc(nameOf(g))}, kijk even weg. ${S.players.length - 1 > HINTERS ? `${esc(list(writers(r).map(nameOf)))} geven elk één hint.` : 'De anderen geven elk één hint.'}</p>${fig(g)}</div></div>${dock(go('begin', 'We zijn klaar'), LEAVE)}`; },
    turn: () => passTo(writers(S.round)[S.round.turn], 'Geef de gsm aan', 'write', 'Toon het woord'),
    write: () => `<div class="stage" style="flex:1"><div class="in" style="text-align:center"><p style="margin-inline:auto">Geef een hint voor</p><h1 class="fit" style="--n:${longest(S.round.word)}" tabindex="-1">${esc(cap(S.round.word))}</h1>
<div class="write"><input id="w-0" data-w="0" value="${esc(S.round.draft[0] || '')}" aria-label="Jouw hint" placeholder="Jouw hint" maxlength="20" autocomplete="off" autocapitalize="off" enterkeyhint="done"></div><p class="note" style="margin-inline:auto">Eén woord. Niet het woord zelf, geen vertaling en geen verzonnen woord.</p></div></div>
${dock(go('submit', 'Klaar, verberg mijn hint'), S.round.turn ? '' : link('swap', 'Ander woord'))}`,
    compare: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Vergelijk de hints</h1><p>${esc(nameOf(guesser(S.round)))} kijkt nog niet. Dubbele hints zijn al geschrapt. Lijken er twee te hard op elkaar? Tik ze dan ook weg.</p>
<ul class="hints">${S.round.hints.map((h, i) => `<li><button data-a="strike" data-v="${i}" aria-pressed="${h.out}">${esc(h.text)}<small>${esc(nm(h.id))}</small></button></li>`).join('')}</ul></div></div>${dock(go('toguesser', 'Hints zijn klaar'), LEAVE)}`,
    handback: () => passTo(guesser(S.round), 'Geef de gsm aan', 'guess', 'Toon de hints'),
    guess() {
      const r = S.round, on = r.hints.filter(h => !h.out);
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">${esc(nameOf(guesser(r)))}, wat is het woord?</h1><p>${on.length ? 'Je mag één keer raden. Zeg je antwoord hardop, of pas.' : 'Alle hints zijn weggevallen. Doe een wilde gok!'}</p>
<ul class="hints">${on.map(h => `<li><span>${esc(h.text)}</span></li>`).join('')}</ul></div></div>${dock(go('word', 'Toon het woord'), LEAVE)}`;
    },
    judge() {
      const r = S.round;
      return `<div class="stage"><div class="in" style="text-align:center"><p style="margin-inline:auto">Het woord was</p><h1 class="fit" style="--n:${longest(r.word)}" tabindex="-1">${esc(cap(r.word))}</h1></div></div>
<div class="body"><div class="in"><section><h2>Heeft ${esc(nameOf(guesser(r)))} het geraden?</h2><div class="opts">${Object.entries(RESULT).map(([v, l]) => press('judge', v, r.ok === v, l)).join('')}</div></section>
<section><h2>Alle hints</h2><ul class="hints">${r.hints.map(h => `<li><span>${esc(h.text)}<small>${esc(nm(h.id))}${h.out ? ', geschrapt' : ''}</small></span></li>`).join('')}</ul></section></div></div>
${dock(go('next', !r.ok ? 'Kies eerst een antwoord' : r.step + 1 === r.total ? 'Naar de einduitslag' : 'Volgend woord', !r.ok))}`;
    },
    final() {
      const r = S.round, share = r.pts / r.total;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${r.pts} van de ${r.total} geraden</h1><p style="margin-inline:auto">${share === 1 ? 'Perfect gespeeld!' : share >= .7 ? 'Sterk team.' : share >= .4 ? 'Niet slecht, dat kan nog beter.' : 'Volgende keer iets minder origineel?'}</p>${crowd()}</div></div>
<div class="body"><div class="in"><section><h2>Alle woorden</h2><ol class="rows">${r.log.map(l => `<li>${fig(byId(l.id))}<b>${esc(cap(l.word))}<small>${esc(nm(l.id))}</small></b><span class="${l.ok === 'ja' ? 'tag' : ''}">${RESULT[l.ok]}</span></li>`).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    begin() { S.screen = 'turn'; },
    write() { S.screen = 'write'; },
    swap() { newWord(S.round); },
    submit() {
      const r = S.round, text = (r.draft[0] || '').trim(), a = plain(text), b = plain(r.word);
      if (!a) return tell('Nog geen hint', 'Typ één woord dat helpt om het te raden.');
      if (/\s/.test(text)) return tell('Eén woord graag', 'Je hint mag maar uit één woord bestaan.');
      if ((b.length > 4 ? a.includes(b) : a.startsWith(b) || a.endsWith(b)) || stem(text) === stem(r.word)) return tell('Dat verklapt het woord', 'Kies een hint waar het woord zelf niet in zit.');
      r.hints.push({ id: writers(r)[r.turn].id, text, out: false });
      r.draft = [];
      if (++r.turn < writers(r).length) { S.screen = 'turn'; return; }
      r.hints.forEach(h => { h.out = r.hints.some(o => o !== h && stem(o.text) === stem(h.text)); });
      S.screen = 'compare';
    },
    strike(v) { const h = S.round.hints[v]; h.out = !h.out; },
    toguesser() { S.screen = 'handback'; },
    guess() { S.screen = 'guess'; },
    word() { S.screen = 'judge'; },
    judge(v) { S.round.ok = v; },
    next() { const r = S.round; r.log.push({ id: guesser(r).id, word: r.word, ok: r.ok }); r.pts += r.ok === 'ja'; if (++r.step < r.total) { newWord(r); S.screen = 'away'; } else S.screen = 'final'; }
  }
});
