// Service worker بسيط: يجعل المتصفح يعتبر الموقع تطبيقاً قابلاً للتثبيت.
// لا يخزّن أي بيانات (البيانات دائماً من الإنترنت لتبقى محدّثة).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
