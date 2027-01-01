const CACHE_NAME = 'pwa-lab-v2';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('pwa-lab-v') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (list) => {
      const detail = { tag: event.notification.tag, action: event.action || '' };
      await Promise.all(list.map(client =>
        client.postMessage({ type: 'pwa-lab-notification-click', ...detail })
      ));
      event.notification.close();
      if (list.length > 0) return list[0].focus();
      return clients.openWindow('./');
    })
  );
});

function parsePushPayload(value) {
  try {
    const payload = typeof value === 'string' ? JSON.parse(value) : value;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new TypeError('Push payload must be a JSON object.');
    }
    return {
      title: String(payload.title || 'PWA Lab').slice(0, 120),
      body: String(payload.body || 'New push message').slice(0, 500),
      tag: `pwa-lab-push-${String(payload.tag || 'message').replace(/[^a-z0-9_-]/gi, '').slice(0, 40)}`
    };
  } catch (error) {
    return {
      title: 'PWA Lab · invalid push payload',
      body: error.message,
      tag: 'pwa-lab-push-invalid'
    };
  }
}

async function showPushPayload(value) {
  const payload = parsePushPayload(value);
  await self.registration.showNotification(payload.title, {
    body: payload.body,
    tag: payload.tag,
    icon: './icon.svg',
    data: { type: 'push-demo', tag: payload.tag }
  });
  return payload;
}

function messageClients(message) {
  return clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list =>
    Promise.all(list.map(client => client.postMessage(message)))
  );
}

self.addEventListener('notificationclose', (event) => {
  event.waitUntil(messageClients({
    type: 'pwa-lab-notification-close',
    tag: event.notification.tag
  }));
});

self.addEventListener('push', (event) => {
  event.waitUntil(
    showPushPayload(event.data ? event.data.text() : '{}')
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type !== 'pwa-lab-demo-push') return;
  event.waitUntil((async () => {
    const payload = await showPushPayload(event.data.payload);
    event.source?.postMessage({
      type: 'pwa-lab-demo-push-shown',
      tag: payload.tag,
      note: 'Handled a local worker message; no remote PushEvent was generated.'
    });
  })());
});

self.addEventListener('sync', (event) => {
  if (['pwa-lab-sync', 'pwa-lab-demo-one-shot'].includes(event.tag)) {
    event.waitUntil(messageClients({ type: 'background-sync', tag: event.tag }));
  }
});

self.addEventListener('periodicsync', (event) => {
  if (['pwa-lab-periodic', 'pwa-lab-demo-periodic'].includes(event.tag)) {
    event.waitUntil(messageClients({ type: 'periodic-sync', tag: event.tag }));
  }
});

self.addEventListener('backgroundfetchsuccess', (event) => {
  event.waitUntil((async () => {
    await event.registration.updateUI({ title: 'PWA Lab download complete' });
    await messageClients({
      type: 'background-fetch',
      id: event.registration.id,
      state: 'success'
    });
  })());
});

self.addEventListener('backgroundfetchfail', (event) => {
  event.waitUntil(messageClients({
    type: 'background-fetch',
    id: event.registration.id,
    state: 'failed'
  }));
});

self.addEventListener('backgroundfetchabort', (event) => {
  event.waitUntil(messageClients({
    type: 'background-fetch',
    id: event.registration.id,
    state: 'aborted'
  }));
});