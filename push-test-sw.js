self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.openWindow('./push-test.html')
  );
});

self.addEventListener('push', event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {};
  }

  const notificationId =
    data.tag || crypto.randomUUID();

  const receivedAt = new Date().toLocaleTimeString(
    'ja-JP',
    {
      timeZone: 'Asia/Tokyo',
      hour12: false
    }
  );

  event.waitUntil(
    self.registration.showNotification(
      data.title || 'はだか祭・通知試験',
      {
        body:
          (data.body || 'サーバーからのプッシュ通知です。') +
          '\n受信時刻：' + receivedAt +
          '\n実際の出動指令ではありません。',
        tag: notificationId,
        renotify: true,
        silent: false,
        icon: './icon-192.png',
        badge: './icon-192.png',
        timestamp: Date.now()
      }
    )
  );
});
