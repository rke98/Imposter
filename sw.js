// Opent de app meteen uit een bewaarde kopie, ook zonder internet, en haalt intussen op of er iets nieuws is.
// Een nieuwe versie telt pas als elk bestand klopt met zijn code (?v=...) in index.html; zie versie.sh.
// GitHub geeft na het publiceren soms nog minutenlang oude bestanden, en zo raken oud en nieuw nooit gemengd.
const KAST = 'vanavond-2';
const code = async data => [...new Uint8Array(await crypto.subtle.digest('SHA-256', data))].map(b => b.toString(16).padStart(2, 0)).join('').slice(0, 8);
const haal = async u => {
  const antwoord = await fetch(u, { cache: 'no-cache' });
  if (!antwoord.ok) throw new Error(u + ' ' + antwoord.status);
  const v = u.split('?v=')[1];
  if (v && await code(await antwoord.clone().arrayBuffer()) !== v) throw new Error(u + ' is nog niet vernieuwd');
  return antwoord;
};
// Geeft true als er een nieuwe versie klaarstaat. Gaat er iets mis, dan blijft de oude versie heel.
async function vernieuw() {
  const kast = await caches.open(KAST), html = await (await haal('./')).text();
  if (html === await (await kast.match('./'))?.text()) return false;
  const nodig = [...new Set(['fonts/figtree-ext.woff2', ...[...html.matchAll(/(?:src|href)="((?!data:|https?:)[^"]+)"/g)].map(m => m[1])])];
  const nieuw = await Promise.all(nodig.map(async u => [u, u.includes('?v=') && await kast.match(u) || await haal(u)]));
  await Promise.all(nieuw.map(([u, a]) => kast.put(u, a)));
  await kast.put('./', new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  const blijft = new Set(['./', ...nodig].map(u => new URL(u, location).href));
  for (const q of await kast.keys()) if (!blijft.has(q.url)) await kast.delete(q);
  return true;
}

addEventListener('install', e => e.waitUntil(vernieuw().then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== KAST) await caches.delete(k);
  await clients.claim();
})()));
addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  const pagina = q.mode === 'navigate';
  e.respondWith(caches.open(KAST).then(kast => kast.match(pagina ? './' : q)).then(kopie => kopie || fetch(q)));
  // Staat er iets nieuws klaar, dan weet de open pagina het en laadt ze zichzelf opnieuw (zie start.js).
  if (pagina) e.waitUntil(vernieuw().then(async nieuw => { if (nieuw) for (const c of await clients.matchAll()) c.postMessage('nieuw'); }, () => {}));
});
