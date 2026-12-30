const TEAM = ['Team Zon', 'Team Maan'], RES = { good: ['Juist', 1], bad: ['Verboden', -1], skip: ['Overgeslagen', 0] };
const vTeam = r => r.step % 2;
const vWho = r => { const t = r.teams[vTeam(r)]; return byId(t[Math.floor(r.step / 2) % t.length]); };
const vSum = r => r.done.reduce((n, c) => n + RES[c.res][1], 0);
const vScores = r => `<div class="teams">${TEAM.map((t, i) => `<div><b>${t}</b><div class="score">${r.pts[i]}</div>${esc(list(r.teams[i].map(nm)))}</div>`).join('')}</div>`;
const vSplit = ids => [ids.filter((_, i) => i % 2 === 0), ids.filter((_, i) => i % 2)];
const vNext = () => { S.round.card = fresh(TABOO, c => c.word); };

GAMES.push({
  id: 'verboden', name: 'Verboden woord', min: 4, time: '15 minuten',
  pitch: 'Twee teams. Leg het woord uit, maar vier woorden mag je niet zeggen.',
  art: () => sprite('#1746b8', HAT[2], 0, '', '<path d="M38 58h24" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M44 52l12 12M56 52 44 64" stroke="#ff5470" stroke-width="4" stroke-linecap="round"/>'),
  steps: [
    ['Maak twee teams', 'De app verdeelt jullie over Team Zon en Team Maan. Ga zo zitten dat je de gsm van je tegenstander kunt meelezen.'],
    ['Leg uit tegen de klok', 'Eén speler neemt de gsm en legt het woord uit aan het eigen team. Het woord zelf en de vier woorden eronder mag je niet zeggen, ook geen stukje ervan.'],
    ['Het andere team controleert', 'Iemand van het andere team leest mee. Zegt de uitlegger een verboden woord, tik dan op “Verboden”.'],
    ['Wissel af', 'Als de tijd om is, controleren jullie samen de score. Daarna is het andere team aan de beurt, telkens met een nieuwe uitlegger.']
  ],
  points: 'Een geraden woord is 1 punt voor het team, een verboden woord kost 1 punt. Overslaan is gratis. Het team met de meeste punten wint.',
  defaults: { seconds: 60, rounds: 3 },
  options: () => choice('Hoelang duurt een beurt?', 'seconds', [[45, '45 seconden'], [60, '60 seconden'], [90, '90 seconden']])
    + choice('Hoeveel beurten per team?', 'rounds', [[2], [3], [4], [6]]),
  start() {
    // Bij "Nog een keer" blijven de teams zoals ze waren.
    const ids = S.players.map(p => p.id), was = S.round?.teams, same = was && was.flat().length === ids.length && was.flat().every(id => ids.includes(id));
    S.round = { step: 0, teams: same ? was : vSplit(ids), pts: [0, 0], done: [] };
    S.screen = 'teams';
  },
  timeUp() { S.screen = 'check'; },
  views: {
    teams: () => `<div class="stage"><div class="in"><h1 tabindex="-1">Dit zijn de teams</h1><p>${TEAM[0]} begint.</p></div></div>
<div class="body"><div class="in">${S.round.teams.map((t, i) => `<section><h2>${TEAM[i]}</h2><ul class="cast">${t.map(id => `<li>${fig(byId(id))}<span>${esc(nm(id))}</span></li>`).join('')}</ul></section>`).join('')}</div></div>
${dock(go('ready', 'Beginnen'), link('mix', 'Teams mengen') + LEAVE)}`,
    turn() {
      const r = S.round, t = vTeam(r), mates = r.teams[t].filter(id => id !== vWho(r).id);
      return passTo(vWho(r), `${TEAM[t]} is aan de beurt. Geef de gsm aan`, 'play', 'Start de klok',
        `<p>${esc(list(mates.map(nm)))} ${mates.length > 1 ? 'raden' : 'raadt'}. Iemand van ${TEAM[1 - t]} leest mee.</p>`);
    },
    play() {
      const r = S.round, c = r.card;
      if (!r.timer.end) return `<div class="stage solo mid"><div class="in"><h1 tabindex="-1">Pauze</h1>${clock()}<p>De kaart is verborgen.</p></div></div>${dock(go('run', 'Verder spelen'), LEAVE)}`;
      return `<div class="stage" style="flex:1"><div class="in playing" style="text-align:center">${clock()}<div class="taboo"><h1 class="fit" style="--n:${longest(c.word)}" tabindex="-1">${cap(c.word)}</h1><ul aria-label="Verboden woorden">${c.no.map(w => `<li>${w}</li>`).join('')}</ul></div></div></div>
<div class="dock"><div class="in three"><button class="go" data-a="res" data-v="good">Juist</button><button class="go no" data-a="res" data-v="bad">Verboden</button><button class="go skip" data-a="res" data-v="skip">Overslaan</button></div>
<div class="in"><p>${link('pause', 'Pauze')}</p></div></div>`;
    },
    check() {
      const r = S.round, n = vSum(r), last = r.step + 1 === r.total;
      return `<div class="stage"><div class="in"><h1 tabindex="-1">De tijd is om!</h1><p>${TEAM[vTeam(r)]} krijgt ${n} ${Math.abs(n) === 1 ? 'punt' : 'punten'} voor deze beurt.</p></div></div>
<div class="body"><div class="in"><section><h2>Klopt dit?</h2><p style="margin-bottom:12px">Tik op een woord om het te verbeteren.</p>${r.done.map((c, i) => `<button class="fix" data-a="fix" data-v="${i}"><span>${cap(c.word)}</span><span class="${c.res === 'good' ? 'tag' : ''}">${RES[c.res][0]}</span></button>`).join('') || '<p>Er is geen enkel woord gespeeld.</p>'}</section></div></div>
${dock(go('next', last ? 'Naar de einduitslag' : 'Volgende beurt'), LEAVE)}`;
    },
    final() {
      const r = S.round, [a, b] = r.pts, win = a === b ? null : a > b ? 0 : 1;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${win === null ? 'Gelijkspel!' : TEAM[win] + ' wint!'}</h1><div class="duo small">${(win === null ? r.teams.flat() : r.teams[win]).slice(0, 8).map(id => fig(byId(id))).join('')}</div></div></div>
<div class="body"><div class="in">${vScores(r)}</div></div>${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    mix() { S.round.teams = vSplit(shuffle(S.players.map(p => p.id))); },
    ready() { S.round.total = opt().rounds * 2; S.screen = 'turn'; },
    play() { const r = S.round; r.done = []; r.timer = { left: opt().seconds, end: null }; vNext(); runClock(); S.screen = 'play'; },
    res(v) { const r = S.round; r.done.push({ word: r.card.word, res: v }); beep({ good: 880, bad: 220, skip: 440 }[v], 100); vNext(); lock(350); },
    fix(v) { const c = S.round.done[v], k = Object.keys(RES); c.res = k[(k.indexOf(c.res) + 1) % 3]; },
    next() { const r = S.round; r.pts[vTeam(r)] += vSum(r); r.timer = null; r.done = []; if (++r.step < r.total) S.screen = 'turn'; else S.screen = 'final'; }
  }
});
