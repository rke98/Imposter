// De kraak: samen een kluis openen. Iedereen kent een stukje van de oplossing en vertelt het hardop.
ART.kraak = shape('M20 34 172 24 184 180 30 190z', K, 'transform="translate(6 7)"') + shape('M20 34 172 24 184 180 30 190z', '#ff5442') + shape('M36 48 158 40 168 166 45 174z', K) + shape('M44 56 151 49 160 159 52 166z', '#fff')
  + shape('M44 56 151 49 152 62 58 68 65 165 52 166z', '#cfd6dc') + shape('M10 62 34 60 36 84 12 86zM18 136 41 134 43 158 20 160z', K)
  + shape('M94 66 112 65 114 84 131 93 144 84 153 99 138 108 137 124 147 134 134 146 122 136 108 140 104 156 87 153 88 136 75 124 60 128 57 111 73 106 78 92 68 80 82 69 94 80z', K)
  + '<circle cx="106" cy="110" r="25" fill="#ffd21f"/><circle cx="106" cy="110" r="10" fill="#15110e"/>' + shape('M150 176 170 150 204 152 212 180z', K) + shape('M156 175 173 155 200 157 206 176z', '#ffd21f') + shape('M173 155 200 157 195 165 176 164z', '#fff3b0');

// ---------- Aanwijzingen maken ----------
// ruimte: alle mogelijke oplossingen. kand: [tekst, test, verklapt] voor elke zin die waar zou kunnen zijn.
// Kiest zinnen die samen precies één oplossing overlaten, zonder zin te veel, zo dicht mogelijk bij het gevraagde aantal.
function kraakHints(ruimte, opl, kand, aantal) {
  const waar = kand.filter(([, t]) => t(opl)), zacht = waar.filter(h => !h[2]), hard = waar.filter(h => h[2]);
  const enig = hs => { let n = 0; for (const x of ruimte) if (hs.every(h => h[1](x)) && ++n > 1) return false; return n === 1; };
  let best;
  for (let i = 0; i < 40 && best?.length !== aantal; i++) {
    let over = ruimte, pak = [];
    const h2 = shuffle(hard);
    for (const h of [...(i % 2 ? h2.slice(0, 1) : []), ...shuffle(zacht), ...h2]) {
      const rest = over.filter(h[1]);
      if (rest.length < over.length) { pak.push(h); over = rest; }
      if (over.length === 1) break;
    }
    for (const h of [...pak]) { const rest = pak.filter(o => o !== h); if (enig(rest)) pak = rest; }
    if (!best || Math.abs(pak.length - aantal) < Math.abs(best.length - aantal)) best = pak;
  }
  // Zijn er meer spelers dan aanwijzingen, dan komen er ware zinnen bij, en desnoods krijgen twee mensen dezelfde.
  const extra = shuffle(zacht.filter(h => !best.includes(h)));
  while (best.length < aantal && extra.length) best = [...best, extra.pop()];
  const uit = best.map(h => h[0]);
  for (let i = 0; uit.length < aantal; i++) uit.push(uit[i]);
  return shuffle(uit);
}
const kraakReeks = n => Array.from({ length: n }, (_, i) => i);
const kraakParen = a => a.flatMap(x => a.filter(y => y !== x).map(y => [x, y]));
const kraakRijtjes = (a, n) => n ? a.flatMap(x => kraakRijtjes(a.filter(y => y !== x), n - 1).map(r => [x, ...r])) : [[]]; // alles verschillend
const kraakProduct = (a, n) => n ? kraakProduct(a, n - 1).flatMap(r => a.map(x => [...r, x])) : [[]];
const NDE = ['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde'];

// ---------- De sloten ----------
const KDRAAD = [['Rood', 'rode', '#e3122c', '#fff'], ['Blauw', 'blauwe', '#1a48bd', '#fff'], ['Geel', 'gele', '#ffd21f', K], ['Groen', 'groene', '#0f8f6f', '#fff'], ['Wit', 'witte', '#fff', K], ['Zwart', 'zwarte', K, '#fff']];
const KSLEUTEL = [['rood', 'rode', '#e3122c'], ['blauw', 'blauwe', '#2f6bff'], ['geel', 'gele', '#ffd21f'], ['groen', 'groene', '#2fbf71']];
const KKOP = [['rond', 'ronde', 'M34 18Q50 0 66 18 80 36 64 52 50 64 36 52 20 36 34 18zM50 24Q38 26 40 36 48 46 58 38 60 26 50 24z'], ['vierkant', 'vierkante', 'M26 8 76 6 74 56 27 58zM40 20 39 44 61 43 62 19z'], ['driehoekig', 'driehoekige', 'M50 0 82 56 18 58zM50 24 38 46 62 45z']];
const kraakSleutel = s => `<svg viewBox="0 0 100 130" aria-hidden="true"><g fill="${KSLEUTEL[s.kleur][2]}" stroke="${K}" stroke-width="5" stroke-linejoin="round">${`<path d="M43 50 57 50 56 126 44 126z"/>` + kraakReeks(s.tand).map(i => `<path d="M56 ${114 - i * 17}h20v9h-20z"/>`).join('')}<path fill-rule="evenodd" d="${KKOP[s.kop][2]}"/></g></svg>`;

