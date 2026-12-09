// Service worker : rend l'app installable et garde les images en mémoire sur le téléphone
// (les pages, elles, viennent toujours de la version en ligne).
const IMG = 'lanceur-img-v1';
const SB = 'https://ghwmleyulgkfeyyubisj.supabase.co';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // images envoyées dans Supabase : leur nom change à chaque nouvelle image → on les garde pour toujours
  if (u.origin === SB && u.pathname.startsWith('/storage/v1/object/public/lanceur/')) {
    e.respondWith(caches.open(IMG).then(async c => {
      const hit = await c.match(u.href); if (hit) return hit;
      try {
        const res = await fetch(u.href, { mode: 'cors' });
        if (res.ok) c.put(u.href, res.clone());
        return res;
      } catch (_) { return fetch(r); }
    }));
    return;
  }
  // images du site lui-même : on montre tout de suite la copie gardée, et on la remet à jour en arrière-plan
  if (u.origin === location.origin && (u.pathname.startsWith('/img/') || u.pathname.startsWith('/icons/'))) {
    e.respondWith(caches.open(IMG).then(async c => {
      const hit = await c.match(r);
      const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
  }
});
