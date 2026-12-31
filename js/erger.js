// Van kwaad tot erger: tekenen, kijken, fluisteren, tekenen… en op het einde raden wat het ooit was.
ART.erger = '<g transform="rotate(-6 60 60)">' + shape('M10 12 118 6 124 92 16 98z', K, 'transform="translate(5 6)"') + shape('M10 12 118 6 124 92 16 98z', '#fff') + shape('M44 66 48 38 40 24 54 32 72 30 84 20 80 38 86 66 66 76z', '#e3122c') + '<circle cx="56" cy="48" r="5" fill="#15110e"/><circle cx="73" cy="47" r="5" fill="#15110e"/></g>'
  + '<g transform="rotate(7 140 140)">' + shape('M78 96 188 92 194 184 84 190z', K, 'transform="translate(5 6)"') + shape('M78 96 188 92 194 184 84 190z', '#fff') + shape('M104 158 100 118 122 130 136 108 148 130 172 120 166 162 140 172 122 170z', '#7b3fc4') + shape('M118 146 128 140 130 150zM144 148 154 138 156 148z', '#ffd21f') + shape('M120 158 132 154 142 160 154 153 146 166 126 167z', K) + '</g>'
  + shape('M126 40C158 34 170 52 168 74L182 70 162 96 142 78 155 77C156 60 146 52 128 54z', K) + shape('M74 162C42 168 30 150 32 128L18 132 38 106 58 124 45 125C44 142 54 150 72 148z', K);

const ERGER_WIE = ['Een pastoor', 'Een stripper', 'Een skelet', 'Een naakte bejaarde', 'Een clown', 'Een zwangere non', 'Een varken in maatpak', 'Een dronken kerstman', 'Een vampier', 'Een bodybuilder', 'Een zeemeermin', 'Een chirurg', 'Een bruid', 'Een weerwolf', 'Een politieagent', 'Een hond met een hoed', 'Een zombie', 'Een baby met een snor', 'Een bankovervaller', 'Een ballerina',
  'Een octopus', 'Een piraat', 'Een koning zonder broek', 'Een buitenaards wezen', 'Een cowboy', 'Een slager', 'Een duivel', 'Een engel met een sigaar', 'Een kip', 'Een heks', 'Een gorilla', 'Een sumoworstelaar', 'Een geest', 'Een voetballer', 'Een man met drie benen', 'Een reuzenrat'];
const ERGER_WAT = ['wurgt een zwaan', 'kust een cactus', 'begraaft een televisie', 'steelt een toilet', 'melkt een koe', 'berijdt een struisvogel', 'zaagt een piano door', 'eet een bruidstaart op', 'vecht met een haai', 'bakt een schoen', 'danst rond een paal', 'boort een tand uit', 'laat een luchtballon ontploffen', 'poetst een doodskist', 'scheert een schaap', 'gijzelt een sneeuwman', 'drinkt uit een vaas', 'trouwt met een bezem', 'gooit messen naar een pop',
  'verkoopt een nier', 'plast tegen een boom', 'aait een krokodil', 'slaat een robot', 'springt uit een taart', 'tatoeëert een vis', 'verstopt een lijk', 'speelt gitaar', 'geeft een aap de borst', 'ontploft', 'temt een tijger', 'hakt een hoofd af', 'duwt een auto', 'zit op een vulkaan', 'pronkt met een gouden tand', 'rookt een pijp', 'likt aan een lantaarnpaal', 'streelt een spin', 'jaagt op een vlinder', 'leest een vies boekje', 'tilt een olifant op'];
const ERGER_WAAR = ['in de sauna', 'op een kerkhof', 'in een bad vol bloed', 'op de maan', 'in de gevangenis', 'op een piratenschip', 'in een lift', 'op het dak van een kerk', 'in een iglo', 'onder water', 'op een begrafenis', 'in de woestijn', 'in een kooi', 'op een trampoline', 'in de regen', 'in een achtbaan', 'op een eiland met één palm', 'in een grot', 'op een ijsschots', 'in een spinnenweb',
  'op een roltrap', 'aan een parachute', 'in een vuilnisbak', 'op een festival', 'voor een kasteel', 'in een hemelbed', 'op een kruispunt', 'in een ziekenhuis', 'op een brug', 'in een casino'];
