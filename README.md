# Mise — Restaurant, in sync

A client-demonstrable, responsive prototype for a QR-based restaurant ordering and operations product. It follows the guest journey from table entry and menu browsing through ordering, service requests, bill/payment choice, and optional feedback, alongside kitchen and owner views.

## Run the demo

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use the **Explore** switcher in the top bar to move between:

- **Guest** — Scan an active table QR (or open its guest-view link), browse categories, search dishes, customize an item, review and submit an order, watch its status, call for service, review the bill, choose a payment method, and leave optional feedback.
- **Kitchen** — Accept new tickets and move orders through preparing, ready, and served.
- **Owner** — Explore daily overview and sales, add menu items and tables, update menu availability and table states, preview illustrative QR codes, and review/update orders.

Interactions use seeded demo data and in-memory state. Each active table QR opens the guest site with its table number in the URL; scanning from a local dev server opens the local preview. Refreshing the page resets the prototype. Payment confirmation is simulated and never charges a card; production QR provisioning, table/order persistence, restaurant messaging, POS, hotel PMS, and user authentication are not connected. Sample sales and service metrics are illustrative.

## Build

```bash
npm run build
```

## Published demo

The GitHub Pages deployment is available at [faheemai1024.github.io/smart-restaurant-management](https://faheemai1024.github.io/smart-restaurant-management/). Pushes to `main` and the prototype branch build and deploy the production site through GitHub Actions.

## Product requirements

The original [process analysis, system requirements, and development plan](docs/Smart-Restaurant-Management-Process.md) is preserved.
