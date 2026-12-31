// Anonieme briefjes (id compliment): iedereen schrijft in het geheim lof of een steek, zonder naam. Op het einde lees je alles voor.
ART.compliment = shape('M14 104 96 40 190 98 184 204 20 204z', K, 'transform="translate(5 4)"') + shape('M14 104 96 40 190 98 184 204 20 204z', '#d8d2cc') + shape('M36 24 158 14 166 150 44 160z', K, 'transform="translate(5 4)"') + shape('M36 24 158 14 166 150 44 160z', '#ffd21f') + shape('M122 17 158 14 166 150 130 153z', '#e0ae00')
  + shape('M98 122 56 84 50 58 66 40 88 42 98 58 108 38 132 34 148 52 146 78z', '#e3122c') + shape('M98 122 98 58 108 38 132 34 148 52 146 78z', '#a50a20') + shape('M62 62 72 50 82 52 72 74z', '#fff')
  + shape('M14 104 102 158 190 98 184 204 20 204z', '#fff') + shape('M190 98 184 204 100 204 102 158z', '#e9e4df') + shape('M14 104 102 158 190 98 190 106 102 170 14 113z', K) + shape('M20 204 78 148 86 153 32 204zM184 204 124 146 116 151 172 204z', K, 'opacity=".16"');