const ERGER_DEEL = [['Wie?', ERGER_WIE], ['Doet wat?', ERGER_WAT], ['Waar?', ERGER_WAAR]];
// Per aantal goede stukken, van niets naar alles
const ergerTitel = d => d === 0 ? 'Totaal verminkt' : d < .34 ? 'Nauwelijks herkenbaar' : d < .67 ? 'Halve waarheden' : d < 1 ? 'Betrouwbare getuigen' : 'Griezelig foutloos';

// Een keten is altijd even lang: tekenen, fluisteren, tekenen, …, raden. Met meer dan acht spelers of een oneven aantal zit er telkens iemand anders op de bank.
const ergerLang = () => Math.min(8, S.players.length - S.players.length % 2);
const ergerMax = () => Math.min(4, S.players.length);
const ergerAantal = () => Math.min(opt().ketens ?? (S.players.length > 8 ? 3 : 2), ergerMax());
const ergerZin = z => z.join(' ');
const ergerNu = r => { const [k, i] = r.plan[r.turn]; return { k: r.ketens[k], i, p: byId(r.ketens[k].wie[i]), nr: k }; };
const ergerPrent = (r, k, i) => tekenPrent(k.tek[i / 2]?.lines || [], 720);
const ergerJuist = k => k.gok.filter((g, i) => g === k.zin[i]).length;

