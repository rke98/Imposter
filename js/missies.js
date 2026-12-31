// Geheime missies: loopt de hele avond mee, ook terwijl jullie iets anders spelen.
// Daarom staan de missies in S.keep.missies en niet in S.round, dat bij elk ander spel vervalt.
ART.missies = shape('M22 34 78 28 88 44 176 38 184 176 30 186z', K, 'transform="translate(5 6)"') + shape('M22 34 78 28 88 44 176 38 184 176 30 186z', '#ffd21f') + shape('M176 38 184 176 150 178 140 40z', '#e0ae00')
  + shape('M46 60 146 52 152 150 52 158z', '#fff') + shape('M62 72 112 68 116 128 66 132z', '#ffe3c2') + shape('M60 66 84 56 112 60 116 82 104 76 74 80 62 90z', K) + shape('M64 92 88 90 86 104 70 106zM92 90 115 88 112 102 96 103z', K) + shape('M86 90 94 90 94 94 86 94z', K) + shape('M80 116 100 113 98 119 82 121z', K)
  + shape('M122 72 142 70 142 78 122 80zM123 88 143 86 144 94 123 96zM62 140 142 133 143 141 63 148z', K)
  + '<g transform="rotate(-14 130 150)">' + shape('M84 134 182 134 182 172 84 172z', '#e3122c') + shape('M91 141 175 141 175 165 91 165z', '#fff') + shape('M99 147 167 147 167 159 99 159z', '#e3122c') + '</g>';

