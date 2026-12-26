// İçerik ya da kod değişince SURUM'ü artır; telefonda "Yeni içerik hazır" çıkar.
const SURUM = 'yds-3';
const DOSYALAR = ['./', 'index.html', 'stil.css', 'uygulama.js', 'manifest.webmanifest', 'simge-180.png', 'simge-512.png',
  'icerik/seviye.js', 'icerik/hafta1-kelime.js', 'icerik/hafta1-ders.js', 'icerik/hafta1-sonu.js',
  'icerik/hafta2-kelime.js', 'icerik/hafta2-ders.js', 'icerik/hafta2-sonu.js', 'icerik/cikmis.js', 'icerik/strateji.js',
  'ses/gun1.m4a', 'ses/gun2.m4a', 'ses/gun3.m4a', 'ses/gun4.m4a', 'ses/gun5.m4a',
  'ses/gun6.m4a', 'ses/gun7.m4a', 'ses/gun8.m4a', 'ses/gun9.m4a', 'ses/gun10.m4a'];
self.addEventListener('install', e => e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yds-') && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'gec') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(SURUM).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
