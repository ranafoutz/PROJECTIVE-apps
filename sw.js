// Service worker minimal : rend l'app installable, sans mise en cache (toujours la version en ligne).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
