// Service worker du lanceur : fonctionne hors ligne et avec un réseau très faible.
// Principe : on montre TOUJOURS d'abord la copie gardée sur le téléphone (0 attente),
// et on la remet à jour en arrière-plan pour le prochain lancement. Jamais de blocage réseau.
const SHELL = 'lanceur-shell-v2';   // page + icônes (à incrémenter si on change la liste ci-dessous)
const IMG = 'lanceur-img-v1';       // images (inchangé : on garde ce qui est déjà en mémoire)
const FONTS = 'lanceur-fonts-v1';
const SB = 'https://ghwmleyulgkfeyyubisj.supabase.co';

const PRECACHE = [
  '/', '/manifest.webmanifest', '/favicon.ico',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png', '/icons/favicon-32.png', '/icons/favicon-16.png',
  '/img/logo.webp', '/img/arcade.webp', '/img/album.jpg', '/img/bdd.jpg', '/img/hebdo.jpg',
  '/img/pdc1.jpg', '/img/pdc2.jpg', '/img/pdc3.jpg', '/img/pjv.jpg', '/img/plannif.jpg',
  '/img/pointage.jpg', '/img/postures.jpg', '/img/diaporama.jpg', '/img/postures-v2.jpg', '/img/rse.jpg', '/img/stacking.jpg'
];

self.addEventListener('install', e => {
  // addAll échoue en bloc si un fichier manque : on les ajoute un par un pour ne rien perdre
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(PRECACHE.map(u =>
    fetch(u, { cache: 'reload' }).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil((async () => {
  const keep = [SHELL, IMG, FONTS];
  for (const k of await caches.keys()) if (k.startsWith('lanceur-') && !keep.includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

// copie gardée tout de suite + mise à jour en arrière-plan ; si rien de gardé, on attend le réseau
function staleWhileRevalidate(e, cacheName, key) {
  const r = e.request;
  e.respondWith(caches.open(cacheName).then(async c => {
    const hit = await c.match(key || r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(key || r, res.clone()); return res; }).catch(() => null);
    e.waitUntil(net);
    return hit || (await net) || Response.error();
  }));
}

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);

  // la page elle-même (un seul fichier, sans build : sans risque de mélanger deux versions)
  if (r.mode === 'navigate' && u.origin === location.origin) return staleWhileRevalidate(e, SHELL, '/');

  // polices Google : copie gardée, sinon repli sur la police du système (font-display: swap)
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') return staleWhileRevalidate(e, FONTS);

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

  // fichiers du site lui-même (images, icônes, manifeste) : copie gardée d'abord, remise à jour derrière
  if (u.origin === location.origin && (u.pathname.startsWith('/img/') || u.pathname.startsWith('/icons/')
      || u.pathname === '/manifest.webmanifest' || u.pathname === '/favicon.ico')) {
    e.respondWith(Promise.all([caches.open(SHELL), caches.open(IMG)]).then(async ([s, i]) => {
      const hit = (await s.match(r, { ignoreSearch: true })) || (await i.match(r));
      const net = fetch(r).then(res => { if (res.ok) s.put(u.pathname, res.clone()); return res; }).catch(() => null);
      e.waitUntil(net);
      return hit || (await net) || Response.error();
    }));
  }
});
