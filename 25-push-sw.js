/* AlKabeer Web Push service worker. No background sync or autonomous chat messages. */
self.addEventListener('push',function(event){
 let d;try{d=event.data.json()}catch{return}
 if(!d||typeof d.body!=='string'||d.body.length>300||typeof d.id!=='string')return;
 event.waitUntil(self.registration.showNotification('تذكير الكبير',{body:d.body,tag:'ak-reminder-'+d.id,icon:'icon-192.png',badge:'favicon-64.png',data:{url:self.registration.scope},renotify:false}));
});
self.addEventListener('notificationclick',function(event){
 event.notification.close();
 event.waitUntil((async function(){const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const w of windows){if(w.url.startsWith(self.registration.scope)){await w.focus();return}}await self.clients.openWindow(self.registration.scope)})());
});
