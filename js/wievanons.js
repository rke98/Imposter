GAMES.push({
  id: 'wievanons', name: 'Wie van ons?', min: 3, time: '10 minuten',
  pitch: 'Wie komt altijd te laat? Iedereen wijst tegelijk naar de persoon die het best past.',
  art: () => sprite('#f2b705', HAT[0], 0, '', '<g fill="#ffd9c2" stroke="#240811" stroke-width="2" stroke-linejoin="round"><path d="M-2 70h22q5 0 5 4t-5 4h-8v10H-2z"/><path d="M102 70H80q-5 0-5 4t5 4h8v10h14z"/></g>'),
  steps: [
    ['Lees de vraag voor', 'Leg de gsm in het midden en lees de vraag hardop voor, zoals “Wie van ons komt altijd te laat?”.'],
    ['Wijs tegelijk', 'De app telt af van 3. Bij “Wijs!” wijst iedereen op hetzelfde moment naar de speler die er het best bij past. Jezelf aanwijzen mag.'],
    ['Geef de kaart', 'Tik aan wie de meeste vingers kreeg. Die speler krijgt de kaart. Bij gelijke stand krijgen ze allebei de kaart.'],
    ['Bekijk het eindrapport', 'Na de laatste vraag zie je wie welke kaarten verzamelde.']
  ],
  points: 'Er is geen winnaar: wie de meeste kaarten heeft, is gewoon het meest besproken.',
  defaults: { n: 10 },
  options: () => choice('Hoeveel vragen?', 'n', [[5], [10], [15], [20]]),
  pointScreen: 'question', accuseScreen: 'give',
  nowText: () => `Wie van ons ${esc(S.round.q)}`,
  start() { S.round = { step: 0, total: opt().n, q: fresh(WHO), accused: [], cards: [] }; S.screen = 'question'; },
  views: {
    question: () => `<div class="stage solo"><div class="in"><p>Vraag ${S.round.step + 1} van ${S.round.total}. Wie van ons</p><h1 class="question" tabindex="-1">${esc(S.round.q)}</h1>${crowd()}</div></div>
${dock(go('count', 'Tel af'), link('swap', 'Andere vraag') + LEAVE)}`,
    give() {
      const r = S.round, n = r.accused.length;
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Wie kreeg de meeste vingers?</h1><p>Wie van ons ${esc(r.q)} Staan er spelers gelijk, duid ze dan allemaal aan.</p>
<ul class="pick">${S.players.map(p => `<li><button data-a="pick" data-v="${p.id}" aria-pressed="${r.accused.includes(p.id)}">${fig(p)}${esc(nameOf(p))}</button></li>`).join('')}</ul></div></div>
${dock(go('next', !n ? 'Duid eerst iemand aan' : r.step + 1 === r.total ? 'Naar het eindrapport' : 'Volgende vraag', !n))}`;
    },
    report() {
      const r = S.round, of = p => r.cards.filter(c => c.ids.includes(p.id)), all = [...S.players].sort((a, b) => of(b).length - of(a).length);
      const top = all.filter(p => of(p).length === of(all[0]).length);
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${esc(list(top.map(nameOf)))} ${top.length > 1 ? 'zijn' : 'is'} het meest besproken</h1><div class="duo ${top.length > 2 ? 'small' : ''}">${top.map(p => fig(p)).join('')}</div></div></div>
<div class="body"><div class="in"><section><h2>Het eindrapport</h2><ol class="rows">${all.map(p => `<li>${fig(p)}<div><b>${esc(nameOf(p))}</b>${of(p).map(c => `<small>${esc(cap(c.q.replace('?', '.')))}</small>`).join('') || '<small>Kreeg geen enkele kaart.</small>'}</div><span class="num">${of(p).length}</span></li>`).join('')}</ol></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    swap() { S.round.q = fresh(WHO); },
    pick(v) { const r = S.round, id = +v; r.accused = r.accused.includes(id) ? r.accused.filter(x => x !== id) : [...r.accused, id]; },
    next() { const r = S.round; r.cards.push({ q: r.q, ids: r.accused }); r.accused = []; if (++r.step < r.total) { r.q = fresh(WHO); S.screen = 'question'; } else S.screen = 'report'; }
  }
});
