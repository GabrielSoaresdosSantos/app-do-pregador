// Service worker do App do Pregador: guarda o app para abrir offline.
// Os dados da pessoa ficam em localStorage/IndexedDB, fora deste cache.
const CACHE = "app-do-pregador-v5";
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(["./", "./index.html", "./manifest.webmanifest"])),
  );
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      // Só apaga caches antigos DESTE app: o modelo da IA local (WebLLM)
      // guarda os pesos em cache próprio e não pode sumir numa atualização.
      Promise.all(keys
        .filter((k) => k.startsWith("app-do-pregador-") && k !== CACHE)
        .map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Bíblia/Holyrics/IA: rede
  if (url.pathname.endsWith("/config.js")) return; // configuração sempre fresca
  event.respondWith(
    caches.match(request).then((hit) => {
      const network = fetch(request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || network;
    }),
  );
});

// Tocar numa notificação abre o app já na tela do aviso (devocional, agenda).
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const tela = (event.notification.data && event.notification.data.tela) || "devocional";
  const target = new URL(`./?tela=${tela}`, self.location.href).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if (client.url.startsWith(self.location.origin) && "focus" in client) {
          if ("navigate" in client) client.navigate(target).catch(() => undefined);
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    }),
  );
});

// Push só existe se a igreja um dia ligar um servidor de avisos: o pacote
// não tem servidor, e o aviso diário do devocional é o alarme do calendário.
self.addEventListener("push", (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch { payload = {}; }
  const title = payload.title || "Devocional de hoje — App do Pregador";
  event.waitUntil(self.registration.showNotification(title, {
    body: payload.body || "Seu devocional de hoje está pronto.",
    icon: "./icons/icon-192.png",
    tag: payload.tag || "devocional-diario",
    data: { tela: payload.tela || "devocional" },
  }));
});
