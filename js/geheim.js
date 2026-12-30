// Motor voor spellen met een geheime rol: kaarten doorgeven, wijzen, onthullen, raden, uitslag.
// Imposter, Undercover, De spion en De valse kunstenaar vullen alleen de verschillen in.
const PTS_CAUGHT = 1, PTS_ESCAPE = 2, PTS_GUESS = 1;
const maxSecret = () => Math.max(1, Math.floor((S.players.length - 1) / 2));
const secretCount = () => Math.min(opt().traitors ?? 1, maxSecret());
const order = r => S.players.map((_, i) => S.players[(r.start + i) % S.players.length]);
const now = () => S.players[S.round.turn];

// accused: wie volgens de groep de meeste vingers kreeg (leeg bij gelijke stand).
// early: de spion heeft zichzelf bekendgemaakt om te gokken.
function settle(r) {
  const caught = r.early ? r.traitors.filter(id => !r.guess[id]) : r.traitors.filter(id => r.accused.includes(id));
  const gain = Object.fromEntries(S.players.map(({ id }) => [id, !r.traitors.includes(id) ? caught.length * PTS_CAUGHT
    : !caught.includes(id) ? PTS_ESCAPE : r.guess[id] ? PTS_GUESS : 0]));
  return { caught, gain };
}
const guessers = r => r.early ? r.traitors : settle(r).caught;
function finish() {
  stopClock();
  const { gain } = settle(S.round);
  S.players.forEach(p => addScore(p.id, gain[p.id]));
  S.screen = 'result';
}