const KRAAK = {
  draden: {
    naam: 'De draden', doe: 'Knip de draden in de juiste volgorde.',
    maak(lastig, n) {
      const ks = shuffle(kraakReeks(6)).slice(0, lastig ? 6 : 5), ruimte = kraakRijtjes(ks, ks.length), opl = ruimte[rnd(ruimte.length)], a = k => KDRAAD[k][1], at = (x, k) => x.indexOf(k);
      const kand = [
        ...kraakParen(ks).flatMap(([p, q]) => [
          [`Knip de ${a(p)} draad vóór de ${a(q)}.`, x => at(x, p) < at(x, q)],
          [`Meteen na de ${a(p)} draad komt de ${a(q)}.`, x => at(x, q) === at(x, p) + 1],
          ...(p < q ? [[`De ${a(p)} en de ${a(q)} draad komen niet vlak na elkaar.`, x => Math.abs(at(x, p) - at(x, q)) > 1],
            [`Tussen de ${a(p)} en de ${a(q)} draad knip je precies één andere draad.`, x => Math.abs(at(x, p) - at(x, q)) === 2]] : [])]),
        ...ks.flatMap(k => [[`De ${a(k)} draad is niet de eerste.`, x => at(x, k) > 0], [`De ${a(k)} draad is niet de laatste.`, x => at(x, k) < ks.length - 1],
          ...ks.map((_, i) => [`De ${a(k)} draad is de ${i === ks.length - 1 ? 'laatste' : NDE[i]}.`, x => at(x, k) === i, true])])
      ];
      return { ks: shuffle(ks), opl, inv: [], hints: kraakHints(ruimte, opl, kand, n) };
    },
    toon: s => `<ul class="kr-draden">${s.ks.map(k => { const i = s.inv.indexOf(k), [naam, , c, t] = KDRAAD[k]; return `<li><button data-a="zet" data-v="${k}" ${i < 0 ? '' : 'disabled'} style="--c:${c};--t:${t}"><span>${naam}</span>${i < 0 ? '' : `<b>${i + 1}</b>`}</button></li>`; }).join('')}</ul>`,
    zet(s, v) { if (s.inv.includes(+v)) return; if (s.opl[s.inv.length] !== +v) return `De ${KDRAAD[v][1]} draad was nog niet aan de beurt.`; s.inv.push(+v); if (s.inv.length >= s.opl.length - 1) return true; },
    los: s => cap(list(s.opl.map(k => KDRAAD[k][0].toLowerCase())))
  },
  code: {
    naam: 'Het cijferslot', doe: 'Zoek de code van vier verschillende cijfers.', knop: 'Probeer de code',
    maak(lastig, n) {
      const max = lastig ? 9 : 6, cs = kraakReeks(max).map(i => i + 1), ruimte = kraakRijtjes(cs, 4), opl = ruimte[rnd(ruimte.length)], N = i => i === 3 ? 'laatste' : NDE[i], som = opl.reduce((a, b) => a + b);
      const kand = [
        ...kraakParen([0, 1, 2, 3]).flatMap(([i, j]) => [
          [`Het ${N(i)} cijfer is groter dan het ${N(j)}.`, x => x[i] > x[j]],
          [`Het ${N(i)} cijfer is het dubbele van het ${N(j)}.`, x => x[i] === 2 * x[j]],
          [`Het ${N(i)} cijfer is precies één meer dan het ${N(j)}.`, x => x[i] === x[j] + 1],
          ...(i < j ? [[`Het ${N(i)} en het ${N(j)} cijfer zijn samen ${opl[i] + opl[j]}.`, x => x[i] + x[j] === opl[i] + opl[j]]] : [])]),
        ...kraakReeks(4).flatMap(i => [[`Het ${N(i)} cijfer is even.`, x => x[i] % 2 === 0], [`Het ${N(i)} cijfer is oneven.`, x => x[i] % 2 === 1], ...cs.map(c => [`Het ${N(i)} cijfer is een ${c}.`, x => x[i] === c, true])]),
        ...cs.flatMap(c => [[`Er zit geen ${c} in de code.`, x => !x.includes(c)], [`Er zit een ${c} in de code.`, x => x.includes(c)]]),
        [`Alle cijfers samen zijn ${som}.`, x => x.reduce((a, b) => a + b) === som]
      ];
      return { max, opl, inv: [], hints: kraakHints(ruimte, opl, kand, n) };
    },
    toon: s => `<div class="kr-code" role="img" aria-label="Ingevuld: ${s.inv.join(' ') || 'nog niets'}">${kraakReeks(4).map(i => `<b>${s.inv[i] ?? ''}</b>`).join('')}</div>
<div class="kr-cijfers" style="--k:${s.max / 3}">${kraakReeks(s.max).map(i => `<button data-a="zet" data-v="${i + 1}" ${s.inv.includes(i + 1) || s.inv.length > 3 ? 'disabled' : ''}>${i + 1}</button>`).join('')}<button class="wis" data-a="zet" data-v="wis" ${s.inv.length ? '' : 'disabled'}>Laatste cijfer wissen</button></div>`,
    zet(s, v) { if (v === 'wis') s.inv.pop(); else if (s.inv.length < 4 && !s.inv.includes(+v)) s.inv.push(+v); },
    klaar: s => s.inv.length === 4,
    probeer(s) { if (s.inv.join() === s.opl.join()) return true; const c = s.inv.join(''); s.inv = []; return `${c} is fout.`; },
    los: s => s.opl.join(' ')
  },
  vloer: {
    naam: 'De tegelvloer', doe: 'Stap van rij 1 tot boven. In elke rij is één tegel veilig.',
    maak(lastig, n) {
      const kol = lastig ? 5 : 4, rij = lastig ? 5 : 4, ruimte = kraakProduct(kraakReeks(kol), rij), opl = ruimte[rnd(ruimte.length)], L = k => 'ABCDE'[k], R = kraakReeks(rij), C = kraakReeks(kol);
      const kand = [
        ...R.flatMap(r => [...C.flatMap(k => [[`In rij ${r + 1} is tegel ${L(k)} niet veilig.`, x => x[r] !== k], [`In rij ${r + 1} is tegel ${L(k)} veilig.`, x => x[r] === k, true]]),
          [`In rij ${r + 1} ligt de veilige tegel aan de rand.`, x => x[r] === 0 || x[r] === kol - 1], [`In rij ${r + 1} ligt de veilige tegel niet aan de rand.`, x => x[r] > 0 && x[r] < kol - 1]]),
        ...kraakParen(R).filter(([r, q]) => r < q).flatMap(([r, q]) => [
          [`In rij ${r + 1} en rij ${q + 1} is dezelfde letter veilig.`, x => x[r] === x[q]], [`In rij ${r + 1} en rij ${q + 1} zijn verschillende letters veilig.`, x => x[r] !== x[q]],
          [`De veilige tegel van rij ${q + 1} ligt meer naar rechts dan die van rij ${r + 1}.`, x => x[q] > x[r]], [`De veilige tegel van rij ${q + 1} ligt meer naar links dan die van rij ${r + 1}.`, x => x[q] < x[r]]]),
        ...C.flatMap(k => kraakReeks(4).map(m => [m ? `Letter ${L(k)} is in precies ${['', 'één rij', 'twee rijen', 'drie rijen'][m]} veilig.` : `Letter ${L(k)} is in geen enkele rij veilig.`, x => x.filter(y => y === k).length === m]))
      ];
      return { kol, opl, inv: [], hints: kraakHints(ruimte, opl, kand, n) };
    },
    toon: s => `<div class="kr-vloer" style="--k:${s.kol}">${s.opl.map((_, r) => r).reverse().map(r => `<span>${r + 1}</span>${kraakReeks(s.kol).map(k => `<button data-a="zet" data-v="${k}" ${r === s.inv.length ? '' : 'disabled'} class="${s.inv[r] === k ? 'ok' : ''}" aria-label="Rij ${r + 1}, tegel ${'ABCDE'[k]}">${'ABCDE'[k]}</button>`).join('')}`).join('')}</div>`,
    zet(s, v) { if (s.opl[s.inv.length] !== +v) return `Tegel ${'ABCDE'[v]} in rij ${s.inv.length + 1} is niet veilig.`; s.inv.push(+v); if (s.inv.length === s.opl.length) return true; },
    los: s => s.opl.map((k, r) => `rij ${r + 1}: ${'ABCDE'[k]}`).join(', ')
  },
  sleutels: {
    naam: 'De sleutelbos', doe: 'Eén sleutel past. Neem de juiste.',
    maak(lastig, n) {
      const aantal = lastig ? 16 : 12, ls = shuffle(kraakReeks(4).flatMap(kleur => kraakReeks(3).flatMap(kop => [1, 2, 3].map(tand => ({ kleur, kop, tand }))))).slice(0, aantal), ruimte = kraakReeks(aantal), opl = rnd(aantal);
      const op = f => i => f(ls[i]), T = t => t === 1 ? 'één tand' : t === 2 ? 'twee tanden' : 'drie tanden';
      const kand = [
        ...KSLEUTEL.flatMap(([, a], k) => [[`De juiste sleutel is geen ${a}.`, op(s => s.kleur !== k)],
          ...KKOP.map(([, b], q) => [`Het is geen ${a} sleutel met een ${b} kop.`, op(s => s.kleur !== k || s.kop !== q)]), ...[1, 2, 3].map(t => [`Het is geen ${a} sleutel met ${T(t)}.`, op(s => s.kleur !== k || s.tand !== t)]),
          ...KSLEUTEL.map(([, c], m) => [`De juiste sleutel is een ${a} of een ${c}.`, op(s => s.kleur === k || s.kleur === m)]).filter((_, m) => k < m)]),
        ...KKOP.flatMap(([, b], q) => [[`De kop van de juiste sleutel is niet ${KKOP[q][0]}.`, op(s => s.kop !== q)], [`De juiste sleutel heeft een ${b} kop.`, op(s => s.kop === q), true], ...[1, 2, 3].map(t => [`Het is geen sleutel met een ${b} kop en ${T(t)}.`, op(s => s.kop !== q || s.tand !== t)])]),
        ...[1, 2, 3].flatMap(t => [[`De juiste sleutel heeft niet precies ${T(t)}.`, op(s => s.tand !== t)], [`De juiste sleutel heeft ${T(t)}.`, op(s => s.tand === t), true]]),
        [`Het nummer van de juiste sleutel is even.`, i => i % 2 === 1], [`Het nummer van de juiste sleutel is oneven.`, i => i % 2 === 0],
        [`Het nummer van de juiste sleutel is hoger dan ${aantal / 2}.`, i => i >= aantal / 2], [`Het nummer van de juiste sleutel is niet hoger dan ${aantal / 2}.`, i => i < aantal / 2]
      ];
      return { ls, opl, inv: [], hints: kraakHints(ruimte, opl, kand, n) };
    },
    toon: s => `<ul class="kr-sleutels">${s.ls.map((l, i) => `<li><button data-a="zet" data-v="${i}" ${s.inv.includes(i) ? 'disabled' : ''} aria-label="Sleutel ${i + 1}: ${KSLEUTEL[l.kleur][0]}, ${KKOP[l.kop][0]}, tanden: ${l.tand}">${kraakSleutel(l)}<b>${i + 1}</b></button></li>`).join('')}</ul>`,
    zet(s, v) { if (s.inv.includes(+v)) return; if (s.opl === +v) return true; s.inv.push(+v); return `Sleutel ${+v + 1} past niet.`; },
    los: s => `sleutel ${s.opl + 1}`
  },
  kast: {
    naam: 'De schakelkast', doe: 'Zet elke schakelaar juist en haal dan de hendel over.', knop: 'Haal de hendel over',
    maak(lastig, n) {
      const m = lastig ? 6 : 5, I = kraakReeks(m), ruimte = kraakProduct([0, 1], m), opl = ruimte[1 + rnd(ruimte.length - 1)] /* nooit alles uit: zo staat de kast al */, L = i => 'ABCDEF'[i], tel = x => x.filter(Boolean).length;
      const kand = [
        ...kraakParen(I).flatMap(([i, j]) => [[`Staat ${L(i)} aan, dan staat ${L(j)} uit.`, x => !x[i] || !x[j]], [`Staat ${L(i)} aan, dan staat ${L(j)} ook aan.`, x => !x[i] || !!x[j]],
          ...(i < j ? [[`${L(i)} en ${L(j)} staan hetzelfde.`, x => x[i] === x[j]], [`${L(i)} en ${L(j)} staan verschillend.`, x => x[i] !== x[j]], [`Van ${L(i)} en ${L(j)} staat er minstens één aan.`, x => !!(x[i] || x[j])]] : [])]),
        ...I.flatMap(i => [[`Schakelaar ${L(i)} staat aan.`, x => !!x[i], true], [`Schakelaar ${L(i)} staat uit.`, x => !x[i], true]]),
        [`Er ${tel(opl) === 1 ? 'staat precies 1 schakelaar' : `staan precies ${tel(opl)} schakelaars`} aan.`, x => tel(x) === tel(opl)]
      ];
      return { opl, inv: I.map(() => 0), hints: kraakHints(ruimte, opl, kand, n) };
    },
    toon: s => `<ul class="kr-kast">${s.inv.map((aan, i) => `<li><button data-a="zet" data-v="${i}" aria-pressed="${!!aan}"><b>${'ABCDEF'[i]}</b><i></i><span>${aan ? 'aan' : 'uit'}</span></button></li>`).join('')}</ul>`,
    zet(s, v) { s.inv[v] = s.inv[v] ? 0 : 1; },
    klaar: () => true,
    probeer: s => s.inv.join() === s.opl.join() || 'De schakelaars staan niet goed.',
    los: s => { const aan = s.opl.flatMap((x, i) => x ? ['ABCDEF'[i]] : []); return `${list(aan)} aan, de rest uit`; }
  }
};

