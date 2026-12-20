// Minimal service worker for PWA installability and an offline fallback.
// Network-first: fresh content is always preferred; the cache is only used when offline.
const CACHE_NAME = 'yoo-eun-xmas-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.origin !== self.location.origin) return;
  // Guestbook / bless APIs must always hit the network.
  if (url.pathname.startsWith('/api/')) return;
  // Range requests (video seeking) and large media are left untouched.
  if (request.headers.has('range')) return;
  if (url.pathname.startsWith('/videos/')) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const forCache = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, forCache))
            .catch(() => {});
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          const fallback = await caches.match('/');
          if (fallback) return fallback;
        }
        return Response.error();
      })
  );
});
