self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(self.clients.openWindow('./push-test.html'));});
self.addEventListener('push',event=>{event.waitUntil(self.registration.showNotification('はだか祭・通知試験',{body:'サーバーからのプッシュ通知です。実際の出動指令ではありません。',tag:'hadaka-server-test'}));});