GAMES.push({
  id: 'erger', group: 'maken', name: 'Van kwaad tot erger', min: 4, time: '10 minuten',
  pitch: 'Teken een absurde zin, fluister wat je ziet, teken wat je hoort. Wat blijft er van over?',
  steps: [
    ['De eerste tekent', 'Alleen de eerste speler ziet de zin, bijvoorbeeld “Een pastoor wurgt een zwaan in de sauna”. Teken hem, zonder letters of cijfers. De klok loopt.'],
    ['De tweede kijkt en fluistert', 'De volgende speler ziet enkel de tekening en fluistert in één zin in het oor van de volgende wat erop staat. De tekening verdwijnt.'],
    ['De derde tekent wat hij hoorde', 'En zo verder, de kring rond. Niemand zegt iets hardop, ook niet als het fout loopt. Het loopt fout.'],
    ['De laatste raadt', 'Wie laatst kijkt, kiest wie het was, wat die deed en waar. Daarna bekijken jullie samen alle tekeningen en zoeken jullie de schuldige.']
  ],
  points: 'Jullie spelen samen: elk juist stuk van de zin is een punt. Slecht tekenen is geen excuus, slecht fluisteren ook niet.',
  defaults: { ketens: null, tijd: 60 },
  options: () => choice('Hoeveel zinnen?', 'ketens', Array.from({ length: ergerMax() }, (_, i) => [i + 1]), `Per zin zijn ${ergerLang()} spelers aan de beurt.${S.players.length > ergerLang() ? ' Wie er niet bij is, doet mee bij de volgende.' : ''}`, ergerAantal())
    + choice('Hoelang mag je tekenen?', 'tijd', [[40, '40 seconden'], [60, '1 minuut'], [90, '90 seconden'], [0, 'Geen klok']]),
  hide: { sketch: 'turn', kijk: 'turn', kies: 'turn' },
  timeUp() { if (S.screen === 'sketch') this.actions.klaar(true); },
  start() {
    const n = S.players.length, L = ergerLang(), m = ergerAantal(), start = rnd(n), plan = [];
    // De zinnen lopen door elkaar, maar wie fluistert en wie daarna tekent, volgen altijd meteen op elkaar.
    for (let i = 0; i < L; i += i ? 2 : 1) for (let k = 0; k < m; k++) { plan.push([k, i]); if (i && i + 1 < L) plan.push([k, i + 1]); }
    S.round = {
      turn: 0, step: 0, plan, tijd: opt().tijd, lines: [], c: 0, w: 0, timer: null,
      ketens: Array.from({ length: m }, (_, k) => {
        const zin = ERGER_DEEL.map(([, l]) => fresh(l)), van = start + (n > L ? k * Math.max(1, n - L) : k * Math.max(1, Math.floor(n / m)));
        return { zin, wie: Array.from({ length: L }, (_, i) => S.players[(van + i) % n].id), tek: [], gok: [null, null, null], opties: zin.map((z, i) => shuffle([z, ...shuffle(ERGER_DEEL[i][1].filter(o => o !== z)).slice(0, 3)])) };
      })
    };
    S.screen = 'turn';
  },
  views: {
    turn() {
      const r = S.round, { k, i, p } = ergerNu(r), teken = i % 2 === 0, last = i === k.wie.length - 1, van = i && byId(k.wie[i - 1]), naar = !teken && !last && byId(k.wie[i + 1]);
      return passTo(p, 'Geef de gsm aan', teken ? 'sketch' : 'kijk', teken ? (r.lines.length ? 'Teken verder' : i ? 'Ik hoorde het, tekenen maar' : 'Toon de zin') : 'Toon de tekening',
        `<p>${teken ? (i ? `Je tekent wat ${esc(nameOf(van))} in je oor fluistert.` : 'Jij krijgt een zin en maakt er een tekening van. Geen letters, geen cijfers.')
          : last ? 'Jij krijgt een tekening te zien en raadt wat de zin was.' : `Je bekijkt een tekening en fluistert daarna aan <b>${esc(nameOf(naar))}</b> wat je zag.`}</p>`);
    },
    sketch() {
      const r = S.round, { k, i } = ergerNu(r), n = r.lines.length;
      return `<div class="stage teken-vel erger-vel"><div class="in"><h1 tabindex="-1">${r.timer ? clock() : 'Teken'}</h1><p class="teken-tip">${i ? 'Teken wat je hoorde. Geen letters, geen cijfers.' : `<b>${ergerZin(k.zin)}</b>`}</p>
${tekenBlad(r.lines, 720, 'Tekenblad')}
${tekenGerei(r)}</div></div>
${dock(go('klaar', n ? 'Klaar, verberg' : 'Teken eerst iets', !n), n ? link('undo', 'Laatste lijn weg') + link('clean', 'Alles weg') : LEAVE)}`;
    },
    kijk() {
      const r = S.round, { k, i } = ergerNu(r), last = i === k.wie.length - 1;
      return `<div class="stage" style="flex:1"><div class="in"><h1 class="erger-kop" tabindex="-1">${last ? 'Wat staat hier?' : `Fluister het aan ${esc(nm(k.wie[i + 1]))}`}</h1>${ergerPrent(r, k, i - 1)}<p>${last ? 'Kijk goed. Daarna kies je wie, wat en waar.' : 'Eén zin: wie, doet wat, waar. Toon de tekening aan niemand en zeg niet hoe zeker je bent.'}</p></div></div>
${dock(go(last ? 'raad' : 'gefluisterd', last ? 'Ik ga raden' : 'Ik heb het gefluisterd'), LEAVE)}`;
    },
    kies() {
      const r = S.round, { k, i } = ergerNu(r), [titel] = ERGER_DEEL[r.step];
      return `<div class="stage" style="flex:1"><div class="in erger-kies"><h1 class="erger-kop" tabindex="-1">${titel}</h1>${ergerPrent(r, k, i - 1)}<ul class="hints">${k.opties[r.step].map((o, j) => `<li><button class="aan" data-a="mark" data-v="${j}" aria-pressed="${k.gok[r.step] === o}">${cap(o)}</button></li>`).join('')}</ul></div></div>
${dock(go('verder', k.gok[r.step] ? (r.step < 2 ? 'Volgende' : 'Dat is mijn antwoord') : 'Kies er een', !k.gok[r.step]), r.step ? link('terug', 'Vorige') : '')}`;
    },
    klaar() {
      const r = S.round;
      return `<div class="stage solo"><div class="in"><h1 tabindex="-1">Leg de gsm in het midden</h1><p>Tijd om te zien waar het misging. Wie fluisterde, zegt telkens hardop wat hij of zij zei.</p>${crowd()}</div></div>${dock(go('toon', r.ketens.length > 1 ? 'Toon de eerste zin' : 'Toon de zin'), LEAVE)}`;
    },
    toon() {
      const r = S.round, k = r.ketens[r.nr], i = r.step - 1, L = k.wie.length, kop = r.ketens.length > 1 ? `<p>Zin ${r.nr + 1} van ${r.ketens.length}</p>` : '';
      if (i < 0) return `<div class="stage" style="flex:1"><div class="in">${kop || '<p>Hiermee begon het</p>'}<h1 class="question" style="--n:${longest(ergerZin(k.zin))}" tabindex="-1">${ergerZin(k.zin)}</h1></div></div>${dock(go('forth', `Toon wat ${esc(nm(k.wie[0]))} tekende`), LEAVE)}`;
      if (i < L - 1) { // een tekening, en wie er daarna naar keek
        const next = k.wie[2 * i + 1], tot = 2 * i + 1 === L - 1;
        return `<div class="stage" style="flex:1"><div class="in">${kop}<h1 class="erger-kop" tabindex="-1">${esc(nm(k.wie[2 * i]))} maakte dit</h1>${ergerPrent(r, k, 2 * i)}<p>${tot ? `En ${esc(nm(next))} moest hieruit raden wat de zin was.` : `<b>${esc(nm(next))}</b>, zeg het eens hardop: wat fluisterde jij aan ${esc(nm(k.wie[2 * i + 2]))}?`}</p></div></div>
${dock(go('forth', tot ? 'Toon de gok' : `Toon wat ${esc(nm(k.wie[2 * i + 2]))} tekende`), link('back', 'Vorige'))}`;
      }
    },
    gok() {
      const r = S.round, k = r.ketens[r.nr], n = ergerJuist(k), last = r.nr + 1 === r.ketens.length;
      return `<div class="stage"><div class="in"><p>${esc(nm(k.wie.at(-1)))} maakte ervan</p><h1 class="question" style="--n:${longest(ergerZin(k.gok))}" tabindex="-1">${k.gok.map((g, i) => `<span class="${g === k.zin[i] ? '' : 'mis'}">${g}</span>`).join(' ')}</h1></div></div>
<div class="body"><div class="in"><section><h2>Het begon als</h2><p class="erger-zin">${ergerZin(k.zin)}</p><p>${['Geen enkel stuk klopt. Zoek uit bij wie het misliep.', 'Eén stuk klopt. De rest is onderweg vermoord.', 'Twee stukken kloppen. Iemand heeft hier iets op zijn geweten.', 'Alles klopt. Dat is indrukwekkend en een beetje saai.'][n]}</p></section></div></div>
${dock(go('volgende', last ? 'Naar de einduitslag' : 'Volgende zin'), link('bekijk', 'Bekijk opnieuw'))}`;
    },
    final() {
      const r = S.round, tot = r.ketens.reduce((n, k) => n + ergerJuist(k), 0), max = r.ketens.length * 3;
      return `<div class="stage"><div class="in"><p>${tot} van de ${max} stukken overleefden het</p><h1 tabindex="-1">${ergerTitel(tot / max)}</h1></div></div>
<div class="body"><div class="in">${r.ketens.map(k => `<section><h2>${ergerZin(k.zin)}</h2><div class="erger-rij">${k.tek.map(t => `<figure>${tekenPrent(t.lines, 720)}<figcaption>${esc(t.by)}</figcaption></figure>`).join('')}</div><p>${ergerJuist(k) === 3 ? 'Goed geraden' : `Werd: ${ergerZin(k.gok)}`}</p></section>`).join('')}</div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    ...TEKEN_ACTIES,
    sketch() { S.screen = 'sketch'; tekenKlok(S.round, S.round.tijd); },
    klaar(op) {
      tekenStop();
      const r = S.round, { k, i, p } = ergerNu(r);
      if (op !== true && !r.lines.length) return;
      k.tek[i / 2] = { id: p.id, by: nameOf(p), lines: r.lines };
      tekenSchoon(r); this.gefluisterd();
    },
    kijk() { S.screen = 'kijk'; },
    gefluisterd() { const r = S.round; r.step = 0; if (++r.turn < r.plan.length) S.screen = 'turn'; else { r.turn = 0; r.nr = 0; S.screen = 'klaar'; } },
    raad() { S.round.step = 0; S.screen = 'kies'; },
    mark(v) { const r = S.round, { k } = ergerNu(r); k.gok[r.step] = k.opties[r.step][v]; },
    terug() { S.round.step--; },
    verder() { const r = S.round; if (!ergerNu(r).k.gok[r.step]) return; if (r.step < 2) r.step++; else this.gefluisterd(); },
    toon() { S.round.step = 0; S.screen = 'toon'; },
    forth() { const r = S.round; if (2 * r.step < r.ketens[r.nr].wie.length) r.step++; else S.screen = 'gok'; },
    back() { S.round.step--; },
    bekijk() { S.round.step = 0; S.screen = 'toon'; },
    volgende() { const r = S.round; if (r.nr + 1 < r.ketens.length) { r.nr++; r.step = 0; S.screen = 'toon'; } else S.screen = 'final'; }
  }
});
