/* Rafamatico â€” Service Worker: la app funciona offline tras la primera visita */
const CACHE = 'rafamatico-v121';
const ARCHIVOS = [
  './',
  './Rafamatico.html',
  './index.html',
  './auspiciadores.html',
  './red-social.html',
  './red-social.css',
  './red-social.js',
  './perfil-profesional.html',
  './manifest.webmanifest', './manifest-social.webmanifest', './gifs/corazon.svg', './gifs/aplauso.svg', './gifs/risa.svg', './gifs/estrella.svg', './gifs/fuego.svg', './gifs/fiesta.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-180.png',
  './icons/icon-maskable-512.png',
  './audio/calma-inhala-es.mp3', './audio/calma-inhala-en.mp3',
  './audio/calma-manten-es.mp3', './audio/calma-manten-en.mp3',
  './audio/calma-exhala-es.mp3', './audio/calma-exhala-en.mp3',
  './audio/calma-fin-es.mp3', './audio/calma-fin-en.mp3',
  './audio/foco-inhala-es.mp3', './audio/foco-inhala-en.mp3',
  './audio/foco-manten-es.mp3', './audio/foco-manten-en.mp3',
  './audio/foco-exhala-es.mp3', './audio/foco-exhala-en.mp3',
  './audio/tension-inhala-es.mp3', './audio/tension-inhala-en.mp3',
  './audio/tension-manten-es.mp3', './audio/tension-manten-en.mp3',
  './audio/tension-exhala-es.mp3', './audio/tension-exhala-en.mp3',
  './audio/intro-es.mp3', './audio/intro-en.mp3',
  './audio/sesion-calma-es.mp3', './audio/sesion-calma-en.mp3',
  './audio/sesion-foco-es.mp3', './audio/sesion-foco-en.mp3',
  './audio/sesion-tension-es.mp3', './audio/sesion-tension-en.mp3'
];
self.addEventListener('install', (e) => {
  /* Actualizacion inmediata: los botones nuevos funcionan al instante.
     Las partidas abiertas siguen con su codigo en memoria, sin recargar. */
  self.skipWaiting();
  e.waitUntil(
    /* Sin skipWaiting: la version nueva espera en segundo plano y jamas interrumpe partidas en curso. */
    caches.open(CACHE).then((c) => c.addAll(ARCHIVOS))
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  /* Las paginas (navigate) cargan SIEMPRE directo de la red: el SW jamas puede romper la apertura en el celular. */
  if (e.request.mode === 'navigate') return;
  /* JS/CSS/manifests: red primero para que cada arreglo se vea al instante */
  if (/\.(js|css|webmanifest)$/.test(url.pathname)) {
    e.respondWith(fetch(e.request).then((resp) => { const copy = resp.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return resp; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => {
      const fetched = fetch(e.request).then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return resp;
      }).catch(() => cached || new Response('', { status: 503 }));
      return cached || fetched;
    })
  );
});

















