// Eén missie per regel: m = makkelijk (1 punt), l = lastig (2 punten). X wordt een gelote medespeler.
const MISSIES = `
m Laat iemand een drankje voor je inschenken.
m Krijg een compliment over je uiterlijk, zonder erom te vissen.
m Laat X over een ex beginnen.
m Laat X hardop lachen met iets dat helemaal niet grappig is.
m Begin drie keer over je hypotheek of je huur.
m Zeg drie keer “dat doet me denken aan mijn tijd in de gevangenis”.
m Laat iemand toegeven dat die iemand hier ooit irritant vond.
m Laat X vertellen over een slechte date.
m Kom te weten wat X verdient, of toch ongeveer.
m Laat iemand zijn of haar laatste zoekopdracht voorlezen.
m Ruil van plaats met X zonder te zeggen waarom.
m Laat iemand klagen over de schoonfamilie.
m Noem X drie keer “chef”.
m Laat iemand een schuine mop vertellen.
m Laat iemand opzoeken of iets waar is.
m Laat X toegeven dat die ongelijk had.
m Klink met iedereen, één voor één, en hou telkens te lang oogcontact.
m Laat X vertellen over de ergste kater ooit.
m Geef iemand een compliment dat eigenlijk een belediging is, en krijg een dankjewel.
m Laat iemand een collega nadoen.
m Zeg vijf keer “juridisch gezien” in een gesprek.
m Fluister X iets in het oor waar niemand anders het fijne van krijgt.
m Laat X zeggen welke bekende persoon die aantrekkelijk vindt.
m Laat iemand je een slechte serie aanraden, en verdedig ze.
m Vertel een volledig verzonnen roddel, en laat iemand knikken.
m Laat X een geheim toegeven, hoe klein ook.
m Kom te weten hoe de eerste kus van X verliep.
m Laat iemand “dat blijft tussen ons” zeggen.
m Raak vijf keer de arm van X aan tijdens een gesprek.
m Laat iemand opscheppen over werk.
m Zorg dat twee anderen het oneens raken over geld.
m Laat X hardop zeggen hoeveel die drinkt per week.
m Verstop iets van X op een plaats waar die het vanavond nog vindt.
m Gebruik vier keer het woord “sensueel”.
m Laat iemand over politiek beginnen. Jij zegt niets.
m Laat X je iets uitleggen dat je allang weet.
m Laat iemand zeggen dat je er moe uitziet.
m Laat iemand zeggen dat je gelijk hebt.
m Zit een tijdje in precies dezelfde houding als X.
m Laat iemand een plan maken om samen op reis te gaan.
l Laat drie mensen tegelijk zwijgen, minstens vijf tellen lang.
l Laat iemand opstaan en een paar danspassen doen.
l Laat X een kledingstuk uitdoen. Een schoen of een trui is genoeg.
l Laat iemand een liedje zingen, minstens één hele regel.
l Overtuig iemand van iets dat helemaal niet waar is. Biecht het op bij de onthulling.
l Laat twee anderen kibbelen over wie van hen het beste lief is, of was.
l Laat X “sorry” zeggen, tegen wie dan ook.
l Laat X vertellen over de meest gênante keer in bed.
l Laat iemand een ex een cijfer geven.
l Laat X een gebaar van jou overnemen zonder dat X het merkt.
l Laat iedereen op hetzelfde moment naar dezelfde plek kijken.
l Laat iemand vuile taal spreken in een vreemde taal.
l Laat X je iets opbiechten dat nog niemand hier weet. Wat precies, hou je voor jezelf.
l Leen iets duurs van iemand, en geef het pas bij de onthulling terug.
l Laat X een hand op jouw schouder leggen.
l Laat X een oude foto op de gsm tonen.
l Krijg een applausje van minstens twee mensen.
l Laat iemand toegeven ooit iets gestolen te hebben.
l Laat X raden hoeveel bedpartners een ander had.
l Laat iemand een kledingstuk van een ander passen.
l Laat X drie keer na elkaar “ja” antwoorden op jouw vragen.
l Laat iemand een datingprofiel tonen of voorlezen, van vroeger of nu.
l Laat X vragen of alles wel goed gaat met jou.
l Laat iemand de telefoon opnemen of iemand bellen waar jij op aandrong.
l Laat een ander een toost uitbrengen op jou.
l Laat iemand toegeven wie hier volgens hem of haar het vaakst liegt.
l Laat X over de dood beginnen.
l Laat twee mensen tegelijk hetzelfde woord zeggen.
l Laat iemand een kreun, gil of oerkreet nadoen.
l Laat X iemand hier een cijfer op tien geven, voor wat dan ook.
l Laat iemand armworstelen, met jou of met een ander.
l Laat X het woord “scheiden” zeggen.
l Laat X zich verantwoorden voor iets dat nooit gebeurd is.
l Krijg X zover dat die iets voor jou gaat halen, twee keer.
l Vertel een verhaal dat nergens naartoe gaat, tot iemand “en toen?” vraagt.
l Laat iemand een vriendschap uit het verleden afkraken.
m Laat X iets vertellen over een buur die niet deugt.
m Laat iemand “eerlijk gezegd” zeggen.
m Laat X je drankje proeven.
m Laat iemand een pijnlijke stilte opvullen die jij veroorzaakt.
m Vraag aan drie mensen of ze ooit gearresteerd zijn.
m Laat iemand een moordzaak of true crime samenvatten.
m Laat X zeggen welke klus die nog nooit gedaan heeft in het huishouden.
m Prijs X de hemel in voor iets heel gewoons, tot iemand het raar vindt.
m Laat iemand een beroemdheid beledigen.
m Laat twee mensen hun leeftijd zeggen.
m Laat iemand iets zeggen over jouw drankgebruik.
m Laat X uitleggen wat die zou doen met een miljoen.
m Vertel iemand een geheim dat je ter plekke verzint.
m Laat iemand zeggen wie hier de beste moordenaar zou zijn.
m Laat X klagen over een pijntje of een kwaal.
m Verdedig een mening waar je het helemaal niet mee eens bent, tot iemand toegeeft.
m Laat iemand “vroeger was alles beter” zeggen, of iets dat erop lijkt.
m Laat iemand twee keer hetzelfde verhaal vertellen.
m Noem iemand de hele avond een keer of vier bij de verkeerde voornaam.
m Laat X je iets lenen: een pen, een aansteker, een oplader, wat dan ook.
l Laat X een belofte doen tegenover jou, met een hand erop.
l Laat iemand op een stoel of een bank gaan staan.
l Laat X iemand hier hardop verdedigen.
l Laat iemand jou beschuldigen van iets wat je niet deed.
l Laat X fluisteren zonder dat jij erom vraagt.
l Laat iemand hardop een bericht voorlezen van een familielid.
l Laat X vertellen over de laatste keer dat die huilde.
l Laat twee mensen van plaats ruilen zonder dat ze weten dat jij erachter zit.
l Laat iemand bekennen ooit vreemdgegaan te zijn, of het bijna gedaan te hebben.
l Laat X een complottheorie uitleggen.
l Laat iemand een wapen vastpakken. Een keukenmes of een paraplu telt.
l Laat X zeggen wie hier het slechtst gekleed is.
l Laat iemand je haar aanraken.
l Laat iemand een accent nadoen.
l Laat X en iemand anders tegelijk van hun drank drinken, drie keer na elkaar.
l Laat iemand een som uit het hoofd maken en zich vergissen.
l Laat X “ik geef het toe” zeggen.
l Laat iemand beschrijven hoe die later begraven wil worden.
l Krijg iemand zover dat die jou een geheim over X vertelt.
l Laat iemand je alibi bevestigen voor iets dat nooit gebeurd is.
`.trim().split('\n').map(l => ({ lastig: l[0] === 'l', tekst: l.slice(2) }));

