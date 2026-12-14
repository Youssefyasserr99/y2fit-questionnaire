/* Y2Fit coach notifications */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('push',function(e){var d={};try{d=e.data?e.data.json():{};}catch(x){d={body:e.data?e.data.text():''};}
 e.waitUntil(self.registration.showNotification(d.title||'Y2Fit',{body:d.body||'',tag:d.tag||undefined,icon:'coach-icon-192.png',badge:'coach-icon-192.png',data:{url:d.url||'coach.html'}}));});
self.addEventListener('notificationclick',function(e){e.notification.close();var url=new URL((e.notification.data&&e.notification.data.url)||'coach.html',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(ws){for(var i=0;i<ws.length;i++){var w=ws[i];if(w.url.indexOf('coach.html')>=0){w.postMessage({y2open:url});return w.focus();}}return self.clients.openWindow(url);}));});
