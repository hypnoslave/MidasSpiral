/* Replaces the offline worker of the old address: it removes the old copy and then itself, so every visit reaches the forwarding page. */
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(caches.delete('midasspiral').then(() => registration.unregister())));
