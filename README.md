# Frozen Garden Resort & Restaurants

A frontend-only hospitality demo built with HTML, CSS and vanilla JavaScript.

## Run

Open `index.html` directly or serve the folder with any static web server.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@frozengarden.demo` | `Admin@123` |
| Manager | `manager@frozengarden.demo` | `Manager@123` |
| Worker - Reception | `reception@frozengarden.demo` | `Worker@123` |
| Worker - Housekeeping | `housekeeping@frozengarden.demo` | `Worker@123` |
| Worker - Restaurant | `restaurant@frozengarden.demo` | `Worker@123` |
| Worker - Kitchen | `kitchen@frozengarden.demo` | `Worker@123` |
| Worker - Maintenance | `maintenance@frozengarden.demo` | `Worker@123` |
| Worker - Inventory | `inventory@frozengarden.demo` | `Worker@123` |

These accounts are demonstration-only and must not be used with production credentials.

## Demo data

Reservations, guests, rooms and tasks are stored in browser LocalStorage through `js-core-data-service.js`.
Public bookings add new reservations to the shared demo records. Use `FrozenGardenData.reset()` in the browser console to restore seeded data.

## Preview

Serve this folder through a static web server. Do not open modules through a backend server or package runner; they are intended for standard static hosting.

## Demo reset

Open the Admin workspace and select **Reset demo**, or run `FrozenGardenData.reset()` from the browser console.

## Core operational pages

- `admin/reservations.html` - searchable reservation records
- `admin/pos.html` - interactive restaurant order entry
- `admin/housekeeping.html` - room cleaning status updates
- `admin/inventory.html` - stock and low-stock view
- `admin/reports.html` - reporting summary and export controls
- `admin/kitchen-display.html` - connected kitchen ticket workflow
- `admin/maintenance.html` - maintenance request completion workflow
- `admin/rooms.html` - room status and availability controls
- `admin/folios.html` - guest folio and payment review
- `admin/guests.html` - guest CRM search and loyalty records
- `admin/events.html` - event and banquet calendar
- `admin/employees.html` - employee directory and duty status
- `admin/laundry.html` - laundry batch workflow
- `admin/settings.html` - property, currency and language settings
- `admin/operations.html` - complete searchable module hub for 70+ operational areas

## Demonstration test checklist

1. Open the homepage and verify the hero advances automatically; test previous/next, indicators and pause/play.
2. With reduced motion enabled, verify the hero remains paused until started manually.
3. Search availability with different dates, adults, children and room counts; verify these values appear on the booking page.
4. Submit a reservation and verify the confirmation page displays the saved details.
5. Sign in with the Admin account and open **Reservations** to find the public booking.
6. Open POS, add menu items and send the order to the kitchen.
7. Open Housekeeping and advance a room status.
8. Open Manager or Worker quick login and verify role routing.
9. Open Reset demo in the Admin dashboard to restore seeded records.
10. Revisit the homepage or dashboard while offline after the first successful static-server load.

## Additional admin modules

- `admin/payments.html` - payment collection and status overview
- `admin/complaints.html` - complaint assignment and resolution
- `admin/notifications.html` - unread operational notification management
- `admin/invoices.html` - printable guest invoice records
- `admin/spa.html` - spa appointment management
- `admin/lost-found.html` - lost-and-found search
- `admin/transport.html` - transfer and vehicle task management
- `admin/loyalty.html` - loyalty member and points view
- `admin/vouchers.html` - gift voucher issuance and status
- `admin/expenses.html` - expense entry and approval status
- `admin/payroll.html` - payroll summary and employee net pay
- `admin/leave-approvals.html` - approve or decline staff leave
- `admin/audit-logs.html` - searchable system activity logs
- `admin/rates.html` - room rate plans and seasonal pricing
- `admin/availability.html` - 31-day room availability view
- `admin/channel-manager.html` - OTA channel status and sync controls
- `admin/waitlist.html` - reservation waitlist and room offers
- `admin/check-in.html` - guest registration and room assignment
- `admin/check-out.html` - final folio and check-out
- `admin/room-transfers.html` - occupied room transfers
- `admin/floors.html` - interactive floor status overview
- `admin/tables.html` - restaurant table status floor plan
- `admin/purchase-orders.html` - procurement order status
- `admin/goods-receiving.html` - supplier delivery receiving
- `admin/properties.html` - property profile management
- `admin/menu-items.html` - menu item pricing and availability
- `admin/suppliers.html` - supplier profiles and ratings
- `admin/recipes.html` - recipe costing library
- `admin/stock-movements.html` - inventory transaction view
- `admin/tasks.html` - Kanban-style workflow board
- `admin/calendar.html` - operational event calendar
- `admin/training.html` - employee training cohorts and completion
- `admin/performance.html` - staff performance reviews
- `admin/facilities.html` - resort facility operations
- `admin/parking.html` - parking occupancy overview
- `admin/assets.html` - asset register and service status
- `admin/campaigns.html` - marketing campaign performance
- `admin/backup-restore.html` - demo backup and restore controls
