// Tijdcapsule: geheime voorspellingen, verzegeld tot een datum die de groep kiest.
ART.capsule = shape('M58 46 100 38 100 60 58 66z', K)
  + shape('M50 60 100 52 150 58 152 158 100 168 48 160z', '#fff') + shape('M104 53 150 58 152 158 104 168z', '#d8d2cc')
  + shape('M44 44 60 24 100 16 142 22 158 42 156 66 100 60 46 68z', K) + shape('M100 16 142 22 158 42 156 66 100 60z', '#000') + shape('M60 40 72 30 94 26 94 34 74 38 64 48z', '#fff')
  + shape('M46 128 100 134 154 126 154 144 100 152 46 146z', '#e3122c') + shape('M100 134 154 126 154 144 100 152z', '#a50a20')
  + shape('M100 70 122 76 130 96 122 116 100 124 78 116 70 96 78 76z', K) + shape('M100 77 117 82 123 96 117 111 100 117 83 111 77 96 83 82z', '#ffd21f') + shape('M97 82 103 82 104 94 116 102 112 107 97 99z', K)
  + shape('M2 204 22 170 48 158 74 166 100 156 130 166 158 156 182 172 200 204z', '#1f6b4a') + shape('M100 156 130 166 158 156 182 172 200 204 112 204z', '#154a33') + shape('M20 150 32 142 38 156 26 162zM168 146 180 140 186 156 172 160z', '#1f6b4a');

// ---------- Vragen ----------
// X wordt een gelote naam. Een * vooraan: alleen als er minstens een half jaar tussen zit.
const CAPS_VRAGEN = {
  // Kies iemand uit de groep
  w: ['*Wie van ons verhuist er als eerste?', '*Wie van ons heeft tegen dan een andere job of studie?', 'Wie van ons heeft tegen dan een heel ander kapsel?', 'Wie van ons verliest als eerste een gsm, sleutels of portefeuille?', '*Wie van ons is tegen dan het verst op reis geweest?',
    'Wie van ons komt te laat op de dag dat we dit openen?', 'Wie van ons is tegen dan vergeten dat deze capsule bestaat?', '*Wie van ons brengt als eerste een nieuw gezicht mee?', 'Wie van ons heeft tegen dan een nieuwe hobby en zwijgt er niet meer over?', '*Wie van ons loopt tegen dan een wedstrijd uit, hoe kort ook?',
    'Wie van ons stuurt tot dan de meeste spraakberichten?', 'Wie van ons heeft het beste verhaal als we dit openen?', 'Wie van ons wilde deze capsule stiekem te vroeg openen?', 'Wie van ons kookt tot dan het vaakst voor de anderen?', '*Wie van ons krijgt er een huisdier bij?',
    'Wie van ons heeft tegen dan een goed voornemen begraven?', 'Wie van ons koopt als eerste iets duurs zonder er een nacht over te slapen?', 'Wie van ons geeft het volgende feestje?', 'Wie van ons krijgt als eerste een boete?', '*Wie van ons leert iets waar de rest jaloers op is?',
    '*Wie van ons komt als eerste in de krant, op de radio of op tv?', 'Wie van ons kijkt tot dan de meeste series uit?', '*Wie van ons leest tot dan de meeste boeken uit?', 'Wie van ons valt als eerste in slaap terwijl de groep erbij zit?', 'Wie van ons lacht het hardst als we dit voorlezen?',
    '*Wie van ons begint eindelijk aan dat ene grote plan?', 'Wie van ons vergeet als eerste een afspraak met de groep?', '*Wie van ons regelt ons volgende weekend samen?', 'Wie van ons breekt als eerste iets in het huis van een ander?', 'Wie van ons heeft tegen dan de meeste foto’s van eten op de gsm?', 'Wie van ons zegt als eerste “vroeger was het beter”?'],
  // Ja of nee
  j: ['*Zijn we tegen dan met de hele groep op weekend geweest?', 'Zien we elkaar nog eens allemaal samen voor deze capsule opengaat?', '*Hebben we tegen dan een foto waar iedereen goed op staat?', 'Heeft X tegen dan nog dezelfde gsm?', 'Wint X tegen dan nog een spelletje van ons?', '*Is er tegen dan een huisdier bijgekomen in de groep?',
    '*Heeft iemand van ons tegen dan een nieuwe tatoeage?', 'Wint X tegen dan ergens een prijs, al is het een pluchen beer?', 'Zitten we met z’n allen in dezelfde kamer als dit opengaat?', 'Heeft onze groepschat tegen dan een andere naam?', 'Komt X tegen dan ergens te laat met een ongelooflijk excuus?', '*Hebben we tegen dan een nieuwe traditie?',
    'Lukt het iemand van ons om een week zonder gsm te leven?', '*Bestaat onze favoriete plek om af te spreken dan nog?', 'Gaat er iets kapot en wil niemand het gedaan hebben?', 'Doet X tegen dan iets dat vandaag nog te eng is?'],
  // Over de groep of over iemand
  t: ['*Welk goed voornemen houdt X geen maand vol?', 'Waar zwijgt X tegen dan niet meer over?', '*Naar welk land of welke stad gaat X op reis?', 'Welke aankoop ligt bij X na een maand al in de kast?', 'Welk liedje kunnen we tegen dan niet meer horen?', 'Wat is tegen dan het nieuwe stopwoord van X?', 'Welk smoesje gebruikt X om een avond thuis te blijven?',
    'Waar zijn we als we deze capsule openen?', 'Welk klein nieuws vertelt X alsof het groot is?', '*Welk wereldnieuws ziet nu nog niemand aankomen?', 'Wat eten we op de dag dat we dit openen?', 'Over welk onnozel ding krijgen we nog een lange discussie?', '*Hoeveel kost een koffie op café als dit opengaat?', 'Hoeveel ongelezen berichten heeft X op de dag dat we dit openen?',
    'Welk dier, welke plant of welk toestel komt er bij X in huis?', '*Welk woord zegt iedereen tegen dan, en kennen we nu nog niet?', 'Welke film of serie heeft X tegen dan al veel te vaak aangeraden?', '*Wat lukt X tegen dan wel, en nu nog niet?', 'Wat raakt X nog kwijt voor we dit openen?', 'Welke bijnaam heeft X tegen dan?', 'Hoeveel keer zien we elkaar nog voor dit opengaat?',
    'Welk gerecht mislukt er bij X?', '*Welke sport probeert X, en hoelang?', 'Wat staat er op de laatste foto in de gsm van X?', 'Welk verhaal over vanavond vertelt X tegen dan nog altijd?'],
  // Ieder over zichzelf
  s: ['*Waar woon jij tegen dan, en wat hangt er aan de muur?', 'Welke slechte gewoonte heb jij tegen dan nog altijd?', '*Wat doe jij tegen dan elke week, en nu nog nooit?', 'Waar heb jij tegen dan veel te veel geld aan uitgegeven?', '*Welk plan heb jij tegen dan eindelijk uitgevoerd?', 'Met wie van ons heb jij tegen dan het meest gelachen?', '*Waar ben jij tegen dan op reis geweest?',
    'Waar ben jij tegen dan al mee gestopt?', 'Waar maak jij je nu druk over, en tegen dan niet meer?', 'Welk liedje zing jij mee op de dag dat we dit openen?', '*Wat is jouw werk of studie als dit opengaat?', 'Wat heb jij tegen dan verloren of kapotgemaakt?', 'Welke kleren draag jij als je dit terughoort?', '*Wat heb jij tegen dan voor het eerst in je leven gedaan?',
    'Hoe vaak heb jij tegen dan gesport? Wees eerlijk.', 'Welk klusje staat er tegen dan nog altijd op jouw lijstje?', 'Wat is het eerste dat jij zegt als deze capsule opengaat?', 'Hoe laat ga jij tegen dan slapen op een gewone weekdag?', 'Wat eet jij tegen dan veel te vaak?']
};
const CAPS_MIX = ['w', 't', 'j', 's', 'w', 't', 's'];
const CAPS_TEKST = 60, CAPS_NOTA = 200;
const CAPS_PLAAG = ['Een capsule te vroeg openen is als een cadeau voelen door het papier. Het mag, maar je weet zelf wel beter.', 'Jullie van toen rekenden op jullie van nu. Kijk elkaar even aan en zeg eerlijk of dit nodig is.', 'Wie “kom, doe maar” riep, betaalt straks iets voor de rest. Zo staat het vast ergens geschreven.', 'De spanning is dan wel weg, en die krijg je niet terug. Deze gsm wegleggen kan daarentegen iedereen.'];