const KRAAK_PLEK = [
  ['Het Diamantmuseum', 'Het is drie uur ’s nachts. De bewaker kijkt naar een kookprogramma. In de kelder ligt de grootste diamant van het land.', 'De diamant is van jullie. De verzekering betaalt het museum dubbel terug, dus eigenlijk waren jullie een cadeau.'],
  ['De Bank op de Markt', 'Onder de bank zit een oude tunnel. De bouwvakkers van overdag lieten hun ladder staan. Slordig, en heel handig.', 'De kluis zit vol goud. Het hoort toe aan mensen die geen aangifte zullen doen, maar wel iets anders.'],
  ['Het Landhuis van de Baron', 'De baron geeft een feest en iedereen draagt een masker. Achter de boekenkast zit een kluis met zijn grootste geheim.', 'In de kluis liggen de liefdesbrieven van de baron. Aan drie verschillende bisschoppen.'],
  ['De Nachttrein', 'De trein stopt pas aan de grens. In de laatste wagon staat een koffer die niemand mag openen.', 'In de koffer zit het pensioen van een goochelaar: tachtig duiven en een berg goud.'],
  ['Het Casino', 'Het casino heeft net zijn beste avond van het jaar achter de rug. De directeur viert het, en vergat de achterdeur.', 'Jullie rollen naar buiten met een kar vol fiches. Nu nog iemand vinden die ze omwisselt.'],
  ['De Kaaskelder', 'Diep onder de abdij rijpt een kaas van honderd jaar oud. De monniken slapen. Eén van hen snurkt gelukkig luid.', 'De kaas is van jullie. Iedereen in de trein naar huis weet het ook.'],
  ['De Postzegelbeurs', 'Eén verkeerd gedrukte postzegel is meer waard dan het hele gebouw. Hij ligt achter een deur van staal.', 'De postzegel is van jullie. Iemand heeft er al aan gelikt, maar dat zoeken we later uit.'],
  ['Het Filmpaleis', 'De gouden beelden voor de filmprijzen staan klaar voor morgen. Vannacht staan ze nog achter een kluisdeur.', 'Jullie hebben alle prijzen. Bedank zeker jullie ouders en jullie regisseur.'],
  ['Het Crematorium', 'In een urne op de derde plank zit geen as, maar een fortuin. De oven staat uit. Meestal toch.', 'De urne is van jullie. De as die ernaast lag helaas ook, en die zit nu in iemands haar.'],
  ['De Datingapp', 'Op de servers staan de berichten van elke getrouwde minister. Eén kluisdeur scheidt jullie van een zeer rijk leven.', 'Jullie hebben alles. Ook jullie eigen berichten van drie jaar geleden. Daar praten we niet over.'],
  ['Het Notariskantoor', 'Morgen wordt het testament van een miljardair voorgelezen. Vannacht kan er nog een naam bij.', 'Het nieuwe testament ligt klaar. Jullie erven alles, inclusief zijn schulden en zijn papegaai.'],
  ['De Privékliniek', 'Achter de operatiezaal bewaart de chirurg foto’s van elk beroemd gezicht, van voor en na.', 'De foto’s zijn van jullie. Niemand in dit land is met die neus geboren.'],
  ['De Villa van de Maffiabaas', 'Hij is jarig en ligt om middernacht laveloos in het zwembad. Zijn honden zijn dat niet.', 'Vier koffers cash. Hij weet nog niet wie het was. Zorg dat dat zo blijft.'],
  ['Het Bordeel aan de Haven', 'In de kluis van de madam ligt een zwart boekje met driehonderd namen en even veel gewoontes.', 'Het boekje is van jullie. Pagina twaalf kennen jullie persoonlijk.'],
  ['Het Vaticaan', 'Vier verdiepingen onder de kapel ligt een wijn die officieel niet bestaat. De wachters bidden tot kwart over.', 'De wijn is van jullie. Hij smaakt naar azijn en eeuwige verdoemenis.'],
  ['Het Rusthuis Avondrood', 'Oma Irma heeft veertig jaar banken overvallen. Haar buit zit achter de kast in kamer 9, en ze slaapt licht.', 'Irma werd wakker, keek toe en gaf jullie een zeven op tien.']
];

