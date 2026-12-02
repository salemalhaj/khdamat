const CACHE_NAME = 'khdamat-v20';  // ← رقم جديد لإجبار التحديث
const STATIC_ASSETS = [
    './style.css',
    './cards.js'
    // ⚠️ لا نضع index.html و app.js — يجب أن يكونا حديثين دائماً
];

self.addEventListener('install', event => {
    self.skipWaiting();  // ← لا تنتظر — فعّل فوراً
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
    );
});

self.addEventListener('activate', event => {
    // ✅ احذف كل الكاشات القديمة
    event.waitUntil(
        caches.keys().then(keys => 
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())  // ← سيطر على الصفحات المفتوحة
    );
});

self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    
    // ✅ 1. لا تعترض أي طلب غير GET
    if (event.request.method !== 'GET') return;
    
    // ✅ 2. تجاهل طلبات التأكيد (access_token) أو إعادة تعيين كلمة المرور
    if (url.searchParams.has('access_token') || 
        url.hash.includes('access_token') || 
        url.searchParams.has('type=signup') || 
        url.searchParams.has('code') || 
        url.searchParams.has('error') || 
        url.searchParams.has('reset')) {
        return; // اترك المتصفح يتعامل معها مباشرة (بدون شاشة بداية PWA)
    }
    
    // ✅ 3. HTML و JS — Network-First (الشبكة أولاً)
    if (url.pathname.endsWith('.html') || 
        url.pathname.endsWith('/') || 
        url.pathname.endsWith('.js')) {
        event.respondWith(
            fetch(event.request).then(response => {
                if (response.ok) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
                }
                return response;
            }).catch(() => caches.match(event.request))
        );
        return;
    }
    
    // ✅ 4. الباقي (CSS، صور) — Cache-First
    event.respondWith(
        caches.match(event.request).then(r => r || fetch(event.request))
    );
});