// ---------- Datums: altijd als 'jjjj-mm-dd' in de tijd van deze gsm ----------
const capsIso = (y, m, d) => [y, String(m).padStart(2, 0), String(d).padStart(2, 0)].join('-');
const capsToday = () => { const d = new Date(); return capsIso(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
const capsNum = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; }; // dagnummer, los van zomertijd
const capsDays = (a, b) => capsNum(b) - capsNum(a);
const capsIsDate = s => { if (typeof s !== 'string' || !/^2[01]\d\d-\d\d-\d\d$/.test(s)) return false; const [y, m, d] = s.split('-').map(Number), t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCMonth() === m - 1 && t.getUTCDate() === d; };
const capsSay = (s, o = { day: 'numeric', month: 'long', year: 'numeric' }) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString('nl-BE', o); };
const capsMonths = n => { // 31 januari + 1 maand = de laatste dag van februari
  const [y, m, d] = capsToday().split('-').map(Number), t = new Date(Date.UTC(y, m - 1 + n, 1)), Y = t.getUTCFullYear(), M = t.getUTCMonth() + 1;
  return capsIso(Y, M, Math.min(d, new Date(Date.UTC(Y, M, 0)).getUTCDate()));
};
const capsMorrow = () => new Date(capsNum(capsToday()) * 864e5 + 864e5).toISOString().slice(0, 10);
const capsWhen = o => {
  const now = capsToday(), y = +now.slice(0, 4);
  if (o.when === 'maand') return capsMonths(1);
  if (o.when === 'half') return capsMonths(6);
  if (o.when === 'jaar') return capsMonths(12);
  // Vlak voor oudjaar bedoel je die van volgend jaar.
  if (o.when === 'oud') return capsIso(capsDays(now, capsIso(y, 12, 31)) >= 30 ? y : y + 1, 12, 31);
  return capsIsDate(o.date) && o.date > now && +o.date.slice(0, 4) <= y + 50 ? o.date : null;
};
const capsWhenText = () => { const d = capsWhen(opt()); return d ? `Gaat open op ${capsSay(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.` : 'Kies een dag na vandaag, hoogstens 50 jaar ver.'; };

// ---------- Controle: alles wat uit een link of uit de opslag komt, gaat hierdoor ----------
const capsTidy = (s, n) => s.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').replace(/[\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, n).replace(/[\ud800-\udbff]$/, ''); // geen halve emoji
function capsClean(c) {
  const arr = (a, min, max) => Array.isArray(a) && a.length >= min && a.length <= max;
  if (!c || !/^[a-z0-9]{8}$/.test(c.id) || !capsIsDate(c.made) || !capsIsDate(c.open) || !arr(c.who, 2, 16) || !arr(c.qs, 1, 8)) return null;
  const n = c.who.length;
  if (!arr(c.ans, n, n) || !arr(c.msg, n, n) || !arr(c.figs, n, n)) return null;
  const who = c.who.map(w => typeof w === 'string' ? capsTidy(w, 14) : '');
  const qs = c.qs.map(q => arr(q, 2, 2) && 'wjts'.includes(q[0]) && q[0].length === 1 && typeof q[1] === 'string' ? [q[0], capsTidy(q[1], 160)] : null);
  if (who.some(w => !w) || qs.some(q => !q || !q[1])) return null;
  const ans = c.ans.map(a => !arr(a, qs.length, qs.length) ? null : a.map((v, i) => {
    const t = qs[i][0];
    if (t === 'w') return Number.isInteger(v) && v >= -1 && v < n ? v : undefined;
    if (t === 'j') return v === 0 || v === 1 ? v : undefined;
    return typeof v === 'string' ? capsTidy(v, CAPS_TEKST) : undefined;
  }));
  if (ans.some(a => !a || a.includes(undefined)) || c.msg.some(m => typeof m !== 'string')) return null;
  return { id: c.id, made: c.made, open: c.open, who, figs: c.figs.map((f, i) => Number.isInteger(f) && f > 0 && f < 1e4 ? f : i + 1), qs, ans, msg: c.msg.map(m => capsTidy(m, CAPS_NOTA)) };
}
// Wat deze gsm er zelf bij onthoudt: geopend, reservekopie gemaakt, wat klopte
function capsWhole(c) {
  const k = capsClean(c);
  if (!k) return null;
  const right = k.qs.map((_, q) => (Array.isArray(c.right?.[q]) ? c.right[q] : []).filter(i => Number.isInteger(i) && i >= 0 && i < k.who.length));
  return { ...k, right, opened: capsIsDate(c.opened) ? c.opened : null, safe: !!c.safe, told: !!c.told };
}

