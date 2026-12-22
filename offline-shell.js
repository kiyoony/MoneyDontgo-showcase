const config = {"version":"6ba092bbf5d73c7ca2ad","paths":["_expo/static/js/web/entry-2e35e5de802242361097671b54c79cf0.js","account-ledger.html","assets.html","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/__node_modules/.pnpm/expo-router@57.0.15_ce76449efa768f960ccf66e40e7fca02/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/assets/fonts/NotoSansKR.138709011225153288f260a9beacc90a.ttf","book.html","cancellation.html","capture-setup.html","capture.html","card-billing.html","drafts.html","favicon.ico","firestore-pilot.html","index.html","monthly.html","more.html","settings.html","sharing.html","style-settings.html","transaction.html","transactions.html","transfer.html"]};
/* global self, caches, config */
const root = new URL(self.registration.scope);
const prefix = 'dondongo-web-shell:' + root.pathname + ':';
const name = prefix + config.version;
const entries = new Map(config.paths.map(path => [path, new URL(path, root).href]));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache =>
    cache.addAll([...entries.values()].map(url => new Request(url, { cache: 'reload' })))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key =>
    key.startsWith(prefix) && key !== name
  ).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const path = url.pathname.slice(root.pathname.length);
  if (request.mode === 'navigate') {
    const route = path.replace(/\/$/, '');
    // Other sites under the showcase are not part of the ledger app.
    const page = route === '' ? 'index.html' : route.endsWith('.html') ? route : route + '.html';
    if (!entries.has(page)) return;
    event.respondWith(fetch(request).catch(() => caches.open(name).then(cache => cache.match(entries.get(page)))));
  } else if (entries.has(path) && !path.endsWith('.html') && !url.search) {
    event.respondWith(caches.open(name).then(cache => cache.match(entries.get(path))).then(hit => hit || fetch(request)));
  }
});
