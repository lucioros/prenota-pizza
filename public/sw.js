// Service worker minimo: serve solo per poter installare le pagine come app.
// Tutto arriva sempre dalla rete (ordini e orari devono essere aggiornati); senza rete mostra un avviso.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Senza connessione</title>' +
    '<body style="font-family:system-ui,sans-serif;background:#fcf9f5;color:#2b1c15;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px">' +
    '<div><div style="font-size:48px">🍕</div><h1 style="font-size:22px">Sei senza connessione</h1><p>Controlla internet e riprova.</p>' +
    '<button onclick="location.reload()" style="font:inherit;padding:12px 20px;border:0;border-radius:10px;background:#c2392a;color:#fff">Riprova</button></div>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