// ---------- Capsule <-> code voor in een link ----------
// Klein genoeg voor een chatbericht en niet zomaar leesbaar (verhuld, niet beveiligd). Werkt zonder hulp van de browser, dus ook op
// oude gsm's. Het voorspelt elke bit uit de vorige vier letters (contextmodel met rekenkundige codering), met CAPS_BASIS als voorkennis.
// LET OP: verander hier niets meer aan, ook CAPS_BASIS niet, anders gaan oude links niet meer open. Iets nieuws nodig? Maak een versie 2 ernaast.
const CAPS_BASIS = `["k3x9a2pq","2026-12-31","2027-12-31",["Lotte","Bram","Noor","Sam","Jef","Emma"],[1,2,3,4,5,6],[["w","Wie van ons heeft tegen dan een nieuw "],["w","Wie van ons is als eerste "],["t","Welke "],["t","Wat is het van "],["j","Heeft iemand van ons tegen dan een "],["s","Waar ben jij tegen dan al mee gestopt?"]],[[0,1,"",2,"ik denk dat we elkaar dan nog altijd even graag zien en dat het gelukt is","niet meer, maar misschien wel een keer naar de zee met de kinderen"],[3,"zeker geen idee, want dat komt toch nooit goed"]],["Aan iedereen die dit leest: ik hoop dat jullie het goed hebben, dat we samen lachen om wat we toen schreven en dat we elkaar volgend jaar weer zien. Vergeet niet om te bellen. Dikke kus, tot binnenkort! Veel liefs voor jou en je mama en papa, ook als alles anders is. Wat was het een mooie avond, bedankt voor het eten en de wijn. Ik ben benieuwd wie er gelijk heeft."]]`;
const CAPS_ABC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
function capsModel() {
  const seen = [new Uint8Array(4 << 16), new Uint8Array(4 << 16)], at = [0, 0, 0, 0], last = [0, 0, 0];
  let hash = [0, 0, 0, 0], c = 1;
  const m = {
    p() { // kans dat de volgende bit 1 is
      let a = .4, b = .4;
      for (let o = 0; o < 4; o++) { const i = at[o] = (o << 16) + (Math.imul(hash[o] + c, 0x9E3779B1) >>> 16), w = (o + 1) * (o + 1); a += w * seen[0][i]; b += w * seen[1][i]; }
      return b / (a + b);
    },
    learn(bit) {
      const yes = seen[bit], no = seen[1 - bit];
      for (const i of at) { if (yes[i] < 255) yes[i]++; if (no[i] > 2) no[i] = (no[i] >> 1) + 1; }
      if ((c = c * 2 + bit) < 256) return;
      last.unshift(c & 255); last.pop(); c = 1;
      let h = 0; hash = [0, ...last.map(l => h = Math.imul(h + l + 1, 0x2F0B4C47) | 0)];
    }
  };
  for (const b of new TextEncoder().encode(CAPS_BASIS)) for (let k = 7; k >= 0; k--) { m.p(); m.learn(b >> k & 1); }
  return m;
}
const capsMid = (lo, hi, p) => lo + Math.min(hi - lo - 1, Math.max(1, Math.floor((hi - lo) * p)));
const capsCheck = bytes => { let h = 0x811C9DC5; for (const b of bytes) h = Math.imul(h ^ b, 0x01000193); return (h ^ h >>> 24) & 0xFFFFFF; };
function capsPack(c) {
  const src = new TextEncoder().encode(JSON.stringify([c.id, c.made, c.open, c.who, c.figs, c.qs, c.ans, c.msg])), m = capsModel(), sum = capsCheck(src);
  const out = [src.length >> 8, src.length & 255, sum >> 16, sum >> 8 & 255, sum & 255];
  let lo = 0, hi = 0xFFFFFFFF;
  const top = x => Math.floor(x / 0x1000000);
  for (const b of src) for (let k = 7; k >= 0; k--) {
    const bit = b >> k & 1, mid = capsMid(lo, hi, m.p());
    if (bit) hi = mid; else lo = mid + 1;
    m.learn(bit);
    while (top(lo) === top(hi)) { out.push(top(lo)); lo = lo % 0x1000000 * 256; hi = hi % 0x1000000 * 256 + 255; }
  }
  for (let k = 0; k < 4; k++) { out.push(top(lo)); lo = lo % 0x1000000 * 256; }
  while (out.length % 5) out.push(0);
  // Alleen letters en cijfers, 7 tekens per 5 bytes: zo breekt geen enkele chat-app de link.
  let s = '1';
  for (let i = 0; i < out.length; i += 5) { let n = out.slice(i, i + 5).reduce((a, b) => a * 256 + b, 0), t = ''; for (let k = 0; k < 7; k++) { t = CAPS_ABC[n % 62] + t; n = Math.floor(n / 62); } s += t; }
  return s;
}
// Geeft een nagekeken capsule terug, of een tekst die zegt wat er scheelt
function capsUnpack(code) {
  const broken = 'De link of code is niet volledig of beschadigd. Kopieer het bericht opnieuw, helemaal tot het laatste teken.';
  try {
    if (code[0] !== '1') return /^[2-9]/.test(code) ? 'Deze capsule is gemaakt met een nieuwere versie van de app. Ververs deze pagina en probeer opnieuw.' : broken;
    const s = code.slice(1), bytes = [];
    if (s.length < 14 || s.length > 45000 || /[^0-9A-Za-z]/.test(s)) return broken;
    for (let i = 0; i + 7 <= s.length; i += 7) { let n = 0; for (const x of s.slice(i, i + 7)) n = n * 62 + CAPS_ABC.indexOf(x); if (n >= 2 ** 40) return broken; for (let k = 4; k >= 0; k--) bytes.push(Math.floor(n / 256 ** k) % 256); }
    const size = bytes[0] * 256 + bytes[1], sum = bytes[2] * 65536 + bytes[3] * 256 + bytes[4], src = new Uint8Array(size), m = capsModel();
    if (size > 32000) return broken;
    let at = 5, lo = 0, hi = 0xFFFFFFFF, x = 0;
    const next = () => { x = x % 0x1000000 * 256 + (bytes[at++] ?? 0); };
    for (let k = 0; k < 4; k++) next();
    for (let i = 0; i < size; i++) {
      let b = 0;
      for (let k = 0; k < 8; k++) {
        const mid = capsMid(lo, hi, m.p()), bit = x <= mid ? 1 : 0;
        if (bit) hi = mid; else lo = mid + 1;
        m.learn(bit); b = b * 2 + bit;
        while (Math.floor(lo / 0x1000000) === Math.floor(hi / 0x1000000)) { next(); lo = lo % 0x1000000 * 256; hi = hi % 0x1000000 * 256 + 255; }
      }
      src[i] = b;
      if (at > bytes.length + 8) return broken;
    }
    if (capsCheck(src) !== sum) return broken;
    const [id, made, open, who, figs, qs, ans, msg] = JSON.parse(new TextDecoder().decode(src));
    return capsClean({ id, made, open, who, figs, qs, ans, msg }) || broken;
  } catch { return broken; }
}
// Zoekt de code in een geplakt bericht, ook als er witruimte in sloop
function capsFind(text) {
  text = String(text).slice(0, 60000);
  const i = text.lastIndexOf('capsule='), rest = (i < 0 ? text : text.slice(i + 8)).trim();
  if (!rest) return 'Plak eerst een link of code.';
  const a = capsUnpack(rest.match(/^\w*/)[0]);
  if (typeof a !== 'string') return a;
  const b = capsUnpack(rest.replace(/[\s\u200b-\u200d\ufeff]+/g, ''));
  return i < 0 && typeof b === 'string' && !/^1\w{40,}/.test(rest) ? 'Hier zit geen tijdcapsule in. Kopieer het hele bericht uit jullie groepschat.' : b;
}

// ---------- Bewaren ----------
// S.keep.capsule is de gewone plek. Een tweede kopie onder een eigen sleutel zorgt dat een ander open tabblad met een oude stand niets wist.
const CAPS_KEY = 'imposter-capsules';
const capsAll = () => (S.keep.capsule ??= { list: [], inbox: null }).list;
const capsBy = id => capsAll().find(c => c.id === id);
const capsMirror = () => { try { const m = JSON.parse(localStorage.getItem(CAPS_KEY)); return m && Array.isArray(m.list) ? { list: m.list, gone: Array.isArray(m.gone) ? m.gone : [] } : null; } catch { return null; } };
function capsPull() {
  const k = S.keep.capsule, m = capsMirror();
  k.list = (Array.isArray(k.list) ? k.list : []);
  if (m) k.list = [...m.list, ...k.list.filter(c => c && !m.gone.includes(c.id) && !m.list.some(o => o?.id === c.id))];
  k.list = k.list.map(capsWhole).filter(Boolean);
}
// Verandert iets aan de lijst en bewaart ze. Geeft terug of het bewaren op deze gsm echt gelukt is.
function capsSave(change = () => {}, gone) {
  capsPull(); change(capsAll());
  const list = S.keep.capsule.list, old = (capsMirror()?.gone || []).filter(id => !list.some(c => c.id === id));
  const text = JSON.stringify({ list, gone: [...old, ...(gone ? [gone] : [])].slice(-200) });
  try { localStorage.setItem(CAPS_KEY, text); return localStorage.getItem(CAPS_KEY) === text; } catch { return false; }
}
const capsId = () => Array.from({ length: 8 }, () => CAPS_ABC[rnd(36)].toLowerCase()).join('');
const capsSame = (a, b) => JSON.stringify(capsClean(a)) === JSON.stringify(capsClean({ ...b, id: a.id }));

