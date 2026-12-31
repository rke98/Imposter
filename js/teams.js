// Gedeeld door de spellen met twee teams (Verboden woord, Hoedjesspel en Durf te bieden).
// r.step telt de beurten: de teams wisselen af en in elk team schuift de uitlegger door.
const TEAM = ['Team Zon', 'Team Maan'];
const vTeam = r => r.step % 2;
const vWho = r => { const t = r.teams[vTeam(r)]; return byId(t[Math.floor(r.step / 2) % t.length]); };
const vMates = r => r.teams[vTeam(r)].filter(id => id !== vWho(r).id);
const vScores = r => `<div class="teams">${TEAM.map((t, i) => `<div><b>${t}</b><div class="score">${r.pts[i]}</div>${esc(list(r.teams[i].map(nm)))}</div>`).join('')}</div>`;
const vSplit = ids => [ids.filter((_, i) => i % 2 === 0), ids.filter((_, i) => i % 2)];
// Bij "Nog een keer" blijven de teams zoals ze waren.
const vTeams = () => {
  const ids = S.players.map(p => p.id), was = S.round?.teams;
  return was && was.flat().length === ids.length && was.flat().every(id => ids.includes(id)) ? was : vSplit(ids);
};
const teamsView = () => `<div class="stage"><div class="in"><h1 tabindex="-1">Dit zijn de teams</h1><p>${TEAM[0]} begint.</p></div></div>
<div class="body"><div class="in">${S.round.teams.map((t, i) => `<section><h2>${TEAM[i]}</h2><ul class="cast">${t.map(id => `<li>${fig(byId(id))}<span>${esc(nm(id))}</span></li>`).join('')}</ul></section>`).join('')}</div></div>
${dock(go('ready', 'Beginnen'), link('mix', 'Teams mengen') + LEAVE)}`;
const pauseView = (hoek = '') => `<div class="stage solo mid">${hoek}<div class="in"><h1 tabindex="-1">Pauze</h1>${S.round.timer.tick ? '' : clock()}<p>${S.round.timer.tick ? 'De lont staat stil.' : 'De kaart is verborgen.'}</p></div></div>${dock(go('run', 'Verder spelen'), LEAVE)}`;
const teamsFinal = () => {
  const r = S.round, [a, b] = r.pts, win = a === b ? null : a > b ? 0 : 1;
  return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${win === null ? 'Gelijkspel!' : TEAM[win] + ' wint!'}</h1><div class="duo small">${(win === null ? r.teams.flat() : r.teams[win]).slice(0, 8).map(id => fig(byId(id))).join('')}</div></div></div>
<div class="body"><div class="in">${vScores(r)}</div></div>${dock(go('start', 'Nog een keer'), link('home', 'Spelers en instellingen'))}`;
};
const mixTeams = () => { S.round.teams = vSplit(shuffle(S.players.map(p => p.id))); };
