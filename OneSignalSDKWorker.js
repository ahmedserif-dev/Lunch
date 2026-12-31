// حفظ الواجهة على الجهاز: الشبكة أولاً، والنسخة المحفوظة عند انقطاعها أو بطئها
// عند تغيير رقم النسخة أدناه تُحذف الكاشات القديمة وتأخذ الأجهزة التحديث فوراً
const CACHE = 'lunch-v61';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lunch-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  const font = u.hostname === 'fonts.gstatic.com';
  const own = u.origin === location.origin && u.pathname.startsWith('/Lunch/') && !u.pathname.endsWith('/track.html');
  if (r.method !== 'GET' || !(font || own)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(r, { ignoreSearch: own });
    if (font && hit) return hit;
    // no-cache: يتحقق من الخادم ولا يكتفي بنسخة المتصفح القديمة
    const net = fetch(own ? new Request(r.url, { cache: 'no-cache' }) : r).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
    if (!hit) return net;
    e.waitUntil(net.catch(() => {}));
    return Promise.race([net, new Promise(ok => setTimeout(() => ok(hit), 3000))]).catch(() => hit);
  }));
});
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