const COMP_ZIN = {
  lof: ['Je bent op je best wanneer', 'Van jou heb ik geleerd dat', 'Ik vergeet nooit die keer dat', 'Zonder jou zou deze groep', 'Ik ben jaloers op hoe jij', 'Ik zeg het nooit, maar', 'Als het echt misloopt, bel ik jou, want', 'Wat niemand over je weet, is dat',
    'Ik was vroeger bang dat jij', 'Je onderschat jezelf als het gaat over', 'Een avond met jou eindigt altijd', 'Jij bent de enige die mag', 'Mijn eerste indruk van jou was fout, want', 'Ik zou voor jou liegen als', 'Je bent aantrekkelijker dan je denkt als', 'Dank je voor die keer dat',
    'Ik zou je getuige willen zijn, ook als', 'Je hebt meer lef dan ik, want', 'Niemand kan zo goed als jij', 'Wat ik van jou zou stelen, is', 'Je hebt me ooit gered toen', 'Mocht ik ooit een lijk vinden, dan bel ik jou, want', 'Als jij binnenkomt, dan', 'De beste avond met jou was die waarop', 'Je doet alsof het niets is, maar', 'Ik heb het je nooit gezegd, maar ik bewonder'],
  steek: ['Niemand durft het te zeggen, maar', 'Als jij een waarschuwingslabel had, stond er', 'Je bent goed in veel, behalve', 'Ik hou van je, maar stop alsjeblieft met', 'Je denkt dat niemand het merkt, maar', 'Mocht je ooit verdwijnen, dan is het omdat', 'Je ex had gelijk over', 'Jouw autobiografie zou heten:',
    'Je bent het levende bewijs dat', 'Na drie glazen ben jij', 'Ik zou je alles toevertrouwen, behalve', 'Jouw grootste talent is helaas', 'Als jij het zegt, klinkt het altijd alsof', 'Op je begrafenis vertel ik over', 'In een horrorfilm zou jij', 'Je smaak in partners is',
    'Je zou een goede crimineel zijn, als je maar niet', 'De politie zou jou meteen pakken, want', 'Je horoscoop voor morgen:', 'Als jij een drankje was, dan', 'Je zegt dat je luistert, maar', 'Mijn getuigenis tegen jou begint met', 'Jouw datingprofiel vergeet te vermelden dat', 'Je zou de wereld kunnen redden, als je maar', 'Je bent niet lelijk, je bent', 'Het rusthuis gaat spijt krijgen, want jij']
};
// Af: een aantikbare zin is al een heel briefje. Wie wil, maakt hem persoonlijker.
const COMP_KLAAR = {
  lof: [
    'Als jij binnenkomt, wordt het hier meteen interessanter.',
    'Ik zou voor jou liegen onder ede, en ik zou het goed doen.',
    'Jij bent de enige hier aan wie ik mijn wachtwoord zou geven.',
    'Je bent aantrekkelijker dan je zelf doorhebt, en dat maakt het erger.',
    'Jij hebt me ooit door een heel slechte periode getrokken, en je weet het niet eens.',
    'Als mijn huis in brand staat, bel ik eerst jou en dan pas de brandweer.',
    'Je zegt wat anderen alleen maar denken, en daar ben ik jaloers op.',
    'Zonder jou was deze groep al jaren uit elkaar gevallen.',
    'Ik heb meer van jou geleerd dan van al mijn bazen samen.',
    'Jij luistert echt, ook als ik voor de vierde keer hetzelfde vertel.',
    'Je hebt meer lef in je pink dan ik in mijn hele lijf.',
    'Als ik ooit een lijk vind, weet ik dat jij niet te veel vragen stelt.',
    'Ik zou je mijn kinderen, mijn huis en mijn zoekgeschiedenis toevertrouwen.',
    'Wat jij hebt meegemaakt, had mij gebroken. Jij maakt er grappen over.',
    'De beste avonden van mijn leven begonnen allemaal met een berichtje van jou.',
    'Jij kunt als enige zeggen dat ik fout zit zonder dat ik boos word.',
    'Je smaak is beter dan die van ons allemaal samen.',
    'Ik doe alsof ik niet onder de indruk ben van jou, maar dat is gelogen.',
    'Je bent de eerste die ik bel met goed nieuws, en met heel slecht nieuws.',
    'Iedereen hier heeft al eens een beetje verliefd naar jou gekeken.',
    'Je maakt van een begrafenis nog een goede avond.',
    'Jij onthoudt dingen die ik zelf al vergeten was. Dat doet me meer dan ik toon.',
    'Ik vertrouw maar een paar mensen echt, en jij staat bovenaan.',
    'Als ik opnieuw mocht beginnen, had ik je tien jaar vroeger willen kennen.',
    'Je bent eerlijk zonder wreed te zijn. Bijna niemand kan dat.',
    'Met jou in de auto mag de file nog uren duren.',
    'Jij bent slimmer dan je laat merken, en ik heb het gemerkt.',
    'Ik zou je een nier geven. De goede, niet de andere.',
    'Je hebt mij ooit verdedigd toen ik er niet bij was. Dat vergeet ik nooit.',
    'Als iemand jou kwetst, ken ik mensen.'
  ],
  steek: [
    'Jij hebt de uitstraling van iemand die al drie keer is vrijgesproken.',
    'Na twee glazen ben jij een podcast waar niemand op geabonneerd is.',
    'Je bent altijd vijf minuten weg, al sinds ik je ken.',
    'Als domheid pijn deed, hadden wij jou al jaren horen roepen.',
    'Je ex-partners hebben samen een groepschat, en ze lachen veel.',
    'Jij zou bij een overval nog vragen of er korting is.',
    'Je smaak in partners is een noodkreet.',
    'Jij vertelt een verhaal zoals anderen verhuizen: het duurt een dag en er gaat van alles kapot.',
    'In een horrorfilm ga jij als eerste dood, en het publiek is opgelucht.',
    'Je hebt het zelfvertrouwen van iemand die nooit een spiegel nodig had.',
    'Jij bent het bewijs dat je met heel weinig heel ver kunt komen.',
    'Je zou een goede crimineel zijn, als je het niet aan iedereen vertelde.',
    'Bij jou thuis ruikt het naar beslissingen die je nog moet nemen.',
    'Je bent niet lui, je bent gewoon al jaren aan het opladen.',
    'Als jij kookt, telt de rookmelder als kookwekker.',
    'Je danst alsof iemand je probeert te arresteren.',
    'Jij trakteert even vaak als er een paus sterft.',
    'Je profielfoto is van tien jaar en vier kapsels geleden.',
    'Jij wint elke ruzie, omdat niemand nog zin heeft.',
    'Je lacht zo hard om je eigen grappen omdat iemand het moet doen.',
    'Als jij zegt “lang verhaal kort”, weten wij dat het een lang verhaal wordt.',
    'Jouw geheimen zijn veilig bij ons. We luisteren namelijk nooit.',
    'Jij hebt karakter. Niet één goed, maar wel veel verschillende.',
    'De enige die nog in jouw goede voornemens gelooft, is de fitness die je blijft betalen.',
    'Je komt over als iemand die in de supermarkt met de zelfscan ruziemaakt.',
    'Jij bent als een schoonfamilie: we houden van je, op afstand.',
    'Op je begrafenis hou ik het kort. Iemand moet het een keer doen.',
    'Jij krijgt zelfs ruzie met een navigatiesysteem.',
    'Er zijn drie dingen die jij niet kunt: zwijgen, parkeren en tellen.',
    'Jij bent een warm bad waar al iemand in gezeten heeft.'
  ]
};
const compLof = r => r.toon !== 'steek', compZin = r => COMP_ZIN[compLof(r) ? 'lof' : 'steek'], compAf = r => COMP_KLAAR[compLof(r) ? 'lof' : 'steek'];
const compMax = () => Math.min(3, S.players.length - 1), compPer = () => Math.min(opt().per, compMax());
const compPlat = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// Drie hele zinnen die nog niemand gebruikte, en één om zelf af te maken.
const compZinnen = r => {
  const vrij = compAf(r).filter(z => !r.notes.some(n => n.tekst === z) && !r.zin?.includes(z)), begin = compZin(r).filter(z => !r.zin?.includes(z));
  r.zin = [...shuffle(vrij.length < 3 ? compAf(r) : vrij).slice(0, 3), begin[rnd(begin.length)]];
};
const compNu = r => r.rij[0]; // { van, naar: [ids], draft }: wie nu schrijft, en voor wie nog
const compBrief = r => { r.draft = [compNu(r)?.draft || '']; compZinnen(r); };
// Iedereen krijgt er evenveel: in een geloot rondje schrijft elk voor wie zoveel plaatsen verder zit.
function compLoot(per) {
  const kring = shuffle(S.players.map(p => p.id)), n = kring.length, sprong = shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, per);
  return S.players.map(({ id }) => ({ van: id, naar: sprong.map(s => kring[(kring.indexOf(id) + s) % n]) }));
}
function compBegin(rij, voor) {
  const start = rnd(rij.length);
  S.round = { ...S.round, turn: 0, step: 0, voor, rij: rij.map((_, i) => rij[(start + i) % rij.length]), notes: [], over: [], draft: [] };
  compBrief(S.round); S.screen = 'geef';
}
// Alles geschreven: schudden, zodat de volgorde niets verklapt.
function compKlaar(r) {
  r.notes = shuffle(r.notes); r.turn++; r.nr = 0;
  r.lezers = r.voor ? [r.voor] : shuffle(S.players.map(p => p.id).filter(id => r.notes.some(n => n.naar === id)));
  r.lees = r.lezers.shift(); r.terug = false; S.screen = 'klaar';
}
const compVan = (r, id) => r.notes.filter(n => n.naar === id);
const compVolgende = r => { r.turn++; r.nr = 0; r.lees = r.terug ? null : r.lezers.shift() ?? null; S.screen = r.lees ? 'beurt' : 'slot'; };

