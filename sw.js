const CACHE = 'laabora-v54';
const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/fonts/tajawal-300-latin.woff2',
  '/fonts/tajawal-300-arabic.woff2',
  '/fonts/tajawal-400-latin.woff2',
  '/fonts/tajawal-400-arabic.woff2',
  '/fonts/tajawal-700-latin.woff2',
  '/fonts/tajawal-700-arabic.woff2',
  '/img/icon-192.png',
  '/img/icon-512.png',
  '/img/lamma.jpg',
  '/img/ghorfa.jpg',
  '/img/fakkar.jpg',
  '/img/toto.jpg',
  '/img/logo.png',
  '/games/mazraa/farm-bg.jpg',
  '/img/qafiz.jpg',
  '/games/qafiz/index.html',
  '/img/mukabbat.jpg',
  '/games/mukabbat/index.html',
  '/img/balloonat.jpg',
  '/games/balloonat/index.html',
  '/img/qatta.jpg',
  '/games/qatta/index.html',
  '/img/bayd.jpg',
  '/games/bayd/index.html',
  '/img/tareeq.jpg',
  '/games/tareeq/index.html',
  '/img/mukaab.jpg',
  '/games/mukaab/index.html',
  '/img/sayyad.jpg',
  '/games/sayyad/index.html',
  '/img/hares.jpg',
  '/games/hares/index.html',
  '/img/kanz.jpg',
  '/games/kanz/index.html',
  '/img/qaws.jpg',
  '/games/qaws/index.html',
  '/img/mataha.jpg',
  '/games/mataha/index.html',
  '/img/habl.jpg',
  '/games/habl/index.html',
  '/img/fadai.jpg',
  '/games/fadai/index.html',
  '/img/golf.jpg',
  '/games/golf/index.html',
  '/img/banna.jpg',
  '/games/banna/index.html',
  '/img/hamy.jpg',
  '/games/hamy/index.html',
  '/img/dababat.jpg',
  '/games/dababat/index.html',
  '/img/sarie.jpg',
  '/games/sarie/index.html',
  '/img/rally.jpg',
  '/games/rally/index.html',
  '/js/home.js',
  '/img/hareskanz.jpg',
  '/games/hareskanz/index.html',
  '/img/city3d.jpg',
  '/games/city3d/index.html',
  '/img/uw3d.jpg',
  '/games/uw3d/index.html',
  '/img/pen3d.jpg',
  '/games/pen3d/index.html',
  '/js/coins.js',
  '/js/shop.js',
  '/js/online.js',
  '/js/weekly.js',
  '/css/skins.css',
  '/img/rally3d.jpg',
  '/games/rally3d/index.html',
  '/js/three.min.js',
  '/img/timsah.jpg',
  '/games/timsah/index.html',
  '/img/kobari.jpg',
  '/games/kobari/index.html',
  '/img/amn.jpg',
  '/games/amn/index.html',
  '/img/mahshi.jpg',
  '/games/mahshi/index.html',
  '/img/nemra.jpg',
  '/games/nemra/index.html',
  '/parents/index.html',
  '/suggest/index.html',
  '/blog/index.html',
  '/blog/afdal-alab/index.html',
  '/monasaba/index.html',
  '/tahadi/',
  '/tahadi/index.html',
  '/afdal/',
  '/afdal/index.html',
  '/js/game-page.js',
  '/img/foaqea.jpg',
  '/games/foaqea/index.html',
  '/img/halawani.jpg',
  '/games/halawani/index.html',
  '/img/haraf.jpg',
  '/games/haraf/index.html',
  '/img/qahwa.jpg',
  '/games/qahwa/index.html',
  '/img/sada.jpg',
  '/games/sada/index.html',
  '/img/sakakin.jpg',
  '/games/sakakin/index.html',
  '/img/daera.jpg',
  '/games/daera/index.html',
  '/img/masoura.jpg',
  '/games/masoura/index.html',
  '/img/domino.jpg',
  '/games/domino/index.html',
  '/img/madfaa.jpg',
  '/games/madfaa/index.html',
  '/img/hattab.jpg',
  '/games/hattab/index.html',
  '/img/qawarib.jpg',
  '/games/qawarib/index.html',
  '/img/koshary.jpg',
  '/games/koshary/index.html',
  '/img/maghnatees.jpg',
  '/games/maghnatees/index.html',
  '/img/furn.jpg',
  '/games/furn/index.html',
  '/img/fakkak.jpg',
  '/games/fakkak/index.html',
  '/img/sahm.jpg',
  '/games/sahm/index.html',
  '/img/hajin.jpg',
  '/games/hajin/index.html',
  '/img/batt.jpg',
  '/games/batt/index.html',
  '/img/gawhara.jpg',
  '/games/gawhara/index.html',
  '/img/mayya.jpg',
  '/games/mayya/index.html',
  '/img/hawaki.jpg',
  '/games/hawaki/index.html',
  '/img/qitar.jpg',
  '/games/qitar/index.html',
  '/img/halawa.jpg',
  '/games/halawa/index.html',
  '/img/tawseel.jpg',
  '/games/tawseel/index.html',
  '/img/shadd.jpg',
  '/games/shadd/index.html',
  '/img/salla.jpg',
  '/games/salla/index.html',
  '/img/damag.jpg',
  '/games/damag/index.html',
  '/img/salam.jpg',
  '/games/salam/index.html',
  '/img/hagar.jpg',
  '/games/hagar/index.html',
  '/img/zigzag.jpg',
  '/games/zigzag/index.html',
  '/img/koraa.jpg',
  '/games/koraa/index.html',
  '/img/mawgif.jpg',
  '/games/mawgif/index.html',
  '/img/kalimat.jpg',
  '/games/kalimat/index.html',
  '/img/karta.jpg',
  '/games/karta/index.html',
  '/img/piano.jpg',
  '/games/piano/index.html',
  '/img/akwab.jpg',
  '/games/akwab/index.html',
  '/img/slide.jpg',
  '/games/slide/index.html',
  '/img/bawling.jpg',
  '/games/bawling/index.html',
  '/img/qamar.jpg',
  '/games/qamar/index.html',
  '/img/taba.jpg',
  '/games/taba/index.html',
  '/img/edrab.jpg',
  '/games/edrab/index.html',
  '/img/arbaa.jpg',
  '/games/arbaa/index.html',
  '/img/alwan.jpg',
  '/games/alwan/index.html',
  '/img/algham.jpg',
  '/games/algham/index.html',
  '/img/borg.jpg',
  '/img/orbit.jpg',
  '/img/egri.jpg',
  '/games/borg/index.html',
  '/games/orbit/index.html',
  '/games/egri/index.html',
  '/img/fadaa.jpg',
  '/games/fadaa/index.html',
  '/img/sanabel.jpg',
  '/img/lughbat.jpg',
  '/img/zakira.jpg',
  '/img/tobb.jpg',
  '/games/sanabel/index.html',
  '/games/lughbat/index.html',
  '/games/zakira/index.html',
  '/games/tobb/index.html',
  '/games/fakkar/index.html',
  '/img/sayarat.jpg',
  '/img/tayara.jpg',
  '/img/fakaha.jpg',
  '/img/bubbles2.jpg',
  '/img/mazraa.jpg',
  '/img/xo.jpg',
  '/games/sayarat/index.html',
  '/games/tayara/index.html',
  '/games/fakaha/index.html',
  '/games/bubbles2/index.html',
  '/games/mazraa/index.html',
  '/games/xo/index.html',
  '/game/lamma/index.html',
  '/game/ghorfa/index.html',
  '/game/fakkar/index.html',
  '/game/toto/index.html',
  '/game/bubbles2/index.html',
  '/game/mazraa/index.html',
  '/game/borg/index.html',
  '/game/orbit/index.html',
  '/game/egri/index.html',
  '/game/sanabel/index.html',
  '/game/lughbat/index.html',
  '/game/zakira/index.html',
  '/game/tobb/index.html',
  '/game/sayarat/index.html',
  '/game/tayara/index.html',
  '/game/fakaha/index.html',
  '/game/xo/index.html',
  '/game/fadaa/index.html',
  '/games/ghorfa/index.html',
  '/games/ghorfa/three.min.js'
];

self.addEventListener('install', (event) => {
  // precache item-by-item: one missing file must never block the update
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(PRECACHE.map((u) => cache.add(u).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  const isHTML = event.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');

  if (isHTML) {
    // network-first for pages: updates show on the first reload, cache is the offline fallback
    // cache:'reload' bypasses GitHub Pages' 10-minute HTTP cache
    event.respondWith(
      fetch(event.request, { cache: 'reload' })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match('/index.html')))
    );
    return;
  }

  // static assets: stale-while-revalidate
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