const kraakSlot = () => S.round.sloten[S.round.step];
const kraakSoort = (s = kraakSlot()) => KRAAK[s.soort];
const KRAAK_FOUT = 30, KRAAK_SPIEK = 20, KRAAK_BREEK = 120;
function kraakKost(sec) { const t = S.round.timer; t.end -= sec * 1000; t.left = Math.max(1, Math.ceil((t.end - Date.now()) / 1000)); } // is de tijd op, dan ziet de klok het zelf
const kraakKaart = id => S.round.kaarten[id].filter(([i]) => i >= S.round.step).map(([i, t]) => `<li><small>${KRAAK[S.round.sloten[i].soort].naam}</small><b>${t}</b></li>`).join('');

GAMES.push({
  id: 'kraak', group: 'beleven', name: 'De kraak', min: 3, time: '15 tot 20 minuten',
  pitch: 'Eén bende, één kluis. Open samen alle sloten voor de tijd om is.',
  steps: [
    ['Lees je kaart', 'De gsm gaat rond. Iedereen krijgt in het geheim een paar aanwijzingen, bijvoorbeeld “Knip de rode draad vóór de blauwe”. Onthoud ze goed.'],
    ['Praat samen', 'Leg de gsm in het midden. Nu loopt de klok. Zeg hardop wat je weet: alleen met alle aanwijzingen samen vind je de oplossing.'],
    ['Open het slot', 'Zeker? Tik dan de juiste knoppen aan. Elke fout zet het alarm aan en kost 30 seconden.'],
    ['Kaart vergeten?', 'Met “Spieken” kijkt één speler opnieuw naar de eigen kaart. Dat kost 20 seconden. Zit je helemaal vast, breek het slot dan open voor 2 minuten.']
  ],
  points: 'Jullie winnen of verliezen samen. Het verschil zit in de tijd die overblijft.',
  defaults: { n: 3, niveau: 'gewoon', min: 4 },
  options: () => choice('Hoeveel sloten?', 'n', [[3], [4], [5]]) + choice('Hoe moeilijk?', 'niveau', [['gewoon', 'Gewoon'], ['lastig', 'Lastig']], 'Speel de eerste keer gewoon.')
    + choice('Hoeveel tijd?', 'min', [[5, 'Rustig'], [4, 'Gewoon'], [3, 'Strak']], `Jullie krijgen samen ${opt().n * opt().min} minuten voor ${opt().n} sloten.`),
  hide: { spiek: 'slot' },
  start() {
    const ps = S.players.map(p => p.id), { n, niveau, min } = opt(), soorten = shuffle(Object.keys(KRAAK)).slice(0, n);
    // Hooguit een paar zinnen per kaart: met weinig spelers gaat de gsm daarom vóór elk slot opnieuw rond.
    const per = Math.min(n, Math.max(1, Math.floor(ps.length * 2 / 5))), beurten = Math.ceil(n / per), rondes = kraakReeks(beurten).map(b => kraakReeks(n).filter(i => Math.floor(i * beurten / n) === b));
    const r = S.round = { step: 0, turn: 0, plek: fresh(kraakReeks(KRAAK_PLEK.length)), rondes, sloten: [], kaarten: {}, alarm: 0, open: 0, timer: { left: n * min * 60, end: null } };
    for (const ronde of rondes) for (const i of ronde) r.sloten[i] = { soort: soorten[i], ...KRAAK[soorten[i]].maak(niveau === 'lastig', Math.max(4, Math.ceil(ps.length / ronde.length))) };
    this.deel(); S.screen = 'plan';
  },
  // Verdeelt de aanwijzingen van deze ronde, zo gelijk mogelijk
  deel() {
    const r = S.round, wie = shuffle(S.players.map(p => p.id));
    r.kaarten = Object.fromEntries(wie.map(id => [id, []]));
    r.rondes.find(l => l.includes(r.step)).flatMap(i => r.sloten[i].hints.map(t => [i, t])).forEach((h, k) => r.kaarten[wie[k % wie.length]].push(h));
    r.turn = 0;
  },
  timeUp() { S.round.gelukt = false; S.screen = 'final'; },
  views: {
    plan() {
      const r = S.round, [naam, intro] = KRAAK_PLEK[r.plek];
      return `<div class="stage"><div class="in"><p>Jullie doel van vanavond</p><h1 class="fit kr-plek" style="--n:${longest(naam)}" tabindex="-1">${naam}</h1><p>${intro}</p></div></div>
<div class="body"><div class="in"><section><h2>Dit staat jullie te wachten</h2><ol class="kr-plan">${r.sloten.map(s => `<li><b>${kraakSoort(s).naam}</b>${kraakSoort(s).doe}</li>`).join('')}</ol></section>
<p class="note">Jullie hebben ${Math.round(r.timer.left / 60)} minuten. Tijdens het doorgeven staat de klok stil.</p></div></div>${dock(go('deelt', 'Deel de kaarten uit'), LEAVE)}`;
    },
    pass: () => passTo(S.players[S.round.turn], S.round.step ? 'Nieuwe aanwijzingen. Geef de gsm aan' : 'Geef de gsm aan', 'show', 'Toon mijn kaart', '<p>De anderen kijken niet mee.</p>'),
    card() {
      const r = S.round, p = S.players[r.turn], l = r.kaarten[p.id];
      return `<div class="stage" style="flex:1"><div class="in"><p>Alleen voor ${esc(nameOf(p))}</p><h1 class="mis-kop" tabindex="-1">Onthoud dit</h1><ul class="mis-lijst">${kraakKaart(p.id)}</ul><p class="note">Straks mag je ${l.length > 1 ? 'ze' : 'het'} hardop zeggen.</p></div></div>
${dock(go('hide', r.turn + 1 < S.players.length ? 'Verberg en geef door' : 'Verberg: iedereen is klaar'))}`;
    },
    klaar() {
      const r = S.round, s = kraakSoort();
      return `<div class="stage solo mid"><div class="in"><p>Slot ${r.step + 1} van ${r.sloten.length}</p><h1 class="question" style="--n:${longest(s.naam)}" tabindex="-1">${s.naam}</h1><p>${s.doe}</p><p>Leg de gsm in het midden, zodat iedereen hem ziet. Nog ${clockText(r.timer.left)} op de klok.</p></div></div>${dock(go('begin', 'Start de klok'), LEAVE)}`;
    },
    slot() {
      const r = S.round, s = kraakSlot(), d = kraakSoort();
      if (!r.timer.end) return pauseView();
      return `<div class="stage kr-slot"><div class="in"><div>${clock()}<div class="kr-kop"><h1 tabindex="-1">${d.naam}</h1><p>${d.doe}</p></div>
<p class="kr-meld ${r.melding ? 'fout' : ''}" role="status">${r.melding || `Jullie hebben samen ${new Set(s.hints).size} aanwijzingen. Zeg ze hardop.`}</p></div><div>${d.toon(s)}</div></div></div>
${dock(d.knop ? go('probeer', d.knop, !d.klaar(s)) : '', link('pause', 'Pauze') + link('spieken', 'Spieken') + link('breek', 'Openbreken'))}`;
    },
    wie: () => S.round.timer.end ? `<div class="stage" style="flex:1"><div class="in">${clock()}<h1 tabindex="-1">Wie wil spieken?</h1><p>Dat kost ${KRAAK_SPIEK} seconden. De klok loopt door.</p>${pickList(S.players, [])}</div></div>${dock(go('terug', 'Toch niet'))}` : pauseView(),
    spiek() {
      const p = byId(S.round.spiekt);
      return `<div class="stage" style="flex:1"><div class="in">${clock()}<h1 class="mis-kop" tabindex="-1">Alleen voor ${esc(nameOf(p))}</h1>${kraakKaart(p.id) ? `<ul class="mis-lijst">${kraakKaart(p.id)}</ul>` : '<p>Je hebt geen aanwijzing meer die nog nodig is.</p>'}</div></div>${dock(go('terug', 'Verberg'))}`;
    },
    open() {
      const r = S.round, n = r.sloten.length - r.step - 1;
      return `<div class="stage solo mid"><div class="in">${poster('kraak', 'fig')}<h1 class="question" tabindex="-1">Klik! Open.</h1><p>Nog ${n} ${n === 1 ? 'slot' : 'sloten'} en ${clockText(r.timer.left)} op de klok.</p></div></div>${dock(go('verder', 'Naar het volgende slot'), LEAVE)}`;
    },
    final() {
      const r = S.round, s = kraakSlot(), [naam, , buit] = KRAAK_PLEK[r.plek], fout = r.alarm === 0 ? 'Het alarm ging niet één keer af.' : `Het alarm ging ${r.alarm} keer af.`;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${r.gelukt ? 'De kluis is open!' : 'Daar is de politie!'}</h1><p>${r.gelukt ? buit : `De tijd is om. In ${naam.replace(/^(Het|De)/, w => w.toLowerCase())} ${r.open === 1 ? 'ging' : 'gingen'} ${r.open} van de ${r.sloten.length} sloten open.`}</p>${r.gelukt ? feest(`<div class="duo small">${S.players.slice(0, 8).map(p => fig(p)).join('')}</div>`) : `<div class="duo small">${S.players.slice(0, 8).map(p => fig(p, true)).join('')}</div>`}</div></div>
<div class="body"><div class="in">${r.gelukt ? `<section><h2>Jullie kraak</h2><p>Er stond nog ${clockText(r.timer.left)} op de klok. ${fout}${r.gebroken ? ` ${r.gebroken} van de ${r.sloten.length} sloten braken jullie open.` : ''}</p></section>`
        : `<section><h2>Dit was de oplossing</h2><p>${kraakSoort().naam}: <b>${kraakSoort().los(s)}</b>.</p></section><section><h2>En dit wisten jullie samen</h2><ul class="mis-log">${[...new Set(s.hints)].map(t => `<li>${t}</li>`).join('')}</ul></section>`}</div></div>
${dock(go('start', r.gelukt ? 'Nog een kraak' : 'Opnieuw proberen'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    deelt() { S.screen = 'pass'; },
    show() { S.screen = 'card'; },
    hide() { S.screen = ++S.round.turn < S.players.length ? 'pass' : 'klaar'; },
    begin() { S.round.melding = ''; runClock(); S.screen = 'slot'; },
    na(uit) {
      const r = S.round;
      if (uit === true) return this.gelukt();
      r.melding = '';
      if (!uit) return geluid('klik');
      r.alarm++; r.melding = `Alarm! ${uit} Dat kost ${KRAAK_FOUT} seconden.`;
      kraakKost(KRAAK_FOUT); lock(500); geluid('fout'); try { navigator.vibrate?.(300); } catch {}
    },
    zet(v) { this.na(kraakSoort().zet(kraakSlot(), v)); },
    probeer() { this.na(kraakSoort().probeer(kraakSlot())); },
    gelukt() {
      const r = S.round;
      stopClock(); r.open++;
      if (r.step + 1 < r.sloten.length) { geluid('goed'); S.screen = 'open'; } else { geluid('winst'); r.gelukt = true; S.screen = 'final'; }
    },
    verder() {
      const r = S.round, was = r.rondes.find(l => l.includes(r.step));
      r.step++;
      if (was.includes(r.step)) S.screen = 'klaar'; else { game().deel(); S.screen = 'pass'; }
    },
    spieken() { S.screen = 'wie'; },
    pick(v) { S.round.spiekt = +v; kraakKost(KRAAK_SPIEK); S.screen = 'spiek'; },
    terug() { S.round.melding = ''; S.screen = 'slot'; },
    breek() {
      if (S.round.timer.left <= KRAAK_BREEK) return tell('Te weinig tijd', 'Openbreken duurt 2 minuten. Zoveel tijd hebben jullie niet meer.');
      ask('Slot openbreken?', 'Dat kost 2 minuten, maar dan zijn jullie erdoor.', 'Openbreken', () => { const r = S.round; if (S.screen !== 'slot') return; r.gebroken = (r.gebroken || 0) + 1; kraakKost(KRAAK_BREEK); this.gelukt(); render(); });
    }
  }
});
