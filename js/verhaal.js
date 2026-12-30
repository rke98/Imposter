// Verhaal in stukjes: elk schrijft één zin en ziet alleen de vorige.
ART.verhaal = shape('M52-6 150-12 158 96 60 102z', K, 'transform="translate(6 4)"') + shape('M52-6 150-12 158 96 60 102z', '#fff')
  + shape('M66 12 138 7 139 17 67 22z', K) + shape('M64 30 144 25 146 45 66 50zM66 57 140 52 142 71 68 76z', '#ff5442')
  + shape('M14 82 186 74 190 100 18 108z', K) + shape('M4 78 18 77 22 114 8 115zM182 68 196 67 200 104 186 105z', '#ffd21f')
  + shape('M30 100 172 94 194 204 6 204z', '#e3122c') + shape('M140 95 172 94 194 204 150 204z', '#a50a20') + shape('M44 116 160 111 176 184 28 188z', K)
  + '<g fill="#fff">' + [[56, 131], [80, 130], [104, 129], [128, 128], [151, 127], [51, 150], [77, 149], [104, 148], [130, 147], [156, 146]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7.500"/>`).join('') + '</g>' + shape('M56 166 150 162 152 175 54 179z', '#ffd21f');

const VERHAAL_OPEN = [
  'Niemand in de straat wist dat de buurman een krokodil in zijn garage verborg.',
  'Om drie uur ’s nachts ging de bel, en voor de deur stond een pinguïn met een koffer.',
  'De burgemeester had maar één regel, en die werd vanochtend door iedereen overtreden.',
  'Toen oma haar gebit uit het glas haalde, zat er een briefje bij.',
  'Het was de eerste dag van de vakantie en de camping stond al in brand.',
  'In de laatste bus van de avond zat maar één andere passagier, en die droeg een duikpak.',
  'De bakker verkocht al jaren dezelfde taart, tot iemand vroeg wat erin zat.',
  'Op de bodem van de frietzak lag een sleutel.',
  'De bruidegom was er, de taart was er, maar van de bruid lag alleen nog een schoen in de kerk.',
  'Volgens het boekje was de teletijdmachine volkomen veilig.',
  'Al veertig jaar bleef de achterste kamer van het café op slot, en vanavond stond de deur open.',
  'De kat keek me aan en zei: “We moeten eens praten.”',
  'Het pakje was niet voor mij, maar ik had het al opengemaakt.',
  'Onze leerkracht wiskunde was vroeger piraat, en dat kwam op een dinsdag uit.',
  'De lift stopte tussen de derde en de vierde verdieping, en toen ging het licht uit.',
  'Er stond een koe op het dak van het gemeentehuis, en ze zag er tevreden uit.',
  'Ik had gezegd dat ik kon paardrijden, en dat was mijn eerste fout.',
  'De ruimtereis duurde nog acht maanden en het toiletpapier was op.',
  'Tante Godelieve had nog nooit in haar leven gevloekt, tot die ene zondag aan zee.',
  'In het hotel was alles perfect, behalve dat er iemand onder het bed lag.',
  'De koning besloot zich te vermommen als frituuruitbater.',
  'Alles was goed gegaan als niemand op de rode knop had geduwd.',
  'Het standbeeld op de markt was gisteren nog een man op een paard, en nu alleen nog een paard.',
  'De waarzegster keek in haar glazen bol en begon heel hard te lachen.',
  'Op mijn eerste werkdag kreeg ik een helm, een banaan en geen enkele uitleg.',
  'De hond kwam terug van zijn wandeling met een baasje dat we niet kenden.',
  'Diep in het bos stond een automaat die alleen op maandag wensen verkocht.',
  'We hadden de tent eindelijk recht, en toen hoorden we het gebrul.',
  'De inbreker had aan alles gedacht, behalve aan de papegaai.',
  'Sinds de bliksem in de moestuin sloeg, gedroegen de prei en de wortels zich vreemd.',
  'Op de foto van het familiefeest stond iemand die niemand kende.',
  'Het schip was niet gezonken, het was gewoon koppig.',
  'De buschauffeur nam de verkeerde afslag, glimlachte en deed de deuren op slot.',
  'Mijn dubbelganger bleek een veel leuker leven te hebben dan ik.',
  'De soep bewoog.',
  'Er was eens een draak die bang was voor vuur en bij de brandweer ging werken.',
  'Het geheime recept lag in de kluis, en de kluis lag in de vijver.',
  'Precies om middernacht begonnen alle tuinkabouters in dezelfde richting te kijken.',
  'De dokter bekeek de foto van mijn buik en vroeg of ik onlangs een wekker had ingeslikt.',
  'Op de rommelmarkt kocht ik voor vijftig cent een lamp waar iemand in woonde.',
  'De wereldkampioen verstoppertje wordt nog altijd gezocht.',
  'Het liefdesbriefje was duidelijk, alleen was het aan de verkeerde bezorgd.',
  'Het hele dorp hield de adem in toen de pastoor op zijn skateboard sprong.',
  'Alles wat ik die nacht droomde, stond ’s ochtends in de krant.',
  'Het spook in de kelder wilde vooral weten hoe laat het eten klaar was.',
  'In de achterbak van de huurauto zat een geit met een diploma.',
  'Na drie weken op het onbewoonde eiland kwam de postbode langs.',
  'De quizmaster stelde een vraag waar hij zelf van schrok.'
];
const VERHAAL_TAAK = [
  'Er moet een dier in voorkomen.', 'Iemand begint te huilen.', 'Er moet iets eetbaars in voorkomen.', 'Iemand vertelt een leugen.', 'Er gaat iets kapot.', 'Er moet een geluid in, zoals “krak” of “plof”.',
  'Iemand zegt iets, tussen aanhalingstekens.', 'Er moet een getal boven de honderd in.', 'Er duikt een beroemdheid op.', 'Het begint plots te stinken.', 'Stel een vraag.', 'Noem een kledingstuk.',
  'Iemand valt.', 'Er moet een kleur in voorkomen.', 'Iemand wordt verliefd.', 'Gebruik het woord “helaas”.', 'Gebruik het woord “waterkoker”.', 'Gebruik het woord “stiekem”.', 'Gebruik het woord “kampioen”.', 'Gebruik het woord “onderbroek”.',
  'Gebruik het woord “ambtenaar”.', 'Gebruik het woord “bovendien”.', 'Gebruik het woord “snorfiets”.', 'Er belt iemand op.', 'Het weer slaat om.', 'Er verschijnt een familielid.', 'Er moet een plaats uit eigen land in voorkomen.',
  'Er moet een ver land in voorkomen.', 'Er moet een lichaamsdeel in voorkomen.', 'Iemand begint te zingen.', 'Er wordt iets gestolen.', 'Iemand krijgt een cadeau.', 'Er moet een voertuig in voorkomen.', 'Begin je zin met “Plots”.',
  'Begin je zin met “Volgens de politie”.', 'Begin je zin met “Gelukkig”.', 'Begin je zin met “Wat niemand wist”.', 'Begin je zin met “Drie jaar later”.', 'Begin je zin met “Ondertussen”.', 'Houd het op hoogstens vijf woorden.',
  'Gebruik minstens vijftien woorden.', 'Laat iemand iets heel doms doen.', 'Schrijf alsof het een sportverslag is.', 'Schrijf alsof het een weerbericht is.', 'Schrijf alsof het een sprookje is.', 'Schrijf alsof het een recept is.',
  'Laat iemand uit deze kamer meespelen.', 'Er moet een beroep in voorkomen.', 'Iemand verkleedt zich.', 'Er moet een meubelstuk in voorkomen.', 'Er wordt gedanst.', 'Iemand heeft dringend een toilet nodig.', 'Er zit iets in een doos.',
  'Overdrijf schandalig.', 'Laat twee woorden op elkaar rijmen.', 'Er moet een feestdag in voorkomen.', 'Iemand onthult een geheim.', 'Er komt een nieuw personage bij, met een naam.', 'Er wordt ruzie gemaakt om iets kleins.', 'Er moet een muziekinstrument in voorkomen.'
];
const VERHAAL_SLOT = [
  'Laat het goed aflopen, maar niet voor iedereen.', 'Eindig met een wijze les.', 'Eindig met een huwelijk.', 'Laat iemand het laatste woord zeggen.', 'Laat zien wie er al die tijd achter zat.', 'Eindig met eten.',
  'Laat de deur open voor een vervolg.', 'Eindig met een zonsondergang.', 'Laat iemand wakker worden, maar het was geen droom.', 'Eindig met een knal.', 'Vertel wat er vandaag nog van te zien is.', 'Eindig in de gevangenis.',
  'Zorg dat iemand er schatrijk van wordt.', 'Eindig met de woorden “en daarom doen we dat nooit meer”.', 'Laat het verhaal opnieuw beginnen.', 'Eindig met een dier dat het beter weet.'
];
// Titels met een woord uit het verhaal zelf, plus een paar die altijd passen.
const VERHAAL_TITEL = [
  w => `De wraak van de ${w}`, w => `Het geheim van de ${w}`, w => `Alles voor de ${w}`, w => `Vaarwel, lieve ${w}`, w => `Een nacht met de ${w}`, w => `Ode aan de ${w}`, w => `De terugkeer van de ${w}`,
  w => `Weg met de ${w}`, w => `Het jaar van de ${w}`, w => `Eerst de ${w}, dan de rest`, w => `Wie redt de ${w}?`, w => `Meer dan alleen de ${w}`
];
const VERHAAL_TITEL_LOS = [
  'Zo is het echt gebeurd', 'Een doodgewone dinsdag', 'Niemand had dit zien aankomen', 'Het had slechter kunnen gaan', 'Vraag niet hoe het kwam', 'Alles liep volgens plan', 'Dit moet onder ons blijven',
  'En toen werd het raar', 'Wat de buren nooit mochten weten', 'Het verhaal zonder plan', 'Te veel koks, te weinig soep', 'Waarom we thuis moesten blijven'
];
const VERHAAL_GEEN = 'vier vijf zes zeven acht tien elf twaalf honderd ander gouden zilveren houten stenen papieren wollen open eigen dronken gebroken verloren gestolen verborgen vergeten hele'.split(' ');

const VERHAAL_MAX = 200;
const verhaalLeeg = s => !/[\p{L}\p{N}]/u.test(s || '');
// Hoofdletter vooraan en een punt achteraan, zodat alles samen als één tekst leest. Ook “’t Was” en “IJs”.
const verhaalNet = s => {
  s = s.trim().replace(/\s+/g, ' ').replace(/^(['’‘][stkn] |[^\p{L}\p{N}]*)(ij|\p{L})/iu, (_, a, b) => a + b.toUpperCase());
  return /[.!?…][^\p{L}\p{N}]*$/u.test(s) ? s : /["”'’)]$/.test(s) ? s + '.' : s.replace(/[\s,;:-]+$/, '') + '.';
};
const verhaalAantal = r => S.players.length * r.laps;
const verhaalSchrijver = r => S.players[(r.start + r.turn) % S.players.length];
const verhaalLaatste = r => r.turn + 1 === verhaalAantal(r);
const verhaalTaak = r => { r.task = !r.tasks ? '' : fresh(verhaalLaatste(r) ? VERHAAL_SLOT : VERHAAL_TAAK); };
const verhaalZinnen = r => [r.open, ...r.lines.map(l => l.text)];
function verhaalTitels(r) {
  // Zonder (?<!...): dat kennen iPhones van voor iOS 16.4 niet, en dan laadt dit hele bestand niet.
  // Na “de” staat een zelfstandig naamwoord of een bijvoeglijk naamwoord op -e; dat laatste valt weg.
  const words = [...new Set([...verhaalZinnen(r).join(' ').matchAll(/(?:^|[^\p{L}])de (\p{Ll}{3,14})(?![\p{L}-])/giu)].map(m => m[1]))].filter(w => !w.endsWith('e') && !VERHAAL_GEEN.includes(w));
  const n = S.players.length, old = r.titles || [], some = shuffle(words), forms = shuffle(VERHAAL_TITEL);
  const own = some.slice(0, 2).map((w, i) => forms[i](w));
  const loose = shuffle([...VERHAAL_TITEL_LOS, `${verhaalZinnen(r).length} zinnen te ver`, `${n} schrijvers, geen enkel plan`]).filter(t => !old.includes(t));
  return [...own, ...loose].slice(0, 3);
}
const verhaalLetters = s => `--q:${(1.15 / Math.sqrt(Math.max(14, s.length))).toFixed(4)};--n:${longest(s)}`;
const verhaalNamen = r => esc(list([...new Set(r.lines.map(l => l.name))]));

GAMES.push({
  id: 'verhaal', group: 'maken', name: 'Verhaal in stukjes', min: 3, time: '10 tot 20 minuten',
  pitch: 'Schrijf om beurt een zin. Je ziet alleen de vorige.',
  steps: [
    ['Begin met een openingszin', 'De app geeft een eerste zin, of jullie schrijven er zelf een. Lees die samen hardop.'],
    ['Schrijf één zin', 'Geef de gsm door. Je ziet alleen de zin van de vorige speler en schrijft er in het geheim één bij. Soms zit er een opdracht bij, zoals “Er moet een dier in voorkomen”.'],
    ['De laatste maakt het af', 'De laatste schrijver krijgt te zien dat het de slotzin wordt, en moet er dus een einde aan breien.'],
    ['Lees het voor', 'Eén speler leest het hele verhaal voor, zin voor zin. Daarna kiezen jullie een titel en zie je wie wat schreef.']
  ],
  points: 'Er is geen winnaar. Hoe ernstiger je het voorleest, hoe grappiger het wordt.',
  defaults: { laps: 2, tasks: true },
  options() {
    const n = S.players.length, l = opt().laps, keep = S.keep.verhaal || [];
    return choice('Hoeveel zinnen per speler?', 'laps', [[1], [2], [3], [4]], `Met ${n} spelers worden dat ${n * l} zinnen.`)
      + choice('Opdracht bij elke zin?', 'tasks', [[true, 'Ja'], [false, 'Nee']], 'Een kleine opdracht maakt het verhaal gekker en helpt als je geen idee hebt.')
      + (keep.length ? `<section><h2>Eerdere verhalen</h2><ul class="verhaal-bundel">${keep.map((s, i) => `<li><button data-a="reread" data-v="${i}">${esc(s.title)}</button></li>`).join('')}</ul>${link('burn', 'Verhalen wissen')}</section>` : '');
  },
  hide: { write: 'turn' },
  start() {
    S.round = { turn: 0, step: 0, start: rnd(S.players.length), laps: opt().laps, tasks: opt().tasks, open: fresh(VERHAAL_OPEN), own: false, lines: [], draft: [], task: '', swapped: false };
    S.screen = 'opening';
  },
  views: {
    opening() {
      const r = S.round;
      return r.own ? `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Schrijf de eerste zin</h1><p>Verzin samen hoe het verhaal begint. Iedereen mag deze zin zien.</p>
<div class="write verhaal-schrijf"><textarea id="w-0" data-w="0" maxlength="${VERHAAL_MAX}" aria-label="De eerste zin" placeholder="Op een dag…" enterkeyhint="done">${esc(r.draft[0] || '')}</textarea><p class="verhaal-rest" aria-live="polite"></p></div><p class="verhaal-links">${link('own', 'Neem een zin van de app')}</p></div></div>
${dock(go('begin', 'Begin het verhaal'), LEAVE)}`
        : `<div class="stage verhaal-lees"><div class="in"><p>Zo begint jullie verhaal. Lees het hardop.</p><h1 class="verhaal-zin" style="${verhaalLetters(r.open)}" tabindex="-1">${esc(r.open)}</h1><p class="verhaal-links">${link('reopen', 'Andere zin') + link('own', 'Zelf schrijven')}</p></div></div>
${dock(go('begin', 'Begin het verhaal'), LEAVE)}`;
    },
    turn() {
      const r = S.round, last = verhaalLaatste(r);
      return passTo(verhaalSchrijver(r), 'Geef de gsm aan', 'write', verhaalLeeg(r.draft[0]) ? 'Toon de vorige zin' : 'Schrijf verder', `<p>${last ? 'Jij schrijft de allerlaatste zin.' : `Zin ${r.turn + 1} van ${verhaalAantal(r)}. De anderen kijken niet mee.`}</p>`);
    },
    write() {
      const r = S.round, last = verhaalLaatste(r);
      return `<div class="stage" style="flex:1"><div class="in"><h1 class="verhaal-kop" tabindex="-1">${last ? 'Schrijf de slotzin' : 'Schrijf de volgende zin'}</h1>
<div class="verhaal-vorig"><small>${r.turn ? 'Alleen jij ziet de vorige zin' : 'Zo begint het verhaal'}</small><p>${esc(verhaalZinnen(r).at(-1))}</p></div>
<div class="write verhaal-schrijf">${r.task ? `<p class="verhaal-taak"><b>${last ? 'Slotopdracht' : 'Opdracht'}</b> ${r.task}</p>` : last ? '<p class="verhaal-taak"><b>Let op</b> Hierna is het verhaal afgelopen. Maak er een einde aan.</p>' : ''}
<textarea id="w-0" data-w="0" maxlength="${VERHAAL_MAX}" aria-label="${last ? 'De slotzin' : 'Jouw zin'}" placeholder="${last ? 'En zo…' : 'En toen…'}" enterkeyhint="done">${esc(r.draft[0] || '')}</textarea><p class="verhaal-rest" aria-live="polite"></p></div></div></div>
${dock(go('submit', 'Klaar, verberg mijn zin'), r.task && !r.swapped ? link('swap', 'Andere opdracht') : '')}`;
    },
    ready() {
      const p = byId(S.round.reader);
      return `<div class="stage solo"><div class="in"><p>Het verhaal is af.</p><h1 class="fit" style="--n:${longest(nameOf(p))}" tabindex="-1">${esc(nameOf(p))} <small>leest voor</small></h1><p>Zet je beste vertelstem op en lees traag, zin voor zin.</p>${fig(p)}</div></div>
${dock(go('read', 'Begin te lezen'), link('reader', 'Iemand anders') + LEAVE)}`;
    },
    read() {
      const r = S.round, all = verhaalZinnen(r), s = all[r.step], end = r.step + 1 === all.length;
      return `<div class="stage verhaal-lees"><div class="in"><p>${end ? 'En de slotzin' : r.step ? `Zin ${r.step + 1} van ${all.length}` : 'Het begin'}</p><h1 class="verhaal-zin" style="${verhaalLetters(s)}" tabindex="-1">${esc(s)}</h1></div></div>
${dock(go('forth', end ? 'Kies een titel' : 'Volgende zin'), r.step ? link('back', 'Vorige zin') + (end ? '' : link('skip', 'Overslaan')) : link('skip', 'Overslaan'))}`;
    },
    title() {
      const r = S.round, own = !verhaalLeeg(r.draft[0]);
      return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Hoe heet dit verhaal?</h1><ul class="hints verhaal-titels">${r.titles.map((t, i) => `<li><button data-a="mark" data-v="${i}" aria-pressed="${!own && r.pick === i}">${esc(t)}</button></li>`).join('')}</ul>
<div class="write"><input id="w-0" data-w="0" value="${esc(r.draft[0] || '')}" aria-label="Eigen titel" placeholder="Of typ zelf een titel" maxlength="60" autocomplete="off" enterkeyhint="done"></div></div></div>
${dock(go('print', 'Toon het hele verhaal'), link('retitle', 'Andere titels'))}`;
    },
    page() {
      const r = S.round, all = verhaalZinnen(r), parts = [];
      for (let i = 0; i < all.length; i += 4) parts.push(all.slice(i, i + 4));
      if (parts.length > 1 && parts.at(-1).length === 1) parts.at(-2).push(...parts.pop());
      return `<div class="stage"><div class="in"><h1 class="verhaal-titel" style="--n:${longest(r.title)}" tabindex="-1">${esc(r.title)}</h1><p>Een verhaal van ${verhaalNamen(r)}</p></div></div>
<div class="body"><div class="in verhaal-blad">${parts.map(p => `<p>${esc(p.join(' '))}</p>`).join('')}<p class="verhaal-einde">Einde</p></div></div>
${dock(go('credits', 'Wie schreef wat?'), r.old ? link('home', 'Terug') : LEAVE)}`;
    },
    who() {
      const r = S.round;
      return `<div class="stage"><div class="in"><h1 tabindex="-1">Wie schreef wat?</h1><p>${esc(r.title)}</p></div></div>
<div class="body"><div class="in"><ol class="rows verhaal-wie">${r.lines.map(l => `<li>${fig({ id: l.id })}<div><b>${esc(l.name)}</b><p>${esc(l.text)}</p>${l.task ? `<small>Opdracht: ${l.task}</small>` : ''}</div></li>`).join('')}</ol></div></div>
${dock(go('start', 'Nog een keer'), link('print', 'Lees opnieuw') + link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    reopen() { S.round.open = fresh(VERHAAL_OPEN); },
    own() { S.round.own = !S.round.own; S.round.step++; },
    begin() {
      const r = S.round;
      if (r.own) {
        if (verhaalLeeg(r.draft[0])) return tell('Nog geen zin', 'Schrijf eerst hoe het verhaal begint.');
        r.open = verhaalNet(r.draft[0]);
      }
      r.draft = []; r.step = 0; verhaalTaak(r); S.screen = 'turn';
    },
    write() { S.screen = 'write'; },
    swap() { verhaalTaak(S.round); S.round.swapped = true; lock(400); }, // de hoofdknop schuift naar deze plek
    submit() {
      const r = S.round, p = verhaalSchrijver(r);
      if (verhaalLeeg(r.draft[0])) return tell('Nog geen zin', 'Schrijf één zin die past bij de vorige. Het mag zo gek als je wilt.');
      r.lines.push({ id: p.id, name: nameOf(p), text: verhaalNet(r.draft[0]), task: r.task });
      r.draft = []; r.swapped = false;
      if (++r.turn < verhaalAantal(r)) { verhaalTaak(r); S.screen = 'turn'; return; }
      r.turn = 0; r.task = ''; r.reader = S.players[rnd(S.players.length)].id; S.screen = 'ready';
    },
    reader() { const r = S.round, o = S.players.filter(p => p.id !== r.reader); r.reader = o[rnd(o.length)].id; r.turn++; },
    read() { S.round.step = 0; S.screen = 'read'; },
    back() { if (S.round.step) S.round.step--; },
    forth() { const r = S.round; if (r.step + 1 < verhaalZinnen(r).length) r.step++; else this.skip(); },
    skip() { const r = S.round; r.titles = verhaalTitels(r); r.pick = 0; r.draft = []; S.screen = 'title'; },
    mark(v) { S.round.pick = +v; S.round.draft = []; },
    retitle() { const r = S.round; r.titles = verhaalTitels(r); r.pick = 0; r.draft = []; },
    print() {
      const r = S.round;
      if (S.screen === 'title') {
        r.title = verhaalLeeg(r.draft[0]) ? r.titles[r.pick] : r.draft[0].trim().replace(/\s+/g, ' ');
        S.keep.verhaal = [{ title: r.title, open: r.open, lines: r.lines }, ...(S.keep.verhaal || [])].slice(0, 8);
      }
      S.screen = 'page';
    },
    credits() { S.screen = 'who'; },
    reread(v) { S.round = { ...S.keep.verhaal[v], old: true, turn: 0, step: 0, draft: [] }; S.screen = 'page'; },
    burn() { ask('Verhalen wissen?', 'Alle eerdere verhalen verdwijnen van deze gsm.', 'Wissen', () => { delete S.keep.verhaal; render(); }); }
  }
});

// Een zin is één regel: Enter sluit het toetsenbord. Bijna vol? Dan telt de app af.
app.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.matches('.verhaal-schrijf textarea')) { e.preventDefault(); e.target.blur(); } });
app.addEventListener('input', e => {
  if (e.target.matches('.verhaal-schrijf textarea')) {
    const left = VERHAAL_MAX - e.target.value.length;
    e.target.nextElementSibling.textContent = left > 30 ? '' : left ? `Nog ${left} ${left > 1 ? 'tekens' : 'teken'}` : 'Het blaadje is vol.';
  } else if (S.game === 'verhaal' && S.screen === 'title') app.querySelectorAll('.verhaal-titels button').forEach((b, i) => b.setAttribute('aria-pressed', verhaalLeeg(e.target.value) && S.round.pick === i));
});