// ---------- Hulpjes voor de schermen ----------
const capsNow = () => capsBy(S.round?.id);
const capsDue = c => capsToday() >= c.open;
const capsFig = (c, i) => fig({ id: c.figs[i] });
const capsNames = c => esc(c.who.length > 4 ? c.who.slice(0, 3).join(', ') + ' en ' + (c.who.length - 3) + ' anderen' : list(c.who));
const capsPeople = c => list(c.who).length > 90 ? capsNames(c) : esc(list(c.who));
const capsCrowd = c => `<div class="duo">${c.who.slice(0, 6).map((_, i) => capsFig(c, i).replace('class="fig"', 'class="fig" style="width:min(27vw,110px)"')).join('')}</div>`;
const capsNights = n => `Nog ${n} ${n === 1 ? 'nacht' : 'nachten'} slapen`;
const capsAgo = c => { const n = capsDays(c.made, capsToday()); return n <= 0 ? 'Daar zijn jullie, nog geen dag ouder' : `Daar zijn jullie van ${n === 1 ? 'gisteren' : n + ' dagen geleden'}`; };
const capsState = c => c.opened ? 'Geopend' : capsDue(c) ? 'Mag open!' : capsDays(capsToday(), c.open) === 1 ? 'Morgen' : `Nog ${capsDays(capsToday(), c.open)} dagen`;
const capsScore = (c, i) => c.right.filter(r => r.includes(i)).length;
// Zelfde antwoord = één rij. Over jezelf praat iedereen apart.
function capsSaid(c, q) {
  const type = c.qs[q][0], rows = [];
  c.ans.forEach((a, i) => {
    const v = a[q], text = type === 'w' ? (v < 0 ? 'Niemand van ons' : c.who[v]) : type === 'j' ? (v ? 'Ja' : 'Nee') : v || 'Geen antwoord';
    const key = type === 's' ? i : type === 'w' ? v : text.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '') || text, row = rows.find(r => r.key === key);
    if (row) row.by.push(i); else rows.push({ key, text, by: [i], face: type === 'w' ? v : i });
  });
  return rows.sort((a, b) => b.by.length - a.by.length);
}
const capsLines = (c, q) => capsSaid(c, q).map(r => `<li><b>${esc(r.text)}</b><small>${r.by.map(i => esc(c.who[i])).join(', ')}${c.right[q].includes(r.by[0]) ? ' <span class="tag">Klopte</span>' : ''}</small></li>`).join('');

// Een link naar deze pagina heeft alleen zin als anderen ze kunnen openen. In een venster binnen een andere site werkt alleen de code.
const capsLinked = () => { try { return self === top && /^https?:$/.test(location.protocol); } catch { return false; } };
const capsShare = c => {
  const code = 'capsule=' + capsPack(c), head = `Onze tijdcapsule van ${capsSay(c.made)}, met ${list(c.who)}. Mag open op ${capsSay(c.open)}. Bewaar dit bericht goed!`;
  return capsLinked() ? `${head}\n\n${location.origin}${location.pathname}#${code}` : `${head}\n\nOpenen: kies in de app “Tijdcapsule”, tik op “Ik kreeg een link of code” en plak dit bericht.\n\n${code}`;
};
const capsWord = () => capsLinked() ? 'link' : 'code';

