// Pass-through service worker: lets Android offer "Install app". Caches nothing, so scores are always live.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
