self.addEventListener('install', (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(paths))
      .then(() => self.skipWaiting()),
  ),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('senagat-') && key !== cacheName)
          await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  if (
    event.request.method === 'GET' &&
    new URL(event.request.url).origin === location.origin
  )
    event.respondWith(
      caches.open(cacheName).then(
        async (cache) =>
          (await cache.match(event.request, {
            ignoreSearch: true,
            ignoreVary: true,
          })) || fetch(event.request),
      ),
    )
})