// ---------- Een ontvangen capsule ----------
function capsReceive(got) {
  if (typeof got === 'string') return tell('Deze capsule gaat niet open', got);
  const have = capsBy(got.id), view = () => {
    stopClock(); S.game = 'capsule'; S.part = 'beleven';
    if (have && capsSame(have, got)) { S.round = { id: have.id }; S.screen = 'vault'; return true; }
    S.keep.capsule.inbox = got; S.round = { inbox: true }; S.screen = 'incoming';
  };
  if (S.round && game()?.stopText?.() !== '') { // er is echt iets bezig
    if (!(have && capsSame(have, got))) S.keep.capsule.inbox = got;
    return ask('Er kwam een tijdcapsule binnen', 'Op deze gsm is nog iets bezig. Bekijk je de capsule nu, dan vervalt dat. Later kan ook: ze wacht op de startpagina van Tijdcapsule.', 'Bekijk de capsule', () => { view(); render(); });
  }
  if (view()) tell('Deze capsule staat al op deze gsm', 'Er is niets veranderd. De link in jullie groepschat werkt dus.');
}
// Leest #capsule=... en haalt het meteen uit de adresbalk
function capsHash() {
  const h = location.hash;
  if (!/^#capsule=/.test(h)) return null;
  try { history.replaceState(history.state, '', location.pathname + location.search); } catch { try { location.hash = ''; } catch {} }
  return capsFind(h);
}
// De app stond al open en iemand tikt op een link: de terugknop-code van de kern mag dan niet meelopen, anders denkt die dat je terugging.
const capsLate = e => { const got = capsHash(); if (!got) return; e.stopImmediatePropagation(); setTimeout(() => { dlg.close(); capsReceive(got); render(); }, 0); };
window.addEventListener('popstate', capsLate, true);
window.addEventListener('hashchange', capsLate, true);
// Blijf gelijk met andere tabbladen, en met de kalender als het middernacht wordt
let capsDay = capsToday();
const capsRefresh = () => {
  if (S.game !== 'capsule' || !S.keep.capsule) return;
  if (S.round?.id && !capsNow()) { S.round = null; S.screen = 'intro'; return render(); }
  if (['intro', 'vault'].includes(S.screen) && !app.querySelector('input:focus') && !document.querySelector('dialog[open]')) render();
};
window.addEventListener('storage', e => { if (e.key === CAPS_KEY && S.keep.capsule) { S.keep.capsule.list = []; capsPull(); capsRefresh(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.keep.capsule) { capsPull(); if (capsDay !== capsToday()) { capsDay = capsToday(); capsRefresh(); } } });
setInterval(() => { if (capsDay !== capsToday()) { capsDay = capsToday(); capsRefresh(); } }, 5000);
// De datumkiezer staat op de startpagina en valt buiten de gewone tekstvelden
const capsPickDate = e => { if (e.target.id !== 'caps-date') return; opt().date = e.target.value; save(); document.getElementById('caps-when').textContent = capsWhenText(); };
app.addEventListener('input', capsPickDate); app.addEventListener('change', capsPickDate);
app.addEventListener('focusin', e => { if (e.target.id === 'caps-code') e.target.select(); });

// ---------- Vullen ----------
function capsAsk(r, type) {
  const long = capsDays(capsToday(), r.open) >= 150, all = CAPS_VRAGEN[type].filter(q => (long || q[0] !== '*') && !r.raw.includes(q));
  const q = fresh(all.length ? all : CAPS_VRAGEN[type]);
  r.raw.push(q);
  let text = q.replace('*', '');
  if (/\bX\b/.test(text)) { if (!r.deck.length) r.deck = shuffle(S.players.map((_, i) => i)); const n = r.who[r.deck.pop()]; text = text.replace(/\bX\b/g, () => n); }
  return [type, text];
}
const capsLoad = r => { const v = r.ans[r.turn][r.q]; r.draft = [r.q < r.qs.length ? (typeof v === 'string' ? v : '') : r.msg[r.turn]]; r.step++; };
const capsKeepText = r => { // het getypte antwoord bijhouden bij Volgende en Vorige
  const t = r.draft[0] || '';
  if (r.q === r.qs.length) r.msg[r.turn] = capsTidy(t, CAPS_NOTA); else if ('ts'.includes(r.qs[r.q][0])) r.ans[r.turn][r.q] = capsTidy(t, CAPS_TEKST);
};

const capsShelf = () => {
  const k = S.keep.capsule ??= { list: [], inbox: null }, order = c => c.opened ? 2 : capsDue(c) ? 0 : 1;
  const row = (a, v, name, small, tag, on) => `<button class="fix" data-a="${a}" data-v="${v}"><span>${name}<small>${small}</small></span><span class="tag${on ? ' caps-due' : ''}">${tag}</span></button>`;
  const all = [...k.list].sort((a, b) => order(a) - order(b) || (a.open < b.open ? -1 : a.open > b.open ? 1 : 0));
  return (k.inbox ? row('seeinbox', '1', 'Binnengekomen capsule', capsNames(k.inbox), 'Nog niet bewaard') : '')
    + all.map(c => row('vault', c.id, `Capsule van ${capsSay(c.made)}`, capsNames(c) + (c.safe || c.opened ? '' : '<br>Nog geen reservekopie'), capsState(c), !c.opened && capsDue(c))).join('');
};

GAMES.push({
  id: 'capsule', group: 'beleven', name: 'Tijdcapsule', min: 2, time: '15 minuten',
  pitch: 'Voorspel in het geheim de toekomst. Later lees je alles terug.',
  steps: [
    ['Voorspel in het geheim', 'Geef de gsm door. Iedereen krijgt dezelfde vragen over de groep en over zichzelf, en antwoordt zonder dat iemand meekijkt.'],
    ['Schrijf een boodschap', 'Laat iets na voor de groep van later: een groet, een bekentenis of goede raad. Overslaan mag.'],
    ['Verzegel de capsule', 'Ze blijft dicht tot de datum die jullie samen kiezen. Hier op deze pagina zie je hoelang nog.'],
    ['Bewaar een reservekopie', 'De capsule staat alleen in de browser van deze gsm, niet op internet. Wis je de browsergegevens, dan is ze weg. Op een iPhone ruimt Safari ze zelfs vanzelf op als je de app een week niet opent. Stuur daarom de kopie die de app maakt naar jullie groepschat: die gaat op elke gsm open.'],
    ['Maak ze samen open', 'Lees elke vraag voor, kijk wie wat zei en duid aan wat klopte. Zo weet je wie de beste voorspeller is.']
  ],
  points: 'Elke voorspelling die uitkomt is 1 punt. Een capsule te vroeg openen kan, maar dan moet je jezelf nog in de spiegel durven aankijken.',
  defaults: { when: 'jaar', n: 5, date: '' },
  options() {
    const own = opt().when === 'zelf';
    return `<section><h2>Wanneer mag ze open?</h2><div class="opts">${[['maand', 'Over een maand'], ['half', 'Over 6 maanden'], ['jaar', 'Over een jaar'], ['oud', 'Volgende oudejaarsavond'], ['zelf', 'Andere datum']].map(([v, t]) => press('opt', 'when:' + JSON.stringify(v), opt().when === v, t)).join('')}</div>
${own ? `<input type="date" id="caps-date" class="caps-date" aria-label="Openen op" value="${esc(opt().date)}" min="${capsMorrow()}" max="${+capsToday().slice(0, 4) + 50}-12-31">` : ''}<p class="note" id="caps-when">${capsWhenText()}</p></section>`
      + choice('Hoeveel vragen per speler?', 'n', [[3], [5], [7]], 'Daarna mag iedereen nog een vrije boodschap schrijven.')
      + `<section><h2>Van een andere gsm?</h2>${link('paste', 'Ik kreeg een link of code')}</section>`;
  },
  hide: { write: 'pass', note: 'pass' },
  // Tekst bij Stoppen en de terugknop. Leeg betekent: er gaat niets verloren, dus niet vragen.
  stopText() {
    const s = S.screen;
    if (s === 'backup' || s === 'sealed') return S.round.sent || capsNow()?.safe ? '' : S.round.loose ? 'Deze gsm kon de capsule niet bewaren. Zonder reservekopie ben je ze kwijt.' : 'De capsule is bewaard op deze gsm, maar jullie hebben nog geen reservekopie.';
    if (['vault', 'incoming', 'paste', 'opened', 'ask', 'answers', 'letter', 'final'].includes(s)) return '';
    return 'Wat nu bezig is, vervalt.';
  },
  start() {
    const open = capsWhen(opt());
    if (!open) return tell('Kies eerst een datum', 'Een dag na vandaag, hoogstens 50 jaar ver. Anders wordt het een heel lange afspraak.');
    capsAll();
    const r = S.round = { open, turn: 0, step: 0, q: 0, who: S.players.map(p => capsTidy(nameOf(p), 14) || 'Speler'), raw: [], deck: [], draft: [], msg: S.players.map(() => ''), qs: [] };
    r.qs = CAPS_MIX.slice(0, opt().n).map(t => capsAsk(r, t));
    r.ans = S.players.map(() => r.qs.map(() => null));
    S.screen = 'pass';
  },
  boot() {
    const k = S.keep.capsule;
    if (k) { k.inbox = capsClean(k.inbox); } else S.keep.capsule = { list: [], inbox: null };
    capsPull();
    const lost = S.game === 'capsule' && (S.round?.id ? !capsNow() : S.screen === 'incoming' ? !S.keep.capsule.inbox : false);
    if (lost) { S.round = null; S.screen = 'intro'; }
    const got = capsHash();
    if (got) return capsReceive(got);
    // Mag er een capsule open? Zeg het één keer, maar val niet binnen midden in een spel.
    const due = !S.round && capsAll().find(c => capsDue(c) && !c.opened && !c.told);
    if (!due) return;
    capsSave(() => { capsBy(due.id).told = true; });
    ask('Jullie tijdcapsule mag open!', `Verzegeld op ${capsSay(due.made)} door ${list(due.who)}. Is iedereen er?`, 'Naar de capsule', () => { S.game = 'capsule'; S.part = 'beleven'; S.round = { id: due.id }; S.screen = 'vault'; render(); });
  },
  views: {
    // De gewone startpagina, met de bewaarde capsules meteen onder de prent
    intro() {
      const l = capsShelf(), page = VIEW.intro();
      return l ? page.replace('<div class="body">', b => `<div class="body caps-shelf"><div class="in"><section><h2>Jullie capsules</h2>${l}</section></div></div>${b}`) : page;
    },
    pass() {
      const r = S.round, back = r.q > 0;
      return passTo(S.players[r.turn], back ? 'Nog even verder. Geef de gsm aan' : 'Geef de gsm aan', 'write', back ? 'Verder invullen' : 'Mijn voorspellingen', `<p>${back ? 'Je antwoorden zijn bewaard.' : 'Laat niemand meekijken. Je antwoorden blijven geheim tot de capsule opengaat.'}</p>`);
    },
    write() {
      const r = S.round, [type, text] = r.qs[r.q], v = r.ans[r.turn][r.q], own = 'ts'.includes(type);
      const field = type === 'w' ? pickList(S.players, v === null || v < 0 ? [] : [S.players[v].id]) + `<button class="caps-none" data-a="pick" data-v="0" aria-pressed="${v === -1}">Niemand van ons</button>`
        : type === 'j' ? `<div class="caps-two">${[[1, 'Ja'], [0, 'Nee']].map(([x, l]) => `<button data-a="judge" data-v="${x}" aria-pressed="${v === x}">${l}</button>`).join('')}</div>`
        : `<div class="write caps-write"><textarea id="w-0" data-w="0" maxlength="${CAPS_TEKST}" rows="2" aria-label="Jouw voorspelling" placeholder="${type === 's' ? 'Tegen dan…' : 'Ik voorspel…'}" enterkeyhint="done">${esc(r.draft[0] || '')}</textarea></div>`;
      return `<div class="stage" style="flex:1"><div class="in"><p>Vraag ${r.q + 1} van ${r.qs.length}${type === 's' ? ', over jezelf' : ''}</p><h1 class="caps-q" style="--n:${longest(text)}" tabindex="-1">${esc(text)}</h1>${field}</div></div>
${dock(go('forth', own || v !== null ? 'Volgende' : type === 'w' ? 'Duid eerst iemand aan' : 'Kies ja of nee', !own && v === null), (r.q ? link('prev', 'Vorige') : '') + (r.turn ? '' : link('swap', 'Andere vraag')))}`;
    },
    note() {
      const r = S.round;
      return `<div class="stage" style="flex:1"><div class="in"><p>Tot slot</p><h1 class="caps-q" tabindex="-1">Schrijf iets aan de groep van later</h1><p>Een groet, een bekentenis of goede raad. Het wordt voorgelezen als de capsule opengaat. Leeg laten mag.</p>
<div class="write caps-write"><textarea id="w-0" data-w="0" maxlength="${CAPS_NOTA}" aria-label="Jouw boodschap" placeholder="Lieve allemaal,">${esc(r.draft[0] || '')}</textarea></div></div></div>
${dock(go('done', 'Klaar, verberg alles'), link('prev', 'Vorige'))}`;
    },
    ready() {
      const r = S.round;
      return `<div class="stage solo"><div class="in"><p>Iedereen is klaar</p><h1 class="question long" tabindex="-1">Leg allemaal een vinger op de gsm</h1><p>Tel samen af van drie en verzegel de capsule. Ze gaat pas weer open op <b>${capsSay(r.open)}</b>.</p>${poster('capsule', 'fig')}</div></div>
${dock(go('seal', 'Verzegel de capsule'), LEAVE)}`;
    },
    sealed() {
      const c = capsNow(), n = capsDays(capsToday(), c.open);
      return `<div class="stage solo">${snips('val')}<div class="in"><h1 tabindex="-1">Verzegeld!</h1><p>Nog ${n} ${n === 1 ? 'nacht' : 'nachten'} slapen, tot <b>${capsSay(c.open)}</b>. Wie nu al wil spieken, heeft pech.</p>${poster('capsule', 'fig')}</div></div>
${dock(go('veilig', 'Maak een reservekopie'))}`;
    },
    backup() {
      const r = S.round, c = capsNow(), w = capsWord(), text = capsShare(c), fresh = r.fresh, share = !!navigator.share && !r.noShare;
      const said = { deel: ['Doorgestuurd? Kijk even na', 'Staat het bericht in de groepschat? ' + (w === 'link' ? 'Tik dan zelf eens op de link om te zien of alles werkt.' : 'Kijk of de code er helemaal in staat, tot het laatste teken.')], kopie: ['Gekopieerd!', `Plak het bericht nu in jullie groepschat, of mail het naar jezelf. De app kan niet zien of je dat doet.`], zelf: ['Kopieer het bericht zelf', 'Automatisch kopiëren mag hier niet. Tik in het vak, kies Alles selecteren en Kopiëren, en plak het in jullie groepschat.'] }[r.sent];
      return `<div class="stage"><div class="in"><h1 tabindex="-1">${said ? said[0] : fresh ? 'Stuur nu een reservekopie' : 'Stuur een reservekopie'}</h1><p>${said ? said[1] : `Eén bericht in jullie groepschat, met de hele capsule erin. Raakt deze gsm ze kwijt, dan open je ze gewoon met die ${w}.`}</p></div></div>
<div class="body"><div class="in">${r.show || r.sent === 'zelf' ? `<section><h2>Het bericht</h2><textarea id="caps-code" class="caps-code" readonly aria-label="Bericht met de capsule">${esc(text)}</textarea></section>` : ''}
<section><h2>Waarom is dat nodig?</h2>${r.loose ? '<p><b>Deze gsm laat de app hier niets bewaren.</b> Zonder reservekopie is de capsule weg zodra je dit venster sluit.</p>' : `<p>De capsule staat alleen in de browser van deze gsm, nergens op internet. Wis je de browsergegevens of koop je een nieuwe gsm, dan is ze weg. Op een iPhone ruimt Safari zulke gegevens zelfs vanzelf op als je deze app een week niet opent, dus daar is een reservekopie echt nodig.</p>`}</section>
<section><h2>Kan iemand spieken?</h2><p>In het bericht zie je alleen wie meedeed en wanneer de capsule open mag. De antwoorden staan er onleesbaar in, maar wie de ${w} opent, kan de app overhalen om te vroeg te openen. Spreek dus af dat niemand dat doet.</p>${text.length > 3500 ? `<p class="note">Jullie schreven veel: het bericht telt ${text.length} tekens. Sommige chats knippen zoiets af. WhatsApp en mail zijn een goede keuze. ${w === 'link' ? 'Tik daarna zelf eens op de link om te controleren.' : 'Kijk na of het einde er ook in staat.'}</p>` : ''}</section></div></div>
${r.sent ? dock(go('finish', 'Klaar'), link('copy', 'Kopieer opnieuw') + (r.show || r.sent === 'zelf' ? '' : link('show', 'Toon bericht')))
        : dock(share ? go('send', 'Stuur naar de groep') : go('copy', 'Kopieer het bericht'), (share ? link('copy', 'Kopieer') : '') + (r.show ? '' : link('show', 'Toon bericht')) + link('skip', fresh ? 'Overslaan' : 'Terug'))}`;
    },
    vault() {
      const c = capsNow(), n = capsDays(capsToday(), c.open), due = capsDue(c);
      const h = c.opened ? 'Deze capsule is open' : due ? 'De capsule mag open!' : capsNights(n);
      return `<div class="stage solo caps-vault"><div class="in"><h1 class="question" style="--n:${longest(h)}" tabindex="-1">${h}</h1><p>${c.opened ? `Geopend op ${capsSay(c.opened)}. ` : due ? 'Roep iedereen erbij en leg de gsm in het midden. ' : `Ze gaat open op ${capsSay(c.open, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}. `}Verzegeld op ${capsSay(c.made)} door ${capsPeople(c)}.</p>${poster('capsule', 'fig')}</div></div>
<div class="body caps-tools"><div class="in">${c.safe || c.opened ? '' : '<p><b>Nog geen reservekopie.</b> Wis je de browsergegevens, dan is de capsule weg.</p>'}<p>${link('backup', 'Stuur een reservekopie')}${c.opened ? link('unseal', 'Lees opnieuw voor') : due ? '' : link('early', 'Toch nu openen')}${link('trash', 'Weggooien')}</p></div></div>
${dock(c.opened ? go('result', 'Toon alle antwoorden') : due ? go('unseal', 'Maak de capsule open') : go('home', 'Laat ze nog dicht'), c.opened || due ? link('home', 'Terug') : '')}`;
    },
    incoming() {
      const c = S.keep.capsule.inbox, have = capsBy(c.id);
      return `<div class="stage solo"><div class="in"><h1 class="question long" tabindex="-1">${have ? 'Je hebt al zo’n capsule, maar met andere inhoud' : 'Er kwam een tijdcapsule binnen'}</h1><p>Van ${capsPeople(c)}, verzegeld op ${capsSay(c.made)}. ${capsDue(c) ? `Ze mag open sinds ${capsSay(c.open)}.` : `Ze gaat open op ${capsSay(c.open)}.`}</p>${have ? '<p><b>Je eigen capsule blijft staan</b>, tenzij je ze vervangt.</p>' : ''}${capsCrowd(c)}</div></div>
${dock(go('keep', have ? 'Bewaar ze ernaast' : 'Bewaar op deze gsm'), (have ? link('replace', 'Vervang de oude') : '') + link('drop', 'Niet bewaren'))}`;
    },
    paste: () => `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Plak de link of code</h1><p>Kopieer het hele bericht uit jullie groepschat en plak het hieronder.</p><div class="write caps-write"><textarea id="w-0" data-w="0" aria-label="Link of code" placeholder="Houd je vinger hier en kies Plakken" autocapitalize="off" autocomplete="off" spellcheck="false">${esc(S.round.draft[0] || '')}</textarea></div></div></div>
${dock(go('fetch', 'Haal ze binnen'), link('home', 'Terug'))}`,
    // ---------- Openen en voorlezen ----------
    opened() {
      const c = capsNow();
      return `<div class="stage solo"><div class="in"><p>Verzegeld op ${capsSay(c.made)}</p><h1 class="question" tabindex="-1">${capsAgo(c)}</h1><p>${c.who.length} voorspellers, ${c.qs.length} ${c.qs.length === 1 ? 'vraag' : 'vragen'}. Kies iemand met een mooie stem om voor te lezen.</p>${feest(capsCrowd(c))}</div></div>${dock(go('nextask', 'Begin met voorlezen'), LEAVE)}`;
    },
    ask() {
      const c = capsNow(), q = S.round.q, t = c.qs[q][1];
      return `<div class="stage solo"><div class="in"><p>Vraag ${q + 1} van ${c.qs.length}</p><h1 class="question long" style="--n:${longest(t)}" tabindex="-1">${esc(t)}</h1><p>${c.qs[q][0] === 's' ? 'Iedereen antwoordde over zichzelf. Weet je nog wat je schreef?' : 'Weet je nog wat je antwoordde? Zeg het eerst, en kijk dan.'}</p>${capsCrowd(c)}</div></div>${dock(go('answers', 'Toon de antwoorden'), LEAVE)}`;
    },
    answers() {
      const c = capsNow(), q = S.round.q, last = q + 1 === c.qs.length;
      return `<div class="stage" style="flex:1"><div class="in"><h1 class="caps-q" style="--n:${longest(c.qs[q][1])}" tabindex="-1">${esc(c.qs[q][1])}</h1><p>Wat klopte er? Duid het aan. Twijfel je, beslis dan samen.</p>
<ul class="caps-said">${capsSaid(c, q).map(r => { const on = c.right[q].includes(r.by[0]); return `<li><button data-a="mark" data-v="${r.by.join('-')}" aria-pressed="${on}">${r.face < 0 ? '<span></span>' : capsFig(c, r.face)}<span><b>${esc(r.text)}</b><small>${c.qs[q][0] === 's' ? 'Over zichzelf: ' : r.by.length > 1 ? 'Dat zeiden ' : 'Dat zei '}${esc(list(r.by.map(i => c.who[i])))}</small></span><span class="tag">${on ? 'Klopte!' : 'Klopte het?'}</span></button></li>`; }).join('')}</ul></div></div>
${dock(go('nextask', !last ? 'Volgende vraag' : c.msg.some(Boolean) ? 'Nu de boodschappen' : 'Wie voorspelde het best?'), LEAVE)}`;
    },
    letter() {
      const c = capsNow(), all = c.msg.map((_, i) => i).filter(i => c.msg[i]), i = all[S.round.m];
      return `<div class="stage solo"><div class="in"><p><b>${esc(c.who[i])}</b> schreef aan jullie</p><h1 class="caps-letter" tabindex="-1">“${esc(c.msg[i])}”</h1>${capsFig(c, i)}</div></div>${dock(go('nextletter', S.round.m + 1 < all.length ? 'Volgende boodschap' : 'Wie voorspelde het best?'), LEAVE)}`;
    },
    final() {
      const c = capsNow(), order = c.who.map((_, i) => i).sort((a, b) => capsScore(c, b) - capsScore(c, a)), max = capsScore(c, order[0]), best = order.filter(i => capsScore(c, i) === max);
      const all = best.length === c.who.length, h = !max ? 'Niemand zag het aankomen' : all ? 'Jullie voorspellen allemaal even goed' : `${list(best.map(i => c.who[i]))} ${best.length > 1 ? 'zagen' : 'zag'} het aankomen`;
      return `<div class="stage"><div class="in" style="text-align:center"><h1 style="--n:${longest(h)}" class="caps-win" tabindex="-1">${esc(h)}</h1><p style="margin-inline:auto">${max ? `${max} van de ${c.qs.length} juist.` : 'Geen enkele voorspelling klopte. De toekomst blijft een verrassing.'}</p>${feest(`<div class="duo ${best.length > 2 || !max ? 'small' : ''}">${(max ? best : order).slice(0, 8).map(i => capsFig(c, i)).join('')}</div>`)}</div></div>
<div class="body"><div class="in">${max ? `<section><h2>De voorspellers</h2><ol class="rows">${order.map(i => `<li>${capsFig(c, i)}<b>${esc(c.who[i])}</b><span class="num">${capsScore(c, i)}</span></li>`).join('')}</ol></section>` : ''}
${c.qs.map((q, i) => `<section><h2 class="caps-h">${esc(q[1])}</h2><ul class="caps-list">${capsLines(c, i)}</ul></section>`).join('')}
${c.msg.some(Boolean) ? `<section><h2>De boodschappen</h2><ul class="caps-list">${c.msg.map((m, i) => m ? `<li>${esc(m)}<small>${esc(c.who[i])}</small></li>` : '').join('')}</ul></section>` : ''}</div></div>
${dock(go('home', 'Naar jullie capsules'))}`;
    }
  },
  actions: {
    stop() {
      const t = GAMES.find(g => g.id === 'capsule').stopText(), out = () => { leave(); render(); };
      if (t) ask('Wil je stoppen?', t, 'Stoppen', out); else leave();
    },
    // Vullen
    write() { const r = S.round; S.screen = r.q < r.qs.length ? 'write' : 'note'; },
    pick(v) { const i = S.players.findIndex(p => p.id === +v); S.round.ans[S.round.turn][S.round.q] = i; }, // 0 is niemand: dat wordt -1
    judge(v) { S.round.ans[S.round.turn][S.round.q] = +v; },
    swap() { const r = S.round; r.qs[r.q] = capsAsk(r, r.qs[r.q][0]); r.ans[r.turn][r.q] = null; capsLoad(r); },
    prev() { const r = S.round; capsKeepText(r); r.q--; capsLoad(r); S.screen = 'write'; },
    forth() {
      const r = S.round;
      capsKeepText(r);
      if (r.ans[r.turn][r.q] === '') return tell('Nog niets ingevuld', 'Ook een wilde gok telt. Die zijn later het grappigst.');
      r.q++; capsLoad(r); S.screen = r.q < r.qs.length ? 'write' : 'note';
    },
    done() {
      const r = S.round;
      capsKeepText(r); r.q = 0;
      if (++r.turn < S.players.length) { capsLoad(r); S.screen = 'pass'; } else { r.draft = []; S.screen = 'ready'; }
    },
    seal() {
      const r = S.round, c = capsWhole({ id: capsId(), made: capsToday(), open: r.open, who: r.who, figs: S.players.map(p => p.id), qs: r.qs, ans: r.ans, msg: r.msg });
      const kept = capsSave(l => l.push(c));
      try { navigator.storage?.persist?.().catch(() => {}); } catch {} // vraagt de browser om de gegevens niet vanzelf op te ruimen
      beep(520, 120); setTimeout(() => beep(780, 400), 160);
      S.round = { id: c.id, fresh: true, loose: !kept }; S.screen = 'sealed';
    },
    veilig() { S.screen = 'backup'; },
    // Reservekopie
    backup() { S.round = { id: S.round.id }; S.screen = 'backup'; },
    show() { S.round.show = true; },
    sent(how) { const r = S.round; r.sent = how; if (how !== 'zelf') capsSave(() => { capsNow().safe = true; }); lock(350); },
    send() {
      const r = S.round;
      navigator.share({ text: capsShare(capsNow()) }).then(() => { if (S.round === r) { this.sent('deel'); render(); } }, e => {
        if (S.round !== r || e?.name === 'AbortError') return; // zelf geannuleerd: gewoon opnieuw proberen
        r.noShare = true; this.copy();
      });
    },
    copy() {
      const r = S.round, text = capsShare(capsNow()), end = how => { if (S.round !== r) return; this.sent(how); render(); if (how === 'zelf') document.getElementById('caps-code')?.focus(); };
      const old = () => { // oudere manier, mag soms wel in een afgesloten venster
        const t = document.createElement('textarea'); let ok = false;
        t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; t.readOnly = true; document.body.append(t); t.select(); t.setSelectionRange(0, text.length);
        try { ok = document.execCommand('copy'); } catch {}
        t.remove(); end(ok ? 'kopie' : 'zelf');
      };
      try { navigator.clipboard.writeText(text).then(() => end('kopie'), old); } catch { old(); }
    },
    skip() {
      const r = S.round, out = () => { S.round = { id: r.id }; S.screen = 'vault'; };
      if (!r.fresh) return out();
      ask('Zonder reservekopie verder?', r.loose ? 'Deze gsm bewaart hier niets. Sluit je dit venster, dan is alles wat jullie schreven weg.' : 'Dan hangt alles af van deze ene browser. Het zou zonde zijn als de capsule tegen dan weg is.', 'Toch overslaan', () => { out(); render(); });
    },
    finish() { S.round = { id: S.round.id }; S.screen = 'vault'; },
    // Bekijken, binnenhalen, weggooien
    vault(v) { S.round = { id: v }; S.screen = 'vault'; },
    trash() {
      const c = capsNow();
      ask('Deze capsule weggooien?', c.safe ? 'Ze verdwijnt van deze gsm. Met het bericht in jullie groepschat kun je ze terughalen.' : 'Er is geen reservekopie: alles wat jullie schreven, is dan voorgoed weg.', 'Weggooien', () => { capsSave(l => { S.keep.capsule.list = l.filter(o => o.id !== c.id); }, c.id); leave(); render(); });
    },
    paste() { S.round = { draft: [] }; S.screen = 'paste'; },
    fetch() { const got = capsFind(S.round.draft[0] || ''); if (typeof got !== 'string') S.round = null; capsReceive(got); },
    seeinbox() { S.round = { inbox: true }; S.screen = 'incoming'; },
    keep() {
      const k = S.keep.capsule, c = capsWhole(capsBy(k.inbox.id) ? { ...k.inbox, id: capsId() } : k.inbox);
      c.safe = c.told = true; // het bericht bestaat al, en je weet nu dat ze er is
      const kept = capsSave(l => l.push(c));
      k.inbox = null; S.round = { id: c.id }; S.screen = 'vault';
      if (!kept) tell('Deze gsm bewaart hier niets', 'Je kunt de capsule nu bekijken, maar na het sluiten van dit venster is ze weg. Gooi het bericht dus niet weg.');
    },
    replace() {
      ask('De oude capsule vervangen?', 'Wat er nu op deze gsm staat, is dan weg. Weet je niet zeker welke de juiste is, bewaar ze dan naast elkaar.', 'Vervangen', () => {
        const k = S.keep.capsule, c = capsWhole(k.inbox);
        c.safe = c.told = true;
        capsSave(l => { S.keep.capsule.list = l.map(o => o.id === c.id ? c : o); });
        k.inbox = null; S.round = { id: c.id }; S.screen = 'vault'; render();
      });
    },
    drop() { ask('Niet bewaren?', 'Je kunt de capsule later opnieuw binnenhalen met hetzelfde bericht.', 'Niet bewaren', () => { S.keep.capsule.inbox = null; leave(); render(); }); },
    // Openen
    early() {
      const c = capsNow(), n = capsDays(capsToday(), c.open);
      ask('Ho, nog niet!', `Jullie spraken ${capsSay(c.open)} af. Dat is nog ${n} ${n === 1 ? 'nacht' : 'nachten'}. ${CAPS_PLAAG[rnd(CAPS_PLAAG.length)]}`, 'Toch openen', () => { this.unseal(); render(); });
    },
    unseal() {
      const id = S.round.id;
      capsSave(() => { const c = capsBy(id); c.opened ||= capsToday(); c.told = true; });
      beep(780, 120); setTimeout(() => beep(1040, 400), 160);
      S.round = { id, q: -1, m: -1, step: 0 }; S.screen = 'opened';
    },
    answers() { S.screen = 'answers'; },
    mark(v) {
      const q = S.round.q, by = v.split('-').map(Number);
      capsSave(() => { const c = capsNow(), on = c.right[q].includes(by[0]); c.right[q] = on ? c.right[q].filter(i => !by.includes(i)) : [...c.right[q], ...by]; });
    },
    nextask() { const r = S.round, c = capsNow(); r.step++; if (++r.q < c.qs.length) S.screen = 'ask'; else this.nextletter(); },
    nextletter() { const r = S.round; r.step++; if (++r.m < capsNow().msg.filter(Boolean).length) S.screen = 'letter'; else { beep(990, 500); S.screen = 'final'; } },
    result() { S.round = { id: S.round.id }; S.screen = 'final'; }
  }
});
