const PHASE = [
  ['Omschrijf', 'Zeg wat je wilt, behalve het woord zelf of een stukje ervan.'],
  ['Eén woord', 'Je mag per kaartje maar één woord zeggen. Kies het goed.'],
  ['Beeld uit', 'Zwijg en beeld het woord uit. Ook geluiden mogen niet.']
];
const HAT_WORDS = Object.values(WORDS).flat();

GAMES.push({
  id: 'hoedje', group: 'klok', name: 'Hoedje', min: 4, time: '20 tot 30 minuten',
  pitch: 'Drie rondes met dezelfde woorden: omschrijven, één woord zeggen en uitbeelden.',
  art: () => sprite('#a3195b', '<path d="M30-16h40l-4 36H34z" fill="#240811"/><path d="M33 6h34l-1 8H34z" fill="#8ff0cf"/><path d="M18 18h64v7H18z" fill="#240811"/><path d="M38-30l10-3 3 17H40zM54-27l11 3-4 11h-8z" fill="#fff" stroke="#240811" stroke-width="1.5"/>', 2),
  steps: [
    ['Vul de hoed', 'De app kiest de woorden, of iedereen verzint er zelf een paar. Zelf verzinnen is het grappigst: denk aan bekende mensen, dingen en eigen grapjes.'],
    ['Ronde 1: omschrijf', 'De teams spelen om beurt. De uitlegger laat het eigen team zoveel mogelijk woorden raden voor de tijd om is. Alles zeggen mag, behalve het woord zelf. Is de hoed leeg, dan stopt de ronde.'],
    ['Ronde 2: één woord', 'Dezelfde woorden gaan terug in de hoed. Nu mag je per kaartje maar één woord zeggen. Onthoud dus goed wat er in ronde 1 langskwam.'],
    ['Ronde 3: beeld uit', 'Opnieuw dezelfde woorden, maar nu zeg je niets. Alleen gebaren mogen.']
  ],
  points: 'Elk geraden woord is 1 punt voor het team, in alle drie de rondes. Overslaan mag: het woord gaat terug in de hoed. Het team met de meeste punten wint.',
  defaults: { src: 'app', count: 20, per: 3, seconds: 45 },
  options: () => choice('Wie kiest de woorden?', 'src', [['app', 'De app'], ['eigen', 'Wij zelf']])
    + (opt().src === 'app' ? choice('Hoeveel woorden?', 'count', [[15], [20], [30], [40]], 'Voor een eerste keer is 20 genoeg.')
      : choice('Hoeveel woorden per speler?', 'per', [[2], [3], [4], [5]], `Dat zijn samen ${opt().per * S.players.length} woorden.`))
    + choice('Hoelang duurt een beurt?', 'seconds', [[30, '30 seconden'], [45, '45 seconden'], [60, '60 seconden']]),
  hide: { write: 'handover' },
  start() {
    const own = opt().src === 'eigen';
    S.round = { phase: 0, step: 0, turn: 0, teams: vTeams(), pts: [0, 0], draft: [], done: [], hat: [],
      words: own ? [] : Array.from({ length: opt().count }, () => fresh(HAT_WORDS)) };
    S.screen = own ? 'handover' : 'teams';
  },
  timeUp() { S.screen = 'check'; },
  views: {
    handover: () => passTo(S.players[S.round.turn], 'Vul de hoed. Geef de gsm aan', 'write', 'Mijn woorden invullen'),
    write: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Jouw ${opt().per} woorden</h1><p>Kies iets dat iedereen kent en dat je kunt uitbeelden. Laat niemand meekijken.</p>
<div class="write">${Array.from({ length: opt().per }, (_, i) => `<input id="w-${i}" data-w="${i}" value="${esc(S.round.draft[i] || '')}" aria-label="Woord ${i + 1}" placeholder="Woord ${i + 1}" maxlength="24" autocomplete="off" enterkeyhint="next">`).join('')}</div></div></div>${dock(go('drop', 'In de hoed'))}`,
    teams: teamsView,
    phase() {
      const r = S.round, [t, d] = PHASE[r.phase];
      return `<div class="stage solo mid"><div class="in"><p>Ronde ${r.phase + 1} van 3</p><h1 class="question" tabindex="-1">${t}</h1><p>${d}</p></div></div>
<div class="body" style="flex:none"><div class="in">${r.phase ? vScores(r) : `<p>Er zitten ${r.hat.length} woorden in de hoed. ${TEAM[0]} begint.</p>`}</div></div>${dock(go('toturn', 'Begin de ronde'), LEAVE)}`;
    },
    turn() {
      const r = S.round, m = vMates(r);
      return passTo(vWho(r), `${TEAM[vTeam(r)]} is aan de beurt. Geef de gsm aan`, 'play', 'Start de klok',
        `<p><b>${PHASE[r.phase][0]}.</b> ${esc(list(m.map(nm)))} ${m.length > 1 ? 'raden' : 'raadt'}. Nog ${r.hat.length} in de hoed.</p>`);
    },
    play() {
      const r = S.round;
      if (!r.timer.end) return pauseView();
      return `<div class="stage" style="flex:1"><div class="in playing" style="text-align:center">${clock()}<div class="taboo"><p>${PHASE[r.phase][0]}</p><h1 class="fit" style="--n:${longest(r.hat[0])};margin:14px 0" tabindex="-1">${esc(cap(r.hat[0]))}</h1><p>${r.done.length} geraden</p></div></div></div>
<div class="dock"><div class="in pair"><button class="go" data-a="res" data-v="good">Geraden</button><button class="go skip" data-a="res" data-v="skip" ${r.hat.length > 1 ? '' : 'disabled'}>Overslaan</button></div><div class="in"><p>${link('pause', 'Pauze')}</p></div></div>`;
    },
    check() {
      const r = S.round, n = r.done.filter(c => c.ok).length;
      return `<div class="stage"><div class="in"><h1 tabindex="-1">${r.hat.length ? 'De tijd is om!' : 'De hoed is leeg!'}</h1><p>${TEAM[vTeam(r)]} krijgt ${n} ${n === 1 ? 'punt' : 'punten'} voor deze beurt.</p></div></div>
<div class="body"><div class="in"><section><h2>Klopt dit?</h2><p style="margin-bottom:12px">Telt een woord toch niet? Tik erop, dan gaat het terug in de hoed.</p>${r.done.map((c, i) => `<button class="fix" data-a="fix" data-v="${i}"><span>${esc(cap(c.word))}</span><span class="${c.ok ? 'tag' : ''}">${c.ok ? 'Geraden' : 'Terug in de hoed'}</span></button>`).join('') || '<p>Er is geen enkel woord geraden.</p>'}</section></div></div>
${dock(go('next', 'Verder'), LEAVE)}`;
    },
    final: teamsFinal
  },
  actions: {
    write() { S.screen = 'write'; },
    drop() {
      const r = S.round, mine = Array.from({ length: opt().per }, (_, i) => (r.draft[i] || '').trim());
      if (mine.some(w => !w)) return tell('Nog niet alles ingevuld', `Vul ${opt().per} woorden in.`);
      if (new Set(mine.map(w => w.toLowerCase())).size < mine.length) return tell('Twee keer hetzelfde woord', 'Kies telkens een ander woord.');
      // Bedenken twee spelers hetzelfde, dan komt het één keer in de hoed.
      r.words.push(...mine.filter(w => !r.words.some(o => o.toLowerCase() === w.toLowerCase())));
      r.draft = [];
      S.screen = ++r.turn < S.players.length ? 'handover' : 'teams';
    },
    mix: mixTeams,
    ready() { S.round.hat = shuffle(S.round.words); S.screen = 'phase'; },
    toturn() { S.screen = 'turn'; },
    play() { const r = S.round; r.done = []; r.timer = { left: opt().seconds, end: null }; runClock(); S.screen = 'play'; },
    res(v) {
      const r = S.round, w = r.hat.shift();
      lock(350);
      if (v === 'skip') { r.hat.push(w); return beep(440, 100); }
      r.done.push({ word: w, ok: true });
      beep(880, 100);
      if (!r.hat.length) { stopClock(); S.screen = 'check'; }
    },
    fix(v) { const c = S.round.done[v]; c.ok = !c.ok; },
    next() {
      const r = S.round;
      r.pts[vTeam(r)] += r.done.filter(c => c.ok).length;
      r.hat = shuffle([...r.hat, ...r.done.filter(c => !c.ok).map(c => c.word)]);
      r.done = []; r.timer = null; r.step++;
      if (r.hat.length) S.screen = 'turn';
      else if (++r.phase < 3) { r.hat = shuffle(r.words); S.screen = 'phase'; } else S.screen = 'final';
    }
  }
});
