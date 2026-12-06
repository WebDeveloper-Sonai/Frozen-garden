const CACHE_NAME = "frozen-garden-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./img/001.jpg",
  "./img/035.jpg",
  "./img/068.jpg",
  "./img/097.jpg",
  "./img/125.jpg",
  "./booking.html",
  "./booking-confirmation.html",
  "./js-core-data-service.js",
  "./manifest.json",
  "./assets/branding/app-icon.svg",
  "./login.html",
  "./admin/index.html",
  "./admin/reservations.html",
  "./admin/rooms.html",
  "./admin/folios.html",
  "./admin/pos.html",
  "./admin/kitchen-display.html",
  "./admin/housekeeping.html",
  "./admin/inventory.html",
  "./admin/maintenance.html",
  "./admin/reports.html",
  "./admin/guests.html",
  "./admin/events.html",
  "./admin/employees.html",
  "./admin/laundry.html",
  "./admin/settings.html",
  "./admin/operations.html",
  "./admin/spa.html",
  "./admin/lost-found.html",
  "./admin/transport.html",
  "./admin/loyalty.html",
  "./admin/vouchers.html",
  "./admin/expenses.html",
  "./admin/payroll.html",
  "./admin/leave-approvals.html",
  "./admin/audit-logs.html",
  "./admin/rates.html",
  "./admin/availability.html",
  "./admin/channel-manager.html",
  "./admin/waitlist.html",
  "./admin/check-in.html",
  "./admin/check-out.html",
  "./admin/room-transfers.html",
  "./admin/floors.html",
  "./admin/tables.html",
  "./admin/purchase-orders.html",
  "./admin/goods-receiving.html",
  "./admin/properties.html",
  "./admin/menu-items.html",
  "./admin/suppliers.html",
  "./admin/recipes.html",
  "./admin/stock-movements.html",
  "./admin/tasks.html",
  "./admin/calendar.html",
  "./admin/training.html",
  "./admin/performance.html",
  "./admin/facilities.html",
  "./admin/parking.html",
  "./admin/assets.html",
  "./admin/campaigns.html",
  "./admin/backup-restore.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
