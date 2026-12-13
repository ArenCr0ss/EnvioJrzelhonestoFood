// firebase-messaging-sw.js
// Service Worker para notificaciones en segundo plano de EnvíoJRZ & El Honesto Food

importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCUNsrOXNTcb0l3xhStg67EyHvBAI0fSG0",
  authDomain: "enviojrz.firebaseapp.com",
  projectId: "enviojrz",
  storageBucket: "enviojrz.firebasestorage.app",
  messagingSenderId: "668267526693",
  appId: "1:668267526693:web:4b720ada9c9c9cd8469dcc"
});

const messaging = firebase.messaging();

// Recibe notificaciones push cuando la app está minimizada o cerrada
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || 'EnvíoJRZ & El Honesto';
  const options = {
    body: payload.notification?.body || payload.data?.body || 'Tienes una actualización en tu pedido.',
    tag: payload.data?.orderId || 'enviojrz-push',
    renotify: true,
    vibrate: [200, 100, 200],
    data: {
      url: payload.data?.url || '/'
    }
  };

  self.registration.showNotification(title, options);
});

// Al tocar la notificación en la barra de Android, abre o enfoca la app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
