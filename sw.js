// Lets phones show task notifications from the CRM.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(list => {
    const url = e.notification.data || './';
    return list.length ? list[0].navigate(url).then(c => c.focus()) : clients.openWindow(url);
  }));
});
