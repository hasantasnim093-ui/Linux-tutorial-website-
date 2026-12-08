const CACHE = "terminook-v2";
const FILES = [
  "./",
  "index.html",
  "getting-started.html",
  "tutorial.html",
  "practice.html",
  "tips.html",
  "style.css",
  "script.js",
  "manifest.json",
  "images/icon-192.png",
  "images/icon-512.png",
  "images/folder-tree.png",
  "images/building-rooms.png",
  "images/terminal-window.png",
  "images/annotated-terminal.png",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});