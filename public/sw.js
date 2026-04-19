// NutriSnap service worker.
// Strategy:
//   - App shell (HTML, JS, CSS, icons) → cache-first, updated on activate.
//   - Navigations → network-first, fall back to cached shell when offline.
//   - Everything else → stale-while-revalidate.
// Bumping CACHE_VERSION invalidates the old shell cache on next activation.

const CACHE_VERSION = 'v1'
const SHELL_CACHE   = `nutrisnap-shell-${CACHE_VERSION}`
const RUNTIME_CACHE = `nutrisnap-runtime-${CACHE_VERSION}`

// Minimal shell. Hashed assets (/assets/*.js, *.css) are picked up at runtime
// via the stale-while-revalidate path, so we don't list them here.
const SHELL = [
  '/',
  '/index.html',
  '/icon.svg',
  '/manifest.webmanifest',
]

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(SHELL_CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== SHELL_CACHE && k !== RUNTIME_CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== location.origin) return  // don't touch cross-origin

  // SPA navigations: network-first, fall back to cached shell.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(() => caches.match('/index.html').then(r => r || caches.match('/')))
    )
    return
  }

  // Everything else: stale-while-revalidate.
  e.respondWith(
    caches.open(RUNTIME_CACHE).then(async (cache) => {
      const cached = await cache.match(req)
      const network = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') cache.put(req, res.clone())
        return res
      }).catch(() => cached)
      return cached || network
    })
  )
})
