const CACHE_NAME = 'dice-rpg-v1';

const ASSETS = [
  'index.html',
  'manifest.json',
  
  // 🔽 imgフォルダ内の画像（全10枚）
  'img/icon.png',
  'img/assassin.png',
  'img/berserker.png',
  'img/dragon.png',
  'img/goblin.png',
  'img/golem.png',
  'img/knight.png',
  'img/orc.png',
  'img/slime.png',
  'img/warrior.png',

  // 🔽 外部のデザイン・フォント（オフライン対応用）
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Zen+Kaku+Gothic+New:wght@400;700;900&display=swap'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});