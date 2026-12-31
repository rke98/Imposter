GAMES.push({
  id: 'bom', group: 'klok', name: 'Tikkende bom', min: 3, time: '10 minuten',
  pitch: 'Noem iets dat past en geef de gsm door voor hij ontploft.',
  steps: [
    ['Lees de opdracht', 'Bijvoorbeeld “Iets in een koelkast”. Zet het geluid van de gsm luid genoeg. Wie hem vasthoudt, steekt de lont aan en begint.'],
    ['Noem en geef door', 'Zeg hardop iets dat past en geef de gsm dan pas aan je linkerbuur. Wat al gezegd is, telt niet meer. Twijfelt de groep aan een antwoord? Dan moet je iets anders zeggen.'],
    ['Boem!', 'Niemand weet wanneer de bom ontploft. Wie de gsm dan vasthoudt, krijgt de bom.'],
    ['Volgende ronde', 'Tik aan wie de bom kreeg. Die speler begint de volgende ronde.']
  ],
  points: 'Elke ontploffing is een strafpunt. Wie op het einde de minste bommen heeft, wint.',
  defaults: { n: 8, fuse: 'normaal' },
  options: () => choice('Hoeveel rondes?', 'n', [[5], [8], [12]])
    + choice('Hoelang brandt de lont?', 'fuse', [['kort', 'Kort: 10 tot 30 seconden'], ['normaal', 'Normaal: 20 tot 60 seconden']])
    + `<section><h2>Hoor je de bom?</h2><p>Zonder geluid is er geen spanning.</p>${link('geluid', 'Test het geluid')}</section>`,
  start() { S.round = { step: 0, total: opt().n, q: fresh(BOMB), accused: [], hits: [], first: S.players[rnd(S.players.length)].id }; S.screen = 'question'; },
  timeUp() { S.screen = 'boom'; try { navigator.vibrate?.([400, 80, 600]); } catch {} },
  prop: () => poster('boem'),
  views: {
    question() {
      const r = S.round;
      return `<div class="stage solo"><div class="in"><p>Ronde ${r.step + 1} van ${r.total}. Geef de gsm aan <b>${esc(nm(r.first))}</b>.</p><h1 class="question" style="--n:${longest(r.q)}" tabindex="-1">${esc(r.q)}</h1>${fig(byId(r.first))}</div></div>
${dock(go('light', 'Steek de lont aan'), link('swap', 'Andere opdracht') + LEAVE)}`;
    },
    // Pauze staat bovenaan: onderaan zou je erop tikken bij het doorgeven.
    play: () => S.round.timer.end ? `<div class="stage solo mid"><p class="corner">${link('pause', 'Pauze')}</p><div class="in"><h1 class="question" style="--n:${longest(S.round.q)}" tabindex="-1">${esc(S.round.q)}</h1>${poster('bom', 'fig bomb')}<p class="role">Zeg iets en geef door!</p></div></div>` : pauseView(),
    boom() {
      const r = S.round, n = r.accused.length;
      return `<div class="stage" style="flex:1"><div class="in"><h1 class="question" tabindex="-1">Boem!</h1><p>Wie had de gsm vast?</p>${pickList(S.players, r.accused)}</div></div>
${dock(go('next', !n ? 'Duid eerst iemand aan' : r.step + 1 === r.total ? 'Naar de einduitslag' : 'Volgende ronde', !n))}`;
    },
    final() {
      const r = S.round, of = p => r.hits.filter(h => h === p.id).length, all = [...S.players].sort((a, b) => of(a) - of(b)), top = all.filter(p => of(p) === of(all[0]));
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${esc(list(top.map(nameOf)))} ${top.length > 1 ? 'winnen' : 'wint'}!</h1><div class="duo ${top.length > 2 ? 'small' : ''}">${top.map(p => fig(p)).join('')}</div></div></div>
<div class="body"><div class="in"><section><h2>Aantal bommen</h2><ol class="rows">${all.map(p => `<li>${fig(p)}<b>${esc(nameOf(p))}</b><span class="num">${of(p)}</span></li>`).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { S.round.q = fresh(BOMB); },
    light() {
      const [min, span] = opt().fuse === 'kort' ? [10, 21] : [20, 41];
      S.round.timer = { left: min + rnd(span), end: null, tick: true };
      S.round.accused = [];
      runClock(); S.screen = 'play';
    },
    pick(v) { S.round.accused = [+v]; },
    next() {
      const r = S.round, id = r.accused[0];
      r.hits.push(id); r.first = id; r.accused = []; r.timer = null;
      if (++r.step < r.total) { r.q = fresh(BOMB); S.screen = 'question'; } else S.screen = 'final';
    }
  }
});
