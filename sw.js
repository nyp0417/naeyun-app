// 박나윤 국어 앱: 첫 화면 파일만 저장해 두고(빨리 열리게), 학생 정보(API)는 저장하지 않아요.
const CACHE = 'nyk-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './upload-92c899e8b462904c.png', './upload-ec34a08b45da86b2.png', './upload-582afd478c18f85c.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // API·구글 사이트는 그대로 통과
  // 새 버전을 먼저 받아 보고, 인터넷이 안 되면 저장해 둔 화면
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