GAMES.push({
  id: 'compliment', group: 'praten', name: 'Anonieme briefjes', min: 3, time: '10 tot 30 minuten',
  pitch: 'Zeg elkaar anoniem de waarheid. Als lof of als steek.',
  steps: [
    ['Kies wie het krijgt', 'Neem één iemand, bijvoorbeeld wie jarig is, trouwt of vertrekt. Of laat iedereen aan bod komen. Kies ook of jullie lof schrijven of een steek.'],
    ['Schrijf in het geheim', 'De gsm gaat rond. Tik een zin aan die past, of typ er zelf een. Geef dan de gsm door. Je naam komt er nooit bij.'],
    ['Lees voor', 'Is iedereen klaar, dan opent de ontvanger de briefjes en leest ze een voor een hardop voor. De volgorde is geschud.'],
    ['Onderga het', 'Raden wie het schreef mag. Toegeven hoeft niet. Liever niet voorlezen? Dan slaan we die beurt gewoon over.']
  ],
  points: 'Hoe persoonlijker, hoe beter: een echt voorbeeld wint het van een algemene zin. Een steek is raak als de ontvanger zelf het hardst lacht. Laat liggen waar iemand echt pijn van heeft.',
  defaults: { voor: 'een', toon: 'lof', per: 2 },
  options() {
    const o = opt(), m = compMax();
    return choice('Lof of steek?', 'toon', [['lof', 'Eerlijke lof'], ['steek', 'Een steek']], o.toon === 'lof' ? 'Wat je anders nooit hardop zegt.' : 'Een roast. Alleen voor wie ertegen kan.')
      + choice('Voor wie?', 'voor', [['een', 'Eén persoon'], ['allen', 'Iedereen']], o.voor === 'een' ? 'Na Start duid je aan wie de briefjes krijgt. Alle anderen schrijven.' : 'Iedereen schrijft voor een paar gelote spelers en krijgt er zelf evenveel terug.')
      + (o.voor === 'allen' ? choice('Hoeveel briefjes per speler?', 'per', m > 2 ? [[2], [3]] : [[2]], `Reken op ongeveer ${Math.max(5, Math.round(S.players.length * compPer() * 1.1 / 5) * 5)} minuten met ${S.players.length} spelers.`, compPer()) : '');
  },
  hide: { schrijf: 'geef', brief: 'beurt' },
  start() {
    S.round = { turn: 0, step: 0, toon: opt().toon, allen: opt().voor === 'allen', kies: null, draft: [] };
    if (S.round.allen) compBegin(compLoot(compPer()), null); else S.screen = 'wie';
  },
  views: {
    wie: () => { const k = S.round.kies; return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">${compLof(S.round) ? 'Wie krijgt de lof?' : 'Wie moet eraan geloven?'}</h1><p>Alle anderen schrijven straks een briefje over deze persoon.</p>${pickList(S.players, k ? [k] : [])}</div></div>
${dock(go('ga', k ? `Alles voor ${esc(nm(k))}` : 'Duid eerst iemand aan', !k), LEAVE)}`; },
    geef() {
      const r = S.round, b = compNu(r), p = byId(b.van), rest = r.rij.length > 1;
      return `<div class="stage solo"><div class="in"><p>Geef de gsm aan</p><h1 class="fit" style="--n:${longest(nameOf(p))}" tabindex="-1">${esc(nameOf(p))}</h1><p>${r.voor ? `${esc(nm(r.voor))} kijkt niet mee.` : b.naar.length > 1 ? `Je schrijft ${b.naar.length} briefjes. Niemand kijkt mee.` : 'Je schrijft één briefje. Niemand kijkt mee.'}</p>${fig(p)}</div></div>
${dock(go('open', 'Begin te schrijven'), link(rest ? 'later' : 'zonder', rest ? 'Straks' : 'Overslaan') + LEAVE)}`;
    },
    schrijf() {
      const r = S.round, b = compNu(r), naar = byId(b.naar[0]), meer = b.naar.length > 1;
      return `<div class="stage compschrijf" style="flex:1"><div class="in"><p>${compLof(r) ? 'Eerlijke lof' : 'Een steek'} voor</p><h1 class="compnaam" style="--n:${longest(nameOf(naar))}" tabindex="-1">${esc(nameOf(naar))}</h1>
<div class="write"><textarea id="w-0" data-w="0" aria-label="Jouw briefje voor ${esc(nameOf(naar))}" placeholder="${compLof(r) ? 'Wat zeg je anders nooit?' : 'Raak, maar niet onder de gordel.'}" maxlength="240">${esc(r.draft[0] || '')}</textarea></div>
<ul class="compzin">${r.zin.map((z, i) => `<li><button data-a="zin" data-v="${i}" aria-pressed="${r.draft[0] === z}">${z}${i < 3 ? '' : '&nbsp;…'}</button></li>`).join('')}<li>${link('zinnen', 'Andere zinnen')}</li></ul></div></div>
${dock(go('klaar', meer ? 'Klaar, nog een briefje' : 'Klaar, verberg het'))}`;
    },
    klaar() {
      const r = S.round, n = r.notes.length;
      return `<div class="stage solo"><div class="in"><h1 tabindex="-1">Er ${n === 1 ? 'ligt 1 briefje' : `liggen ${n} briefjes`} klaar</h1><p>${r.voor ? `Ga er goed voor zitten. ${esc(nm(r.voor))} mag ze allemaal voorlezen.` : 'Ga er goed voor zitten. Om beurt leest iedereen de eigen briefjes voor.'}</p><div class="compprent">${poster('compliment')}</div></div></div>
${dock(go('voorlezen', 'Start het voorlezen'), LEAVE)}`;
    },
    beurt() {
      const r = S.round, n = compVan(r, r.lees).length;
      return passTo(byId(r.lees), 'Geef de gsm aan', 'brief', n === 1 ? 'Open je briefje' : `Open je ${n} briefjes`, `<p>Lees hardop voor, en neem je tijd.</p>`).replace(LEAVE, link('sla', 'Liever niet voorlezen') + link('stop', 'Stoppen'));
    },
    brief() {
      const r = S.round, bs = compVan(r, r.lees), t = bs[r.nr].tekst, last = r.nr + 1 === bs.length;
      return `<div class="stage solo compbrief"><div class="in"><p>${bs.length > 1 ? `Briefje ${r.nr + 1} van ${bs.length}, voor` : 'Een briefje voor'}</p><h1 class="compnaam" style="--n:${longest(nm(r.lees))}" tabindex="-1">${esc(nm(r.lees))}</h1><p class="comptekst" style="--n:${longest(t)};--k:${t.length > 150 ? .72 : t.length > 80 ? .9 : t.length > 40 ? 1.1 : 1.35}">${esc(t)}</p><div class="prop">${fig(byId(r.lees))}</div></div></div>
${dock(go('volgende', !last ? 'Volgend briefje' : r.lezers.length && !r.terug ? 'Dat was het laatste' : 'Naar het slot'), r.nr ? link('vorige', 'Vorig briefje') : '')}`;
    },
    slot() {
      const r = S.round, ids = r.voor ? [r.voor] : S.players.map(p => p.id).filter(id => compVan(r, id).length), open = ids.filter(id => !r.over.includes(id));
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${r.voor ? `Voor ${esc(nm(r.voor))}, ${compLof(r) ? 'van iedereen hier' : 'eigen schuld'}` : 'Zo, nu weten jullie het'}</h1>${feest(r.voor ? `<div class="duo">${fig(byId(r.voor))}</div>` : crowd())}</div></div>
<div class="body"><div class="in">${r.over.length ? `<section><h2>Nog ongeopend</h2><p>Deze briefjes mag je ook stil voor jezelf lezen.</p><div class="opts" style="margin-top:12px">${r.over.map(id => press('alsnog', String(id), false, 'Briefjes van ' + nm(id))).join('')}</div></section>` : ''}
${open.map(id => `<section><h2>Voor ${esc(nm(id))}</h2><ul class="complijst">${compVan(r, id).map(n => `<li>${esc(n.tekst)}</li>`).join('')}</ul></section>`).join('')}
<section><p class="note">Wil je ze bewaren? Maak een schermafbeelding. Bij een nieuwe ronde verdwijnen ze.</p></section></div></div>
${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    pick(v) { S.round.kies = +v; },
    // Met drie of vier spelers schrijft iedereen twee briefjes, anders is het zo voorbij.
    ga() { const id = S.round.kies, keer = S.players.length < 5 ? 2 : 1; compBegin(S.players.filter(p => p.id !== id).map(p => ({ van: p.id, naar: Array(keer).fill(id) })), id); },
    open() { S.screen = 'schrijf'; },
    // Even niet beschikbaar: naar achter in de rij, met wat er al getypt was.
    later() { const r = S.round, b = r.rij.shift(); b.draft = r.draft[0]; r.rij.push(b); r.turn++; compBrief(r); },
    zonder() {
      const r = S.round, b = compNu(r), tekort = b.naar.find(id => !compVan(r, id).length);
      if (tekort) return tell('Dat kan niet', `Zonder ${nm(b.van)} krijgt iemand geen enkel briefje. Eén zin is genoeg.`);
      ask(`Verder zonder ${nm(b.van)}?`, 'Dan komt er minstens één briefje minder.', 'Verder', () => { r.rij = []; compKlaar(r); render(); });
    },
    zinnen() { compZinnen(S.round); },
    zin(v) {
      const r = S.round, z = r.zin[v];
      if (v < 3) { r.draft[0] = z; return; }
      r.draft[0] = z + ' ';
      queueMicrotask(() => { const w = document.getElementById('w-0'); w?.focus(); w?.setSelectionRange(w.value.length, w.value.length); });
    },
    klaar() {
      const r = S.round, b = compNu(r), tekst = cap((r.draft[0] || '').trim().replace(/\s+/g, ' ')), plat = compPlat(tekst), wie = nm(b.naar[0]);
      if (!plat) return tell('Nog een leeg briefje', `Schrijf één zin voor ${wie}. Een zin aantikken mag ook.`);
      if (compZin(r).some(z => plat.endsWith(compPlat(z)))) return tell('Maak je zin nog af', `Het belangrijkste stuk over ${wie} ontbreekt nog.`);
      if (plat.length < 12 || plat.split(' ').length < 3) return tell('Nog een beetje meer', `Schrijf een hele zin over ${wie}.`);
      if (r.notes.some(n => n.naar === b.naar[0] && compPlat(n.tekst) === plat)) return tell('Dat staat er al', `Er ligt al precies zo’n briefje voor ${wie}. Schrijf het een beetje anders.`);
      r.notes.push({ naar: b.naar.shift(), tekst });
      b.draft = ''; r.step++;
      if (b.naar.length) return compBrief(r);
      r.rij.shift(); r.turn++;
      if (!r.rij.length) return compKlaar(r);
      compBrief(r); S.screen = 'geef';
    },
    voorlezen() { S.screen = 'beurt'; },
    brief() { S.screen = 'brief'; },
    sla() { const r = S.round; if (!r.over.includes(r.lees)) r.over.push(r.lees); compVolgende(r); },
    vorige() { const r = S.round; r.nr--; r.step++; },
    volgende() {
      const r = S.round; r.step++;
      if (++r.nr < compVan(r, r.lees).length) return;
      r.over = r.over.filter(id => id !== r.lees); compVolgende(r);
    },
    alsnog(v) { const r = S.round; r.lees = +v; r.terug = true; r.nr = 0; r.turn++; S.screen = 'beurt'; }
  }
});
