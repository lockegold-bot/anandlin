// anandlin — Service Worker: nhận thông báo đẩy (Web Push) và mở app khi chạm vào thông báo.
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Không cache gì cả — app luôn lấy bản mới nhất từ mạng.
self.addEventListener("fetch", (event) => {});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { body: event.data ? event.data.text() : "" };
  }
  const title = data.title || "anandlin";
  const options = {
    body: data.body || "Bạn có tin nhắn mới",
    icon: "icon-192.png",
    badge: "icon-192.png",
    data: { url: data.url || "app-nhan-tin.html" },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || "app-nhan-tin.html";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if (client.url.includes("app-nhan-tin") && "focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});
