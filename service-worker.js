/**
 * ============================================================
 *  ШПИОН — service-worker.js
 *  Кэширование для офлайн-работы (Cache-First стратегия)
 * ============================================================
 */

const CACHE_NAME = 'spy-game-v1.0';

// Файлы для кэширования при установке
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=Manrope:wght@400;500;600&display=swap'
];

// ── Установка: кэшировать все ресурсы ──────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// ── Активация: удалить старые кэши ─────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Перехват запросов: Cache-First ─────────────────────────
self.addEventListener('fetch', event => {
  // Только GET-запросы
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached; // Из кэша

      // Иначе — сетевой запрос с сохранением в кэш
      return fetch(event.request)
        .then(response => {
          // Кэшировать только успешные ответы
          if (response && response.status === 200 && response.type !== 'opaque') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Офлайн — вернуть главную страницу как fallback
          if (event.request.destination === 'document') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
