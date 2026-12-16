// Lagrer alle visningene på enheten slik at de virker uten nett.
// Øk VERSJON ved hver endring, ellers beholder elevene den gamle kopien.
const VERSJON = "v3";
const CACHE = "verksted-" + VERSJON;
const FILER = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "ikon-180.png",
  "ikon-192.png",
  "ikon-512.png",
  "skyvelaer-visning.html",
  "mikrometer-visning.html",
  "maleur-visning.html",
  "toleranse-visning.html",
  "pasning-visning.html",
  "pasning-tabell-visning.html",
  "turtall-boring-visning.html",
  "turtall-skjaeredata-visning.html",
  "matehastighet-fresing-visning.html",
  "moment-kraft-arm-visning.html",
  "momentlikevekt-visning.html",
  "girutveksling-visning.html",
  "varmeutviding-visning.html",
  "pneumatikk-sylinderkraft-visning.html",
  "ohms-lov-visning.html",
  "effekt-visning.html",
  "serie-parallell-motstand-visning.html",
  "spenningsdeling-visning.html"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILER.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("verksted-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() => e.request.mode === "navigate" ? caches.match("index.html") : Response.error())));
});
