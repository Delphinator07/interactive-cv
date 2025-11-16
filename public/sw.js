// Simple service worker for basic caching of assets and offline fallback
const CACHE_NAME = 'interactive-cv-v1'
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/index.css',
  '/favicon.png',
  '/og-image.svg'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached
      return fetch(event.request).then((resp) => {
        // optionally cache new requests for future
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy))
        }
        return resp
      }).catch(() => caches.match('/index.html'))
    })
  )
})
