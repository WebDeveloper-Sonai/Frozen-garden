# Frozen Garden Resort & Restaurants

<div align="center">

### A nature-inspired premium hospitality experience

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20Now-173f35?style=for-the-badge&logo=github&logoColor=white)](https://webdeveloper-sonai.github.io/Frozen-garden/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=1a1a1a)](https://developer.mozilla.org/docs/Web/JavaScript)

**[Explore the live demo](https://webdeveloper-sonai.github.io/Frozen-garden/)**

</div>

---

## Welcome

**Frozen Garden Resort & Restaurants** is a complete frontend hospitality demo featuring premium rooms, resort dining, spa and wellness facilities, banquet experiences, public bookings, and an extensive role-based operational dashboard.

The project is built with plain HTML, CSS, and vanilla JavaScript, making it fast, portable, and easy to customize.

---

## Live Preview

Open the complete website here:

### [https://webdeveloper-sonai.github.io/Frozen-garden/](https://webdeveloper-sonai.github.io/Frozen-garden/)

---

## Highlights

- Interactive resort hero with slideshow controls
- Responsive room, dining, gallery, and offer sections
- Guest reservation workflow
- Automatic date and booking summary calculations
- Admin, manager, and worker demo roles
- 70+ operational and administrative modules
- LocalStorage-powered demo data
- Offline support through a service worker
- Desktop, tablet, and mobile layouts
- Reduced-motion accessibility support

---

## Technology

| Technology | Purpose |
|---|---|
| HTML5 | Accessible website structure and semantic content |
| CSS3 | Responsive layouts, animations, and visual design |
| JavaScript | Sliders, navigation, booking logic, and dashboard interactions |
| LocalStorage | Reservations and operational demo data |
| Service Worker | Basic offline support |
| GitHub Pages | Public website hosting |

---

## Run Locally

Open `index.html` directly in a browser, or serve the project with any static web server.

```bash
# Example using VS Code Live Server
# Right-click index.html and select "Open with Live Server"
```

You can also use a static server from the project directory:

```bash
python -m http.server 4173
```

Then visit:

```text
http://localhost:4173/index.html
```

---

## Public Demo Accounts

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

> These accounts are demonstration-only and must not be used with production credentials.

---

## Key Public Pages

| Page | Description |
|---|---|
| [Home](index.html) | Resort overview and featured experiences |
| [Rooms](rooms.html) | Garden suites, villas, and pavilions |
| [Booking](booking.html) | Guest details and reservation summary |
| [Restaurants](restaurants.html) | Resort restaurant experiences |
| [Spa](spa.html) | Wellness and spa services |
| [Activities](activities.html) | Resort activities and experiences |
| [Gallery](gallery.html) | Property and experience gallery |
| [Facilities](facilities.html) | Resort amenities and facilities |

---

## Core Operational Modules

- Reservations and guest records
- Interactive restaurant POS
- Housekeeping room status
- Inventory and low-stock monitoring
- Reporting and exports
- Connected kitchen ticket workflow
- Maintenance completion
- Room status and availability
- Guest folios and payments
- Guest CRM and loyalty
- Event and banquet calendar
- Employee directory and duties
- Laundry batches
- Complete searchable operations hub

Additional modules include spa appointments, lost and found, transport, vouchers, expenses, payroll, leave approvals, audit logs, rate plans, channel management, waitlists, check-in, check-out, room transfers, tables, purchasing, suppliers, recipes, stock movements, tasks, training, performance, parking, assets, campaigns, and backup tools.

---

## Demo Data

Reservations, guests, rooms, and operational tasks are stored in browser LocalStorage through `js-core-data-service.js`.

Public bookings are added to the shared demo reservation records.

```javascript
// Restore all seeded demo records
FrozenGardenData.reset();
```

To reset the demo from the interface, open the Admin workspace and select **Reset demo**.

---

## Demo Checklist

1. Open the homepage and verify that the hero advances automatically.
2. Test previous, next, indicators, pause/play, and keyboard slide controls.
3. Enable reduced motion and confirm the slideshow remains paused.
4. Search availability with different dates and guest counts.
5. Verify booking values appear on the reservation page.
6. Submit a reservation and review the confirmation.
7. Sign in as Admin and locate the public booking in Reservations.
8. Open POS, add menu items, and send an order to the kitchen.
9. Advance a room through the Housekeeping workflow.
10. Reset the demo and verify that seeded records are restored.

---

## Project Structure

```text
Frozen-garden/
├── index.html
├── styles.css
├── script.js
├── js-core-data-service.js
├── service-worker.js
├── manifest.json
├── img/
├── assets/
├── admin/
├── manager/
└── worker/
```

---

## Notes

- This is a frontend demonstration, not a production booking or payment system.
- Demo credentials and records are browser-local.
- Clearing browser storage removes saved demo changes.

---

<div align="center">

**Frozen Garden Resort & Restaurants**

[Visit the live website](https://webdeveloper-sonai.github.io/Frozen-garden/)

</div>