function secretGame(g) {
  const the = many => 'de ' + (many ? g.role.many : g.role.one);
  const scene = () => g.scene?.(S.round) ?? '';
  const traitorsOption = () => {
    const m = maxSecret();
    return choice('Aantal ' + g.role.many, 'traitors', Array.from({ length: m }, (_, i) => [i + 1]),
      m === 1 ? 'Vanaf 5 spelers kun je er 2 kiezen.' : cap(g.role.many) + ' weten niet van elkaar wie ze zijn.', secretCount());
  };
  return {
    pointScreen: 'point', accuseScreen: 'accuse', traitorsOption, options: () => '', afterCards: 'talk',
    ...g,
    start() {
      S.round = {
        ...g.deal(), turn: 0, accused: [], guess: {}, start: rnd(S.players.length),
        traitors: shuffle(S.players.map(p => p.id)).slice(0, g.single ? 1 : secretCount())
      };
      S.screen = 'pass';
    },
    views: {
      pass: () => passTo(now(), 'Geef de gsm aan', 'show', 'Toon mijn kaart'),
      card() {
        // Alle rollen krijgen bewust dezelfde kleur en opbouw, zodat meekijkers niets merken.
        const r = S.round, [top, main, foot] = g.card(r, r.traitors.includes(now().id));
        return `<div class="hand"><div class="card"><div><p>${esc(top)}</p><h1 class="fit" style="--n:${longest(main)}" tabindex="-1">${esc(main)}</h1><p>${esc(foot)}</p></div></div></div>
<div class="in" style="padding-bottom:24px">${go('hide', r.turn === S.players.length - 1 ? 'Verberg mijn kaart' : 'Verberg en geef door')}</div>`;
      },
      talk() {
        const r = S.round, k = r.traitors.length, o = order(r);
        return `<div class="stage"><div class="in"><h1 tabindex="-1">${esc(nameOf(o[0]))} begint</h1>
<p>Er ${k > 1 ? `zijn ${k} ${g.role.many}` : `is 1 ${g.role.one}`} onder jullie. Dit is de volgorde:</p>
<ol class="cast">${o.map((p, i) => `<li>${fig(p)}<span>${esc(nameOf(p))}</span>${i ? '' : '<br><span class="tag">begint</span>'}</li>`).join('')}</ol></div></div>
<div class="body"><div class="in"><section><h2>Geef om beurt een hint</h2><p>${g.talkText}</p></section></div></div>${dock(go('topoint', 'Klaar om te wijzen'), LEAVE)}`;
      },
      point: () => `<div class="stage solo"><div class="in"><h1 tabindex="-1">${S.round.timeUp ? 'De tijd is om!' : 'Klaar om te wijzen?'}</h1>
<p>Leg de gsm in het midden. De app telt af van 3. Bij “Wijs!” wijst iedereen tegelijk naar wie hij of zij verdenkt${S.round.traitors.length > 1 ? ', elk naar één speler' : ''}.</p>
${scene() || crowd()}</div></div>${dock(go('count', 'Tel af'), (S.round.timeUp || g.afterCards ? '' : link('back', 'Terug')) + LEAVE)}`,
      accuse() {
        const r = S.round, k = r.traitors.length, n = r.accused.length;
        return `<div class="stage" style="flex:1"><div class="in"><h1 tabindex="-1">Wie kreeg de meeste vingers?</h1>
<p>${k > 1 ? `Duid tot ${k} spelers aan: die met de meeste vingers. Staan spelers gelijk voor de laatste plaats, duid hen dan niet aan.` : 'Duid die speler aan. Staan er twee gelijk, kies dan “Gelijke stand”.'}</p>
<ul class="pick">${S.players.map(p => `<li><button data-a="pick" data-v="${p.id}" aria-pressed="${r.accused.includes(p.id)}">${fig(p)}${esc(nameOf(p))}</button></li>`).join('')}</ul></div></div>
${dock(go('reveal', n ? 'Onthul ' + the(k > 1) : 'Duid eerst iemand aan', !n), link('tie', 'Gelijke stand'))}`;
      },
      guess() {
        const r = S.round, who = guessers(r), many = who.length > 1;
        return `<div class="stage solo"><div class="in"><h1 tabindex="-1">${esc(list(who.map(nm)))} ${r.early ? `is ${the()}` : (many ? 'zijn' : 'is') + ' ontmaskerd'}</h1>
<p>${many ? 'Jullie krijgen elk' : 'Je krijgt'} één kans: zeg hardop ${g.guessText}.${r.hint ? ` De categorie is ${esc(r.cat)}.` : ''}</p>
<div class="duo ${who.length > 2 ? 'small' : ''}">${who.map(id => fig(byId(id), true)).join('')}</div></div></div>${dock(go('word', g.showWord))}`;
      },
      judge() {
        const r = S.round, who = guessers(r), open = r.traitors.some(id => (r.early || r.accused.includes(id)) && !(id in r.guess));
        const all = r.early ? r.traitors : who;
        return `<div class="stage judge"><div class="in" style="text-align:center"><p style="margin-inline:auto">${g.wordWas}</p>
<h1 class="fit" style="--n:${longest(r.word)}" tabindex="-1">${esc(cap(r.word))}</h1><div class="duo small">${all.map(id => fig(byId(id), true)).join('')}</div></div></div>
<div class="body"><div class="in">${all.map(id => `<section><h2>Heeft ${esc(nm(id))} het geraden?</h2><div class="opts">${press('mark', id + ':1', r.guess[id] === true, 'Juist geraden')}${press('mark', id + ':0', r.guess[id] === false, 'Fout')}</div></section>`).join('')}</div></div>
${dock(go('finish', open ? 'Kies eerst juist of fout' : 'Naar de uitslag', open))}`;
      },
      result() {
        const r = S.round, { caught, gain } = settle(r), many = r.traitors.length > 1;
        const free = r.traitors.filter(id => !caught.includes(id)), hit = caught.filter(id => r.guess[id]);
        const line = r.early ? `${nm(r.traitors[0])} gokte en had het ${free.length ? 'juist' : 'fout'}.`
          : !free.length ? `De groep heeft ${many ? 'alle ' + g.role.many : the()} ontmaskerd.`
          : !caught.length ? (r.accused.length ? `Jullie wezen naar ${list(r.accused.map(nm))}. ` : 'Gelijke stand. ') + `${many ? 'Alle ' + g.role.many + ' zijn' : cap(the()) + ' is'} ontsnapt.`
          : `Ontmaskerd: ${list(caught.map(nm))}. Ontsnapt: ${list(free.map(nm))}.`;
        const extra = !r.early && hit.length ? ` ${list(hit.map(nm))} ${hit.length > 1 ? 'raadden' : 'raadde'} het wel.` : '';
        return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${esc(list(r.traitors.map(nm)))} ${many ? 'waren' : 'was'} ${the(many)}</h1>
<p style="margin-inline:auto">${esc(line + extra)}</p><div class="duo ${r.traitors.length > 2 ? 'small' : ''}">${r.traitors.map(id => fig(byId(id), true)).join('')}</div></div></div>
<div class="body"><div class="in"><section><p>${g.wordWas}</p><p class="big" style="font-size:40px">${esc(cap(r.word))}</p>${r.alt ? `<p style="margin-top:8px">${cap(the(many))} had${many ? 'den' : ''} <b>${esc(r.alt)}</b>.</p>` : ''}${scene()}</section>
<section><h2>Scorebord</h2>${ranking(gain, r.traitors)}<p class="note">${g.points}</p></section></div></div>
${dock(go('start', 'Volgende ronde'), link('home', 'Spelers en instellingen'))}`;
      },
      ...g.views
    },
    actions: {
      show() { S.screen = 'card'; },
      hide() { if (++S.round.turn < S.players.length) S.screen = 'pass'; else { S.round.turn = 0; S.screen = g.afterCards || 'talk'; } },
      topoint() { stopClock(); S.screen = 'point'; },
      back() { S.screen = 'talk'; },
      pick(v) { const r = S.round, id = +v; r.accused = r.accused.includes(id) ? r.accused.filter(x => x !== id) : [...r.accused, id].slice(-r.traitors.length); },
      tie() { S.round.accused = []; finish(); },
      reveal() { if (g.guessText && !g.earlyOnly && settle(S.round).caught.length) S.screen = 'guess'; else finish(); },
      word() { S.screen = 'judge'; },
      mark(v) { const [id, ok] = v.split(':'); S.round.guess[id] = ok === '1'; },
      finish,
      ...g.actions
    }
  };
}
const POINTS = one => `Iedereen in de groep krijgt ${PTS_CAUGHT} punt per ontmaskerde ${one}. Een ${one} die ontsnapt krijgt ${PTS_ESCAPE} punten, een ontmaskerde ${one} die het woord raadt ${PTS_GUESS} punt. Bij gelijke stand ontsnapt de ${one}.`;
const POINT_STEP = ['Wijs tegelijk', 'Leg de gsm in het midden. De app telt af van 3 en bij “Wijs!” wijst iedereen op hetzelfde moment naar een verdachte. Tik aan wie de meeste vingers kreeg.'];