const missieNu = () => S.keep.missies; // { spelers: [{ id, name }], lijst: { id: [{ tekst, lastig }] }, sinds } of niets
const missiePunt = m => m.lastig ? 2 : 1;
const missieSoort = m => m.lastig ? 'Lastig, 2 punten' : 'Makkelijk, 1 punt';
// X is telkens iemand anders dan de speler zelf. Op dezelfde avond komt geen missie twee keer voor.
function missieTrek(r, id, lastig) {
  const vrij = MISSIES.filter(m => !r.gehad.includes(m.tekst)), soort = vrij.filter(m => m.lastig === lastig);
  const m = fresh(soort.length ? soort : vrij, o => o.tekst), ander = r.spelers.filter(p => p.id !== id);
  r.gehad.push(m.tekst);
  return { tekst: m.tekst.replace(/\bX\b/g, () => (r.x ??= {})[m.tekst] ??= ander[rnd(ander.length)].name), lastig: m.lastig };
}
const missieWie = r => r.spelers[r.turn];
const missieRij = (r, id) => r.lijst[id].map((m, i) => ({ ...m, i, uit: r.uit?.[id]?.[i] }));
// Elke speler mag één keer op de avond iemand betrappen.
const missieJagers = (r, id, i) => r.spelers.filter(p => p.id !== id && !Object.entries(r.uit).some(([k, l]) => l.some((u, j) => u?.door === p.id && !(+k === id && j === i))));
const missieKlaar = u => u && (u.wat !== 'betrapt' || u.door);
function missieStand(r) {
  const n = Object.fromEntries(r.spelers.map(p => [p.id, 0]));
  for (const p of r.spelers) for (const m of missieRij(r, p.id)) { if (m.uit.wat === 'gelukt') n[p.id] += missiePunt(m); if (m.uit.wat === 'betrapt') n[m.uit.door]++; }
  return n;
}

