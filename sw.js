self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let data={};try{data=event.data?.json()||{};}catch{}
 event.waitUntil(self.registration.showNotification(data.title||'警備本部からのお知らせ',{
 body:data.body||'アプリを確認してください。',tag:data.tag||crypto.randomUUID(),renotify:true,silent:false,icon:'./icon-192.png',badge:'./icon-192.png',data:{url:'./index.html'}
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{const url=new URL('./index.html',self.registration.scope);const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of list){const u=new URL(c.url);if(u.origin===url.origin&&(u.pathname===url.pathname||u.pathname===new URL(self.registration.scope).pathname)){await c.focus();return;}}await self.clients.openWindow(url.href);})());
});
