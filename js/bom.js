const bomb = '<circle cx="50" cy="60" r="34" fill="#17171c"/><path d="M50 26a34 34 0 0 1 0 68c14-10 20-22 20-34S64 36 50 26z" fill="#000" opacity=".45"/><path d="M30 48q4-12 15-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M42 18h16v10H42z" fill="#5c5d69"/><path d="M50 18C50 6 60 8 66 0" fill="none" stroke="#c98f00" stroke-width="5" stroke-linecap="round"/><path d="M68-14l3 8 8-2-5 7 6 6-9-1-2 8-4-8-8 1 6-6-4-7 8 1z" fill="#ff5a1f"/>';

GAMES.push({
  id: 'bom', group: 'klok', name: 'Tikkende bom', min: 3, time: '10 minuten',
  pitch: 'Noem snel iets dat past en geef de gsm door, voor hij ontploft.',
  art: () => sprite('#e8590c', HAT[0], 0, '', `<g transform="translate(48 58) scale(.56)">${bomb}</g>`),
  steps: [
    ['Lees de opdracht', 'Bijvoorbeeld “Iets in een koelkast”. Zet het geluid van de gsm aan. Wie hem vasthoudt, steekt de lont aan en begint.'],
    ['Noem en geef door', 'Zeg hardop iets dat past en geef de gsm dan pas aan je linkerbuur. Wat al gezegd is, telt niet meer. Twijfelt de groep aan een antwoord? Dan moet je iets anders zeggen.'],
    ['Boem!', 'Niemand weet wanneer de bom ontploft. Wie de gsm dan vasthoudt, krijgt de bom.'],
    ['Volgende ronde', 'Tik aan wie de bom kreeg. Die speler begint de volgende ronde.']
  ],
  points: 'Elke ontploffing is een strafpunt. Wie op het einde de minste bommen heeft, wint.',
  defaults: { n: 8, fuse: 'normaal' },
  options: () => choice('Hoeveel rondes?', 'n', [[5], [8], [12]])
    + choice('Hoelang brandt de lont?', 'fuse', [['kort', 'Kort: 10 tot 30 seconden'], ['normaal', 'Normaal: 20 tot 60 seconden']]),
  start() { S.round = { step: 0, total: opt().n, q: fresh(BOMB), accused: [], hits: [], first: S.players[rnd(S.players.length)].id }; S.screen = 'question'; },
  timeUp() { S.screen = 'boom'; beep(90, 1200); beep(55, 1500); try { navigator.vibrate?.([400, 80, 600]); } catch {} },
  views: {
    question() {
      const r = S.round;
      return `<div class="stage solo"><div class="in"><p>Ronde ${r.step + 1} van ${r.total}. Geef de gsm aan <b>${esc(nm(r.first))}</b>.</p><h1 class="question" tabindex="-1">${esc(r.q)}</h1>${fig(byId(r.first))}</div></div>
${dock(go('light', 'Steek de lont aan'), link('swap', 'Andere opdracht') + LEAVE)}`;
    },
    play: () => S.round.timer.end ? `<div class="stage solo mid"><div class="in"><h1 class="question" tabindex="-1">${esc(S.round.q)}</h1><svg class="fig bomb" viewBox="0 -18 100 116" aria-hidden="true">${bomb}</svg><p class="role">Zeg iets en geef door!</p></div></div>${dock('', link('pause', 'Pauze'))}` : pauseView(),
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
