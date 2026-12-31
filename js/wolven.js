// De app is de spelleider. 's Nachts gaat de gsm langs iedereen die leeft, en iedereen tikt evenveel,
// zodat niemand aan de handelingen ziet wie een rol heeft.
const ROLE = {
  wolf: ['weerwolf', 'Eet ’s nachts het dorp op en val overdag niet op.'],
  ziener: ['ziener', 'Elke nacht ontdek je van één speler of die een weerwolf is.'],
  genezer: ['genezer', 'Elke nacht bescherm je één speler tegen de weerwolven.'],
  jager: ['jager', 'Sterf je, dan neem je meteen iemand mee.'],
  burger: ['burger', 'Je hebt geen speciale kracht. Ontmasker overdag de weerwolven.']
};
// Hoe het slachtoffer gevonden wordt, en wat er die dag anders is. {x} is de naam van de dode.
const WOLF_DOOD = ['Van {x} vonden ze alleen nog een schoen. Met een voet erin.', '{X} lag op het dorpsplein, netjes in porties.', 'De kippen van {x} waren de enige getuigen. Ze leggen niet meer.', '{X} deed de deur open voor een bekende. Dat was de fout.', 'Er hing iets in de kerktoren. Het was {x}.', 'De bakker vond {x} vanochtend, en bakt vandaag niet.', '{X} had nog één been buiten het raam. Alleen dat been.',
  'Er loopt een spoor van bloed van het bed van {x} tot aan de put.', '{X} heeft gevochten. Er hangt vacht aan het behang.', 'De hond van {x} kwam alleen terug, en keek schuldig.', 'Ze herkenden {x} aan de tanden.', 'In het bed van {x} lag nog een briefje: “Heerlijk. Bedankt.”', '{X} riep om hulp. Iedereen hoorde het en niemand durfde.', 'Vannacht was er gehuil, en daarna gekraak. Daarna geen {x} meer.'];
const WOLF_STIL = ['Iemand heeft vannacht aan een deur gekrabd, en is dan weggegaan.', 'Er ligt een halve geit op het plein. Niemand mist een geit.', 'De wolven bleven hongerig. Morgen zijn ze dat dubbel.', 'Alle deuren hielden stand. Op een ervan staan klauwen van twintig centimeter.', 'Iedereen is er nog. Dat maakt iedereen verdacht.'];
const WOLF_DAG = ['Vandaag begint de oudste met een beschuldiging. Zwijgen telt als een bekentenis.', 'Wie vandaag “ik ben geen wolf” zegt, wordt extra verdacht.', 'Iedereen zegt één zin over de dode. Let op wie niet rouwt.', 'Er wordt gefluisterd vandaag. Wie roept, heeft iets te verbergen.', 'Ga de kring rond: elk noemt één verdachte en één onschuldige.', 'Iedereen mag aan één iemand een vraag stellen. Er wordt met ja of nee geantwoord.',
  'De dorpsgek heeft gedroomd: wie het laatst lachte, moet zich nu verdedigen.', 'Kies samen twee verdachten. Zij krijgen elk een halve minuut voor een pleidooi.', 'De pastoor eist de waarheid: iedereen zegt wat voor beroep hij of zij in dit dorp heeft.', 'Vandaag mag niemand een naam noemen. Alleen wijzen en omschrijven.', 'Wie gisteren iemand beschuldigde, legt uit waarom, en of dat nog klopt.', 'De handen op tafel. Wie ze eraf haalt, moet zich verklaren.',
  'De jongste is vandaag rechter en bepaalt wie er spreekt.', 'Iedereen sluit de ogen en wijst iemand aan. Doe ze dan open en praat verder.', 'Er is weinig tijd: hou het vandaag op twee minuten.', 'Wie het meest zwijgt, moet nu antwoorden op drie vragen.', 'De herbergier zag licht branden: elk vertelt wat hij of zij vannacht deed.', 'Vandaag spreekt iedereen over zichzelf in de derde persoon. Verdacht genoeg.'];
const wolfZin = (l, id = 0) => { const n = id ? nm(id) : ''; return fresh(l).replace(/\{[xX]\}/g, n); };
const SPECIAL = ['ziener', 'genezer', 'jager'];
const wolfMax = () => Math.max(1, Math.floor((S.players.length - 1) / 3));
const wolfCount = () => Math.min(opt().wolves || Math.max(1, Math.floor(S.players.length / 4)), wolfMax());
const alive = r => S.players.filter(p => !r.dead.includes(p.id));
const pack = r => alive(r).filter(p => r.roles[p.id] === 'wolf');
const actor = r => alive(r)[r.turn];
const winner = r => { const w = pack(r).length; return !w ? 'dorp' : w >= alive(r).length - w ? 'wolf' : null; };
const isA = id => `${nm(id)} was ${S.round.roles[id] === 'burger' ? 'een gewone burger' : S.round.roles[id] === 'wolf' ? 'een weerwolf' : 'de ' + S.round.roles[id]}.`;

