// Service worker: shows the push notifications sent by the server (a data message { title, body }) while the app is closed.
// No imports on purpose: FCM only delivers the push; this file shows it.
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (event) => { event.waitUntil(self.clients.claim()); });

self.addEventListener("push", (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() || {} : {}; } catch { payload = {}; }
  const message = payload.data ?? payload.notification ?? payload;
  const title = message.title || "פלוגה א";
  const body = message.body || "";
  event.waitUntil(self.registration.showNotification(title, { body, icon: "icon.png", tag: `${title}|${body}`, renotify: true }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow(self.registration.scope))),
  );
});
