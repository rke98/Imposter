// Laat de app ook zonder internet werken. Is er verbinding, dan haalt hij altijd de nieuwste versie op.
// Lukt de pagina zelf niet binnen vier seconden, dan komt alles van die keer uit de bewaarde kopie,
// zodat oude en nieuwe bestanden nooit door elkaar lopen.
const KAST = 'vanavond';
const haal = async (url, ms) => {
  const stop = new AbortController(), wekker = setTimeout(() => stop.abort(), ms);
  try { return await fetch(url, { cache: 'no-cache', signal: stop.signal }); } finally { clearTimeout(wekker); }
};
let offline = false;

addEventListener('install', e => e.waitUntil((async () => {
  const kast = await caches.open(KAST), html = await (await fetch('./', { cache: 'no-cache' })).text();
  const rest = [...html.matchAll(/(?:src|href)="((?!data:|https?:)[^"]+)"/g)].map(m => m[1]);
  await kast.addAll([...new Set(['./', 'fonts/figtree-ext.woff2', ...rest])].map(u => new Request(u, { cache: 'no-cache' })));
  skipWaiting();
})()));
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const q = e.request, eigen = new URL(q.url).origin === location.origin;
  if (q.method !== 'GET' || !eigen) return;
  e.respondWith((async () => {
    const kast = await caches.open(KAST), pagina = q.mode === 'navigate', bewaard = () => kast.match(pagina ? './' : q, { ignoreSearch: true });
    if (pagina) offline = false;
    if (offline) { const kopie = await bewaard(); if (kopie) return kopie; }
    try {
      const antwoord = await haal(q.url, 4000);
      if (!antwoord.ok) throw antwoord.status;
      e.waitUntil(kast.put(pagina ? './' : q, antwoord.clone()));
      return antwoord;
    } catch {
      const kopie = await bewaard();
      if (kopie) { if (pagina) offline = true; return kopie; }
      return fetch(q);
    }
  })());
});