// Wie mag deze speler vannacht aanduiden, en wat staat erbij?
function nightTask(r, p) {
  const others = alive(r).filter(o => o !== p), mates = pack(r).filter(o => o !== p), first = r.step === 1;
  return {
    wolf: [others.filter(o => r.roles[o.id] !== 'wolf'), (mates.length ? `Je roedel: ${list(mates.map(nameOf))}. ` : 'Je bent de enige weerwolf. ')
      + (first ? 'De eerste nacht eten jullie nog niemand. Wie lijkt je gevaarlijk? Deze keuze telt nog niet.' : mates.length && r.prey ? 'Je roedel koos al iemand. Bevestig of kies iemand anders: de laatste keuze telt.' : 'Wie eten jullie vannacht op?')],
    ziener: [others, 'Van wie wil je weten of het een weerwolf is?'],
    genezer: [alive(r).filter(o => first || o.id !== r.saved), first ? 'De eerste nacht sterft er niemand. Wie zou je beschermen? Deze keuze telt nog niet.' : 'Wie bescherm je vannacht? Jezelf mag, maar niet twee nachten na elkaar dezelfde.'],
    jager: [others, 'Wie verdenk je het meest? Deze keuze telt niet, maar zo merkt niemand wie een rol heeft.'],
    burger: [others, 'Wie verdenk je het meest? Deze keuze telt niet, maar zo merkt niemand wie een rol heeft.']
  }[r.roles[p.id]];
}
function nightfall(r) { r.step++; r.turn = 0; r.prey = null; r.shield = null; r.pick = null; r.acted = false; r.phase = 'nacht'; S.screen = 'dusk'; }
function die(r, id) { r.dead.push(id); if (r.roles[id] === 'jager') r.hunter = id; }
function sunrise(r) {
  r.phase = 'ochtend';
  const hit = r.step > 1 && r.prey && r.prey !== r.shield ? r.prey : null;
  r.saved = r.step > 1 ? r.shield : null;
  if (hit) die(r, hit);
  r.news = hit ? { title: `${nm(hit)} is opgegeten`, text: `${wolfZin(WOLF_DOOD, hit)} ${isA(hit)}`, ids: [hit] }
    : { title: 'Iedereen leeft nog', text: r.step > 1 ? `De weerwolven kregen vannacht niemand te pakken. ${wolfZin(WOLF_STIL)}` : 'De eerste nacht gebeurt er niets, maar er lopen wel weerwolven rond.', ids: [] };
  r.dag = wolfZin(WOLF_DAG);
  S.screen = 'news';
}

