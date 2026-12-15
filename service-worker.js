// ==========================================
// SERVICE WORKER - Offline Caching System
// ==========================================

const CACHE_NAME = 'dawarus-academy-v1';

// অফলাইনে যেসব স্ট্যাটিক ফাইল দরকার
const STATIC_ASSETS = [
  './',
  './index.html',
  './about.html',
  './administration.html',
  './academic.html',
  './class-routine.html',
  './teachers.html',
  './students.html',
  './results.html',
  './admission.html',
  './notices.html',
  './gallery.html',
  './contact.html',
  './404.html',
  './css/style.css',
  './css/responsive.css',
  './js/main.js',
  './js/language.js',
  './js/supabase-config.js',
  './assets/images/logo.svg'
];

// ইনস্টল: স্ট্যাটিক ফাইলগুলো ক্যাশে রাখা
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(err => {
        console.warn('কিছু ফাইল ক্যাশে ব্যর্থ:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// অ্যাক্টিভেট: পুরনো ক্যাশ মুছে ফেলা
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    }).then(() => self.clients.claim())
  );
});

// ফেচ: আগে ক্যাশ, না থাকলে নেটওয়ার্ক
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // ক্যাশ থেকে দ্রুত রেসপন্স, ব্যাকগ্রাউন্ডে আপডেট
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, networkResponse.clone()));
          }
        }).catch(() => {});
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        // সফল নেটওয়ার্ক রেসপন্স ক্যাশে রাখা
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        }
        return networkResponse;
      }).catch(() => {
        // অফলাইন হলে ক্যাশ করা হোম পেজ দেখানো
        return caches.match('./index.html');
      });
    })
  );
});
