// V!CTOR YOUTH Crew — service worker
// Alleen voor meldingen. Er wordt bewust niets in de cache gezet,
// zodat iedereen na een update meteen de nieuwste versie heeft.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'V!CTOR YOUTH Crew', body: e.data && e.data.text() }; }
  const title = d.title || 'V!CTOR YOUTH Crew';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'badge-96.png',
    tag: d.tag || undefined,
    renotify: !!d.tag,
    data: { url: d.url || '/#/overzicht' },
    lang: 'nl'
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || '/#/overzicht', self.location.origin).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if (new URL(c.url).origin === self.location.origin) { await c.focus(); c.navigate ? c.navigate(url) : c.postMessage({ vyNav: url }); return; } }
    await self.clients.openWindow(url);
  })());
});