GAMES.push({
  id: 'wolven', group: 'rol', name: 'Weerwolven', min: 5, time: '20 tot 30 minuten',
  pitch: '’s Nachts valt er een slachtoffer, overdag zoek je de wolven.',
  steps: [
    ['Krijg een rol', 'Geef de gsm door. Iedereen ziet in het geheim zijn rol. De app is de spelleider, dus iedereen speelt mee.'],
    ['De nacht', 'De gsm gaat langs alle levende spelers. Wie een rol heeft, doet zijn actie. De anderen tikken ook iets aan, zodat niemand het verschil merkt. De eerste nacht sterft er nog niemand.'],
    ['De dag', 'De app vertelt wie er opgegeten is en welke rol die had. Overleg, beschuldig en verdedig je. Daarna telt de app af en wijst iedereen die nog leeft tegelijk. Wie de meeste vingers krijgt, ligt eruit.'],
    ['Wie dood is, zwijgt', 'Dode spelers kijken mee, maar praten en wijzen niet meer. Zo gaat het door tot één kamp wint.'],
    ['De rollen', SPECIAL.concat('burger').map(k => `<b>${cap(ROLE[k][0])}.</b> ${ROLE[k][1]}`).join('<br>')]
  ],
  points: 'Het dorp wint als alle weerwolven dood zijn. De weerwolven winnen als ze met evenveel zijn als de anderen. Iedereen van het winnende kamp krijgt 1 punt, ook wie dood is.',
  defaults: { wolves: 0, ziener: true, genezer: true, jager: true },
  options: () => choice('Aantal weerwolven', 'wolves', Array.from({ length: wolfMax() }, (_, i) => [i + 1]), 'Eén weerwolf per vier spelers is een goed evenwicht.', wolfCount())
    + `<section><h2>Speciale rollen</h2><div class="opts">${SPECIAL.map(k => press('opt', `${k}:${!opt()[k]}`, opt()[k], cap(ROLE[k][0]))).join('')}</div></section>`,
  pointScreen: 'point', accuseScreen: 'accuse',
  hide: { night: 'pass', done: 'pass' },
  start() {
    const roles = [...Array(wolfCount()).fill('wolf'), ...SPECIAL.filter(k => opt()[k])], ids = shuffle(S.players.map(p => p.id));
    S.round = { roles: Object.fromEntries(ids.map((id, i) => [id, roles[i] || 'burger'])), dead: [], step: 0, accused: [], met: [], saved: null, hunter: null };
    nightfall(S.round);
  },
  views: {
    dusk: () => `<div class="stage solo"><div class="in"><h1 tabindex="-1">${S.round.step > 1 ? 'De nacht valt' : 'Welkom in het dorp'}</h1><p>${S.round.step > 1 ? 'Stop met praten. De gsm gaat langs iedereen die nog leeft.' : `Onder jullie ${wolfCount() > 1 ? `zijn ${wolfCount()} weerwolven` : 'is 1 weerwolf'}. De gsm gaat rond: bekijk je rol en laat niemand meekijken.`}</p>
<div class="duo small">${alive(S.round).map(p => fig(p)).join('')}</div></div></div>${dock(go('sleep', 'Begin de nacht'), LEAVE)}`,
    pass: () => passTo(actor(S.round), `Nacht ${S.round.step}. Geef de gsm aan`, 'show', S.round.step > 1 ? 'Ik ben aan de beurt' : 'Toon mijn rol'),
    card() {
      const r = S.round, [n, d] = ROLE[r.roles[actor(r).id]];
      return `<div class="hand"><div class="card"><div><p>Jij bent</p><h1 class="fit" style="--n:${n.length}" tabindex="-1">${cap(n)}</h1><p>${d}</p></div></div></div><div class="in" style="padding-bottom:24px">${go('act', 'Verder')}</div>`;
    },
    night() {
      const r = S.round, p = actor(r), [ps, text] = nightTask(r, p);
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Jij bent ${SPECIAL.includes(r.roles[p.id]) ? 'de' : 'een'} ${ROLE[r.roles[p.id]][0]}</h1><p>${esc(text)}</p>${pickList(ps, r.pick ? [r.pick] : [])}</div></div>${dock(go('choose', r.pick ? 'Bevestigen' : 'Duid eerst iemand aan', !r.pick))}`;
    },
    done() {
      const r = S.round, p = actor(r), role = r.roles[p.id], t = r.pick, last = r.turn + 1 === alive(r).length;
      const text = role === 'ziener' ? [`${nm(t)} is ${r.roles[t] === 'wolf' ? 'een weerwolf' : 'geen weerwolf'}`, 'Onthoud dit, maar pas op wat je overdag zegt.']
        : role === 'wolf' && r.step > 1 ? [`Jullie kiezen ${nm(t)}`, 'Morgen weet het dorp het ook.']
        : role === 'genezer' && r.step > 1 ? [`Je beschermt ${nm(t)}`, 'Vannacht kan die niet opgegeten worden.']
        : [`Je koos ${nm(t)}`, 'Dat blijft tussen ons. Slaap lekker.'];
      return `<div class="hand"><div class="card"><div><p>Nacht ${r.step}</p><h1 class="fit told" style="--n:${Math.max(11, longest(text[0]))}" tabindex="-1">${esc(text[0])}</h1><p>${text[1]}</p></div></div></div><div class="in" style="padding-bottom:24px">${go('pass', last ? 'Verberg: de zon komt op' : 'Verberg en geef door')}</div>`;
    },
    news() {
      const r = S.round, n = r.news, over = winner(r);
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${esc(n.title)}</h1><p style="margin-inline:auto">${esc(n.text)}</p><div class="duo ${n.ids.length ? '' : 'small'}">${n.ids.length ? n.ids.map(id => fig(byId(id), r.roles[id] === 'wolf')).join('') : alive(r).map(p => fig(p)).join('')}</div></div></div>
<div class="body"><div class="in"><section>${r.hunter ? `<h2>${esc(nm(r.hunter))} was de jager</h2><p>De jager neemt nog iemand mee.</p>`
        : over ? '<h2>Het spel is beslist</h2>' : r.phase === 'ochtend' ? `<h2>Zoek de weerwolven</h2><p>${r.dag ? `<b>${r.dag}</b></p><p>` : ''}Bespreek wie jullie verdenken. Daarna wijst iedereen die nog leeft op hetzelfde moment.</p>` : '<h2>Het wordt weer donker</h2><p>Er lopen nog weerwolven rond.</p>'}</section>
<section><h2>Nog in leven</h2><p>${esc(list(alive(r).map(nameOf)))}</p></section></div></div>
${dock(go('onward', r.hunter ? `Geef de gsm aan ${esc(nm(r.hunter))}` : over ? 'Naar de uitslag' : r.phase === 'ochtend' ? 'Klaar om te wijzen' : 'De nacht begint'), LEAVE)}`;
    },
    hunter: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">${esc(nm(S.round.hunter))}, wie neem je mee?</h1><p>Beslis alleen en kies goed: ook die speler ligt eruit.</p>${pickList(alive(S.round), S.round.pick ? [S.round.pick] : [])}</div></div>${dock(go('shoot', S.round.pick ? 'Neem mee' : 'Duid eerst iemand aan', !S.round.pick))}`,
    point: () => `<div class="stage solo"><div class="in"><h1 tabindex="-1">Klaar om te wijzen?</h1><p>Leg de gsm in het midden. De app telt af van 3. Bij “Wijs!” wijst iedereen die nog leeft naar één verdachte.</p><div class="duo small">${alive(S.round).map(p => fig(p)).join('')}</div></div></div>${dock(go('count', 'Tel af'), link('back', 'Terug') + LEAVE)}`,
    accuse() {
      const r = S.round, n = r.accused.length;
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Wie kreeg de meeste vingers?</h1><p>Duid die speler aan. Staan er twee gelijk, kies dan “Gelijke stand”.</p>${pickList(alive(r), r.accused)}</div></div>${dock(go('banish', n ? `${esc(nm(r.accused[0]))} ligt eruit` : 'Duid eerst iemand aan', !n), link('tie', 'Gelijke stand'))}`;
    },
    result() {
      const r = S.round, wolf = winner(r) === 'wolf', won = S.players.filter(p => (r.roles[p.id] === 'wolf') === wolf);
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${wolf ? 'De weerwolven winnen' : 'Het dorp wint'}</h1><p style="margin-inline:auto">${wolf ? 'Het dorp heeft te lang getwijfeld.' : 'Alle weerwolven zijn dood.'}</p><div class="duo ${won.length > 2 ? 'small' : ''}">${won.map(p => fig(p, wolf)).join('')}</div></div></div>
<div class="body"><div class="in"><section><h2>Wie was wie?</h2><ul class="rows">${S.players.map(p => `<li>${fig(p, r.roles[p.id] === 'wolf')}<b>${esc(nameOf(p))}<small>${r.dead.includes(p.id) ? 'dood' : 'leeft nog'}</small></b><span class="${r.roles[p.id] === 'wolf' ? 'tag' : ''}">${cap(ROLE[r.roles[p.id]][0])}</span></li>`).join('')}</ul></section>
<section><h2>Scorebord</h2>${ranking(Object.fromEntries(S.players.map(p => [p.id, won.includes(p) ? 1 : 0])))}</section></div></div>${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    sleep() { S.screen = 'pass'; },
    show() { const r = S.round, id = actor(r).id; S.screen = r.acted ? 'done' : r.step === 1 && !r.met.includes(id) ? 'card' : 'night'; },
    act() { const r = S.round; r.met.push(actor(r).id); S.screen = 'night'; },
    pick(v) { const r = S.round; if (S.screen === 'accuse') r.accused = [+v]; else r.pick = +v; },
    choose() {
      const r = S.round, role = r.roles[actor(r).id];
      if (role === 'wolf') r.prey = r.pick;
      if (role === 'genezer') r.shield = r.pick;
      r.acted = true; S.screen = 'done';
    },
    pass() {
      const r = S.round;
      r.acted = false; r.pick = null;
      if (++r.turn >= alive(r).length) return sunrise(r);
      // Een tweede weerwolf ziet wat de roedel al koos.
      if (r.roles[actor(r).id] === 'wolf' && r.step > 1) r.pick = r.prey;
      S.screen = 'pass';
    },
    onward() {
      const r = S.round;
      r.pick = null;
      if (r.hunter) S.screen = 'hunter';
      else if (winner(r)) { const wolf = winner(r) === 'wolf'; S.players.forEach(p => addScore(p.id, (r.roles[p.id] === 'wolf') === wolf ? 1 : 0)); S.screen = 'result'; }
      else if (r.phase === 'ochtend') S.screen = 'point';
      else nightfall(r);
    },
    shoot() { const r = S.round, by = r.hunter, id = r.pick; r.hunter = null; r.pick = null; die(r, id); r.news = { title: `${nm(id)} gaat mee`, text: `${nm(by)} trok ${nm(id)} mee de dood in. ${isA(id)}`, ids: [id] }; S.screen = 'news'; },
    back() { S.screen = 'news'; },
    tie() { const r = S.round; r.accused = []; r.phase = 'avond'; r.news = { title: 'Gelijke stand', text: 'Het dorp raakt het niet eens. Vandaag ligt er niemand uit.', ids: [] }; S.screen = 'news'; },
    banish() { const r = S.round, id = r.accused[0]; r.accused = []; r.phase = 'avond'; die(r, id); r.news = { title: `${nm(id)} ligt eruit`, text: isA(id), ids: [id] }; S.screen = 'news'; }
  }
});