GAMES.push({
  id: 'missies', group: 'beleven', name: 'Geheime missies', min: 4, time: 'de hele avond',
  pitch: 'Voer je missie uit zonder dat iemand het merkt.',
  steps: [
    ['Krijg je missies', 'De gsm gaat één keer rond. Iedereen leest in het geheim wat die vanavond moet doen, bijvoorbeeld “Laat iemand toegeven ooit iets gestolen te hebben”.'],
    ['Leg de gsm weg', 'Eet, praat of speel intussen een ander spel uit de app. Voer je missies uit wanneer het jou uitkomt. Zeg nooit dat het een missie is.'],
    ['Betrap elkaar', 'Verdenk je iemand? Roep “Betrapt!” en zeg wat volgens jou de missie is. Klopt het, dan is die missie mislukt. Je mag dit maar één keer op de hele avond doen, juist of fout.'],
    ['Onthul alles', 'Op het einde van de avond pakken jullie de gsm er weer bij. Iedereen leest de eigen missies voor en vertelt wat er gelukt is.']
  ],
  points: 'Een makkelijke missie is 1 punt, een lastige 2. Wie iemand betrapt, krijgt 1 punt. Wees eerlijk, ook als je betrapt bent.',
  defaults: { n: 2, soort: 'mix' },
  options: () => choice('Hoeveel missies per speler?', 'n', [[1], [2], [3]], 'Voor een hele avond is 2 goed. Duurt het maar een uurtje, kies dan 1.')
    + choice('Hoe moeilijk?', 'soort', [['m', 'Makkelijk'], ['mix', 'Door elkaar'], ['l', 'Lastig']]),
  // Balk op het hoofdscherm zolang de missies lopen
  banner: () => missieNu() ? ['Geheime missies lopen', 'Bekijk je missies of onthul alles'] : null,
  start() {
    const spelers = S.players.map(p => ({ id: p.id, name: nameOf(p) })), { n, soort } = opt();
    const r = S.round = { turn: 0, step: 0, spelers, gehad: [], lijst: {}, geruild: [] };
    for (const p of spelers) { const draai = rnd(2); r.lijst[p.id] = Array.from({ length: n }, (_, i) => missieTrek(r, p.id, soort === 'mix' ? (i + draai) % 2 === 1 : soort === 'l')); }
    S.screen = 'pass';
  },
  views: {
    // Lopen er missies, dan komt je hier terecht in plaats van op de startpagina.
    intro() {
      const m = missieNu();
      if (!m) return VIEW.intro();
      return `<div class="stage"><div class="in"><button class="link back" data-a="menu">‹ ${partOf(game()).name}</button><h1 tabindex="-1">De missies lopen</h1><p>Leg de gsm weg en doe alsof er niets aan de hand is. Of speel intussen iets anders: de missies blijven bewaard.</p>
<div class="duo small">${m.spelers.map(p => fig(p)).join('')}</div></div></div>
<div class="body"><div class="in"><section><h2>Iemand verdacht?</h2><p>Roep “Betrapt!” en zeg wat de missie is. Je hebt maar één kans op de hele avond. Onthoud wie wie betrapte: dat vraagt de app op het einde.</p></section>
<section><h2>Missie vergeten?</h2><div class="opts"><button class="opt" data-a="vergeten">Bekijk mijn missies opnieuw</button></div></section>
<section>${link('schrap', 'Missies wissen zonder te onthullen')}</section></div></div>
${dock(go('top', 'Speel intussen iets anders'), link('onthul', 'De avond is voorbij: onthul alles'))}`;
    },
    pass: () => passTo(missieWie(S.round), 'Geef de gsm aan', 'show', S.round.kijk ? 'Toon mijn missies' : 'Toon mijn geheime missies', '<p>De anderen kijken niet mee.</p>').replace(LEAVE, S.round.kijk ? link('home', 'Terug') : LEAVE),
    card() {
      const r = S.round, p = missieWie(r), l = r.lijst[p.id], laatst = r.turn + 1 === r.spelers.length;
      return `<div class="stage" style="flex:1"><div class="in"><p>Alleen voor ${esc(p.name)}</p><h1 class="mis-kop" tabindex="-1">${l.length > 1 ? 'Jouw missies' : 'Jouw missie'}</h1>
<ul class="mis-lijst">${l.map((m, i) => `<li><b>${esc(m.tekst)}</b><small>${missieSoort(m)}</small>${r.kijk || r.geruild.includes(p.id + ':' + i) ? '' : `<button class="link" data-a="ruil" data-v="${i}">Geef me een andere</button>`}</li>`).join('')}</ul>
<p class="note">Onthoud ${l.length > 1 ? 'ze' : 'hem'} goed. Je mag later nog eens kijken.</p></div></div>${dock(go('hide', r.kijk ? 'Verberg' : laatst ? 'Verberg: iedereen is klaar' : 'Verberg en geef door'))}`;
    },
    klaar: () => `<div class="stage solo"><div class="in"><h1 tabindex="-1">De missies zijn begonnen</h1><p>Vanaf nu is iedereen verdacht. Leg de gsm weg, of kies een spel om intussen te spelen. Op het hoofdscherm vind je de missies terug.</p>${crowd()}</div></div>${dock(go('top', 'Naar het hoofdscherm'))}`,
    kies: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Wie wil er kijken?</h1><p>Duid jezelf aan en neem de gsm even apart.</p>${pickList(S.round.spelers, [])}</div></div>${dock(go('home', 'Terug'))}`,
    uitslag() {
      const r = S.round, p = missieWie(r), l = missieRij(r, p.id), klaar = l.every(m => missieKlaar(m.uit)), laatst = r.turn + 1 === r.spelers.length;
      return `<div class="stage"><div class="in"><p>Speler ${r.turn + 1} van ${r.spelers.length}</p><h1 class="fit" style="--n:${Math.max(8, longest(p.name))}" tabindex="-1">${esc(p.name)}</h1><p>Lees hardop voor en vertel wat er gebeurd is.</p></div></div>
<div class="body"><div class="in">${l.map(m => {
        const u = m.uit, jagers = missieJagers(r, p.id, m.i);
        return `<section><p class="mis-tekst">${esc(m.tekst)}</p><p class="note">${missieSoort(m)}</p><div class="opts">${[['gelukt', 'Gelukt'], ['betrapt', 'Betrapt'], ['mislukt', 'Niet gelukt']].filter(([k]) => k !== 'betrapt' || jagers.length).map(([k, t]) => press('mark', m.i + ':' + k, u?.wat === k, t)).join('')}</div>
${u?.wat === 'betrapt' ? `<p class="mis-door"><b>Door wie?</b></p><div class="opts">${jagers.map(j => press('door', m.i + ':' + j.id, u.door === j.id, j.name)).join('')}</div>` : ''}</section>`;
      }).join('')}</div></div>
${dock(go('volgende', !klaar ? 'Kies eerst wat er gebeurde' : laatst ? 'Naar de einduitslag' : `Nu ${esc(r.spelers[r.turn + 1].name)}`, !klaar), (r.turn ? link('vorige', 'Vorige') : '') + link('stop', 'Later verder'))}`;
    },
    final() {
      const r = S.round, n = missieStand(r), all = [...r.spelers].sort((a, b) => n[b.id] - n[a.id]), top = all.filter(p => n[p.id] === n[all[0].id]), nul = !n[all[0].id];
      const tel = (p, wat) => missieRij(r, p.id).filter(m => m.uit.wat === wat).length, ving = p => r.spelers.some(q => missieRij(r, q.id).some(m => m.uit.door === p.id));
      const kop = nul ? 'Geen enkele geheim agent' : top.length > 3 ? `${top.length} meesterspionnen` : `${esc(list(top.map(p => p.name)))} ${top.length > 1 ? 'zijn de beste agenten' : 'is de beste agent'}`;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${kop}</h1>${feest(`<div class="duo ${top.length > 2 ? 'small' : ''}">${top.slice(0, 8).map(p => fig(p)).join('')}</div>`)}</div></div>
<div class="body"><div class="in"><section><h2>De stand</h2><ol class="rows">${all.map(p => `<li>${fig(p)}<b>${esc(p.name)}<small>${tel(p, 'gelukt')} van ${r.lijst[p.id].length} gelukt${ving(p) ? ', betrapte iemand' : ''}</small></b><span class="num">${n[p.id]}</span></li>`).join('')}</ol></section>
<section><h2>Alle missies</h2><ul class="mis-log">${r.spelers.flatMap(p => missieRij(r, p.id).map(m => `<li><b>${esc(m.tekst)}</b><small>${esc(p.name)}: ${m.uit.wat === 'betrapt' ? `betrapt door ${esc(r.spelers.find(q => q.id === m.uit.door).name)}` : m.uit.wat === 'gelukt' ? 'gelukt' : 'niet gelukt'}</small></li>`)).join('')}</ul></section></div></div>
${dock(go('start', 'Nieuwe missies'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    show() { S.screen = 'card'; },
    ruil(v) {
      const r = S.round, id = missieWie(r).id;
      r.lijst[id][v] = missieTrek(r, id, r.lijst[id][v].lastig); r.geruild.push(id + ':' + v); lock(300);
    },
    hide() {
      const r = S.round;
      if (r.kijk) return leave();
      if (++r.turn < r.spelers.length) { S.screen = 'pass'; return; }
      S.keep.missies = { spelers: r.spelers, lijst: r.lijst };
      S.round = { turn: 0, step: 0 }; S.screen = 'klaar';
    },
    top() { leave(); DO.top(); },
    vergeten() { S.round = { ...missieNu(), turn: 0, step: 0, kijk: true }; S.screen = 'kies'; },
    pick(v) { const r = S.round; r.turn = r.spelers.findIndex(p => p.id === +v); S.screen = 'pass'; },
    schrap() { ask('Missies wissen?', 'Niemand krijgt nog te horen wat de anderen moesten doen.', 'Wissen', () => { delete S.keep.missies; leave(); render(); }); },
    onthul() { ask('Alles onthullen?', 'Is iedereen erbij? Daarna zijn alle missies voorbij.', 'Onthullen', () => { const m = missieNu(); S.round = { ...m, turn: 0, step: 0, uit: m.uit || Object.fromEntries(m.spelers.map(p => [p.id, []])) }; S.screen = 'uitslag'; render(); }); },
    mark(v) { const r = S.round, [i, wat] = v.split(':'); r.uit[missieWie(r).id][i] = { wat }; },
    door(v) { const r = S.round, [i, id] = v.split(':'); r.uit[missieWie(r).id][i].door = +id; },
    vorige() { S.round.turn--; },
    volgende() { const r = S.round; if (r.turn + 1 < r.spelers.length) { r.turn++; return; } delete S.keep.missies; geluid('winst'); S.screen = 'final'; },
    // Tijdens het onthullen gaat er niets verloren: wat al aangeduid is, blijft bewaard.
    stop() {
      const r = S.round;
      if (S.screen === 'uitslag') { missieNu().uit = r.uit; return leave(); }
      if (r.kijk || S.screen === 'klaar') return leave();
      DO.stop();
    }
  }
});
