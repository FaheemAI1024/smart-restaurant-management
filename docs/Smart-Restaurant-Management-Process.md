# Smart QR-Based Restaurant Management Process

**Video analysis and operating-process document**  
**Source:** User-provided video, approximately 1 minute 42 seconds  
**Scope note:** The video presents a restaurant ordering and operations system—not a complete hotel property-management system (PMS). This document describes what is shown and separates practical recommendations from features not established by the video.

## 1. Executive summary

The video proposes replacing paper menus and manual order-taking with a table-specific QR ordering journey. A guest scans the QR code at their table, browses a mobile web menu, selects items and options, places an order, and can request service. The order appears on a kitchen display; the guest can review the bill and choose online payment, cash at the table, or payment at the counter. After dining, they can rate the experience and optionally continue to a Google review.

An owner/manager dashboard supports menu, prices, availability, tables, orders, staff, and sales. The video also depicts WhatsApp alerts for a new order and low stock, plus a sales report. The main operational benefit is a connected flow from guest to kitchen to payment and feedback, with fewer handoffs and a shared view of order status.

## 2. What the video shows

The video’s title/visual premise is: “If I had a restaurant, I’d definitely install this smart system. A unique QR on every table.” Its closing graphic calls the product a **Smart QR-Based Restaurant Ordering System** and highlights QR codes, website, kitchen display, owner dashboard, payments, and reviews.

Screens and examples visible in the video include:

- A unique QR code placed on each table, alongside a contrast between a traditional paper menu and a digital menu.
- A mobile menu with categories such as mains, starters, and drinks; item examples include Smash Burger, Margherita, and Mint Cooler. A product detail screen shows price, description, preparation-time/spice-style labels, and **Add to Cart**.
- A table/service screen with a request for assistance and a Free WiFi request.
- A kitchen display with new/pending/preparing/ready-style order organization.
- A bill screen and payment choices: **Online Payment**, **Cash at Table**, and **Pay at Counter**.
- Owner-side pages for menu management, prices, availability, table management, orders, staff, and sales.
- WhatsApp-style notifications for a new order and a low-stock mint cooler alert, plus a daily sales report.
- A post-meal star rating and a link/button to review on Google.

The screens are illustrative. The video does not specify integrations, exact order-status rules, payment-provider behavior, tax handling, inventory formulas, or service-level targets.

## 3. Goals and operating principles

1. Let guests browse and submit orders from their own phones without installing an app.
2. Link every dine-in order and service request to the correct table.
3. Send clear, actionable tickets to the kitchen and expose progress to staff.
4. Keep menu availability and prices under manager control.
5. Offer a transparent bill and multiple payment methods.
6. Give managers timely operational and sales visibility.
7. Collect feedback after service without making it a condition of payment.

The QR code should identify a table, not grant administrative access. Staff must retain a manual fallback for guests without a phone, accessibility needs, network outages, or payment failure.

## 4. Roles and responsibilities

| Role | Main responsibilities in the process |
|---|---|
| Guest | Scan table QR, browse menu, customize and submit items, request service, review bill, pay, and optionally leave feedback. |
| Server/floor staff | Assist guests, respond to service requests, resolve order/table questions, deliver items, and support cash or counter payment. |
| Kitchen staff | Receive accepted tickets, prepare items, update progress, and flag unavailable items or delays. |
| Manager/owner | Maintain menu, pricing, availability, tables, and staff access; monitor orders, stock alerts, sales, and service performance. |
| System | Associate QR/session/order with a table, validate submissions, route tickets and notifications, calculate bills, record payment state, and present reports. |

## 5. End-to-end process

### A. Setup and start of service

1. The manager creates menu categories and items, including names, descriptions, prices, and any options such as spice level or preparation preferences. The video shows menu editing and availability controls.
2. The manager sets items as available or unavailable and maintains current prices. Changes should take effect on new orders without silently changing an order already accepted.
3. Each dine-in table receives a unique QR code. The QR should open the restaurant’s HTTPS ordering website and identify the table. Staff verify that the printed code is readable and maps to the correct physical table.
4. The manager sets up staff accounts/roles and checks the kitchen display, notification channel, network, printer/display, and payment methods before opening.
5. Staff confirm that all tables are correctly represented and available for service.

### B. Guest ordering

1. The guest scans the QR code. The website opens with the restaurant/menu and the associated table shown clearly; it should offer a way to ask staff for help if the table is wrong or the page cannot load.
2. The guest browses categories and item details, chooses quantity and available options, and adds items to a cart.
3. Before submission, the system rechecks current availability and price, displays the item list and order total, and asks the guest to confirm. If an item became unavailable, the system should explain this and let the guest edit the cart.
4. On confirmation, the system creates a single order ID, records the table, items, quantities, choices, timestamp, and applicable notes, and shows a confirmation. It should prevent duplicate orders caused by repeated taps or a slow connection.
5. The kitchen display receives the order. Staff acknowledge it and move it through the restaurant’s defined states (for example: new → accepted → preparing → ready → served). The exact statuses and customer-facing updates are a recommended operating convention; the video only depicts a kitchen display and order stages.
6. Staff prepare and deliver the food. If an item is delayed, unavailable, or needs clarification, staff contact the guest or manager and record any change rather than silently substituting an item.

### C. Service requests

1. The guest opens the service screen and selects a request, such as calling for assistance or requesting Free WiFi; the video shows these examples.
2. The system routes the request with its table number to the floor team and confirms receipt to the guest.
3. A staff member acknowledges and completes the request, then marks it resolved. Requests should be distinct from food orders so they do not clutter the kitchen queue.
4. If the restaurant offers additional options (for example, water or cutlery), those can be configured as request types, but they are not all explicitly shown in the video.

### D. Bill and payment

1. The guest opens **Your Bill** and checks the items and amounts associated with the table/session.
2. The system calculates the amount due using configured prices and clearly itemized taxes, fees, discounts, and tips where applicable. These calculation details are essential operational requirements but are not specified in the video.
3. The guest chooses one of the depicted payment methods: online payment, cash at the table, or pay at the counter.
4. For online payment, the order/table should be marked paid only after the payment provider confirms success. On failure or cancellation, the guest should be able to retry or choose another method without creating a duplicate charge.
5. For cash at the table or counter, the system should mark the bill pending until an authorized staff member records the received amount. Staff provide a receipt or payment confirmation.
6. Once settled, the bill is closed and the table can be marked available after the guest leaves and staff complete the normal reset. Partial payments, split bills, refunds, and room charges are not shown and require explicit policy/design if needed.

### E. Feedback

1. After service/payment, the guest is invited to submit a star rating; the video shows a “How was your meal?” prompt and a thank-you confirmation.
2. The guest may optionally follow a separate link to Google Reviews. Internal feedback and public reviews should be clearly distinguished.
3. Feedback should be optional, privacy-conscious, and never block access to the bill, payment, or receipt.

### F. Manager’s daily operating loop

- **Before opening:** Confirm menu/prices/availability, QR-to-table mapping, staff access, devices, connectivity, and payment readiness.
- **During service:** Monitor incoming orders and kitchen queues, respond to service requests, update availability, and act on low-stock or delay alerts.
- **After service:** Reconcile online and staff-recorded payments against the point-of-sale/financial records; review sales and feedback; investigate mismatches; and reset table/order states for the next service.

The dashboard in the video includes menu, prices, availability, tables, orders, staff, and sales. A daily sales report and low-stock/new-order WhatsApp notifications are depicted. Exact reporting fields, alert thresholds, and messaging integrations remain unspecified.

## 6. Core information and state rules

At minimum, the system needs records for **tables**, **menu items and categories**, **availability**, **orders and order lines**, **service requests**, **payments**, **staff/users**, and **feedback**. A robust implementation should preserve timestamps and an audit trail for price changes, availability changes, order edits/cancellations, status transitions, and manual payment updates.

Recommended order lifecycle: `submitted → accepted → preparing → ready → served → closed`; allow a clearly logged cancellation/void path with staff authorization. Recommended payment lifecycle: `unpaid → pending → paid`, with explicit `failed`, `cancelled`, and `refunded` states as applicable. Never equate “payment selected” with “payment completed.”

A table can have an operational state such as `available`, `occupied`, or `needs_reset`; table state should not be inferred solely from whether a QR page is open. If multiple guests order at one table, define how orders attach to a shared bill/session and how staff avoid closing it prematurely.

## 7. Exceptions and controls to plan for

- **QR damaged or wrong:** Provide a printed table label/number and a staff-assisted fallback; managers can deactivate or reassign a code.
- **Weak internet/device failure:** Keep staff able to take orders manually, then reconcile them into the system with clear source labels.
- **Item becomes unavailable after carting:** Revalidate at submission and communicate the change before acceptance.
- **Duplicate or delayed submission:** Use a stable submission token/order ID and show the final confirmation state.
- **Kitchen overload or missed ticket:** Alert/queue visibly, support acknowledgment, and define escalation to a manager.
- **Payment timeout or mismatch:** Keep payment pending until confirmed; reconcile provider reference, bill, and receipt; never auto-close on timeout.
- **Cash handling:** Restrict who can record/void payments and retain a transaction log.
- **Privacy/security:** Use HTTPS, least-privilege staff roles, secure payment-provider handling, limited retention of guest data, and no card details stored in the restaurant app unless compliant payment architecture is in place.
- **Accessibility and inclusion:** Support readable text, keyboard/screen-reader-friendly pages, clear language, and paper/staff alternatives.

## 8. Suggested performance measures

Track measures that help improve service rather than simply maximize automation:

- QR page load and successful order-submission rate.
- Time from submission to kitchen acknowledgment, preparation start, ready, and delivery.
- Order error, cancellation, substitution, and refund rates.
- Service-request acknowledgment and completion times.
- Payment success/failure rate and reconciliation variance.
- Menu-item availability and low-stock alert accuracy.
- Sales by period/category/item and average check, reconciled to the approved source of financial truth.
- Guest feedback response rate and rating distribution.

Define targets only after measuring a baseline; the video does not provide numerical targets.

## 9. Practical rollout plan

1. **Confirm requirements:** Choose dine-in-only or include takeaway/delivery; define tax, discounts, tips, split-bill, cancellation, refund, and receipt policies.
2. **Configure a pilot:** Enter a small menu, map a few tables, create staff roles, and use test payment credentials in a non-production environment.
3. **Run scenario tests:** Wrong table, unavailable item, order edit/cancel, kitchen delay, duplicate tap, failed online payment, cash settlement, service request, and network outage.
4. **Pilot one service area/shift:** Keep paper menus and manual ordering available; collect staff and guest feedback.
5. **Reconcile and refine:** Compare order/payment totals to the point-of-sale and accounting process; correct QR placement, training, or workflow gaps.
6. **Expand gradually:** Train all shifts, establish a daily opening/closing checklist, and review operational metrics weekly.

## 10. If this is intended for a hotel

The video is specifically about restaurant table ordering. To use it for hotel management, treat this as a **restaurant/room-service module**, not the hotel’s full management process. A hotel extension would need authenticated guest or room identification, room-service menus and delivery tracking, the ability to post approved charges to a guest folio, room-status/PMS integration, occupancy and housekeeping workflows, check-in/check-out, reservations, and hotel-specific permissions and audit controls. Those hotel functions are not shown in the video and should be scoped separately.

## 11. Conclusion

The video’s central process is: **configure menu and tables → scan a unique table QR → browse and submit an order → route it to the kitchen → handle guest service requests → present and settle the bill → collect optional feedback → monitor operations and sales**. Its strength is a simple, app-free guest journey connected to kitchen and owner tools. Before deployment, the restaurant should define payment reconciliation, taxes, exceptions, staff permissions, privacy, and manual fallbacks; for a hotel, it must also define PMS and room-folio integration.

---

# System Requirements Specification

## 12. Scope, assumptions, and priority

This specification turns the video concept into a buildable restaurant ordering and operations product. It covers dine-in ordering, kitchen workflow, service requests, payment recording, manager tools, notifications, and reporting. Hotel property management, reservations, room assignment, housekeeping, payroll, accounting, delivery logistics, and a full point-of-sale (POS) replacement are outside the initial scope unless separately approved.

**Assumptions**

- The first release serves one restaurant business, with data structures capable of supporting multiple locations and businesses later.
- Guests use a responsive mobile website and do not need to install an app or create an account to place a dine-in order.
- Every table has a unique, revocable QR identifier; the QR does not contain staff credentials or sensitive information.
- A payment provider processes card/wallet payments. The restaurant system stores provider references and payment state, not raw card data.
- The restaurant defines tax rules, currency, service charges, tipping, cancellation, refund, and receipt policies before launch.
- Internet access is expected for live digital ordering. Staff need a documented manual fallback for outages.

**Priority meanings:** **M** = required for the initial production release; **S** = recommended after or alongside MVP where feasible. Security, privacy, accessibility, and recovery requirements apply to every release.

## 13. Functional requirements

### 13.1 Business, location, users, and access

| ID | Priority | Requirement |
|---|---|---|
| FR-001 | M | The system shall let an authorized owner create and configure a restaurant, its locations, business name, contact details, currency, time zone, opening hours, and customer-facing policies. |
| FR-002 | M | The system shall support individual staff accounts with roles for owner/administrator, manager, floor staff/cashier, and kitchen staff. |
| FR-003 | M | The system shall enforce role-based permissions on administrative actions, payment recording, order changes, refunds/voids, and report access. |
| FR-004 | M | An administrator shall be able to invite, deactivate, and reset access for staff; deactivated users shall no longer authenticate. |
| FR-005 | S | The system shall support multiple locations under one business, with location-specific menus, tables, users, tax settings, and reports. |

### 13.2 Menu and availability

| ID | Priority | Requirement |
|---|---|---|
| FR-006 | M | Authorized staff shall create, edit, order, publish, and archive menu categories and items. |
| FR-007 | M | Each item shall support a name, description, price, category, display order, and availability state; optional fields shall include image, preparation-time estimate, allergens, dietary labels, and modifiers. |
| FR-008 | M | The system shall support required and optional item choices, including allowed values, selection limits, and price adjustments. |
| FR-009 | M | Authorized staff shall change an item’s availability; unavailable items shall not be newly ordered, and active carts shall be revalidated at submission. |
| FR-010 | M | An accepted order shall retain a snapshot of item names, choices, quantities, and prices so later menu edits do not rewrite historical bills. |
| FR-011 | S | The system shall support scheduled menus and availability windows based on the restaurant’s configured time zone. |
| FR-012 | S | The system shall support stock thresholds for configured inventory-linked items and generate a low-stock alert when a threshold is reached. Stock deductions and recipes require a separately defined inventory model. |

### 13.3 Tables and QR codes

| ID | Priority | Requirement |
|---|---|---|
| FR-013 | M | Authorized staff shall create, rename, group, activate, deactivate, and reassign restaurant tables. |
| FR-014 | M | The system shall generate a printable QR code for each active table, mapping it to a non-guessable public identifier and the correct location/table. |
| FR-015 | M | A manager shall be able to revoke or regenerate a QR code; a revoked code shall not open an active ordering session. |
| FR-016 | M | The guest page shall display the identified restaurant and table before order confirmation and provide a clear staff-help route if the table appears incorrect. |
| FR-017 | S | Staff shall be able to set table states such as available, occupied, reserved, and needs reset, with a history of state changes. |

### 13.4 Guest menu, cart, and ordering

| ID | Priority | Requirement |
|---|---|---|
| FR-018 | M | A guest shall be able to open the menu from a supported mobile browser without installing an application or creating an account. |
| FR-019 | M | The guest shall be able to browse categories, search or filter items, view item details, select permitted modifiers, set quantities, and add/remove items from a cart. |
| FR-020 | M | Before submission, the system shall show the table, items, choices, quantities, item prices, applicable charges, and total, and require an explicit confirmation. |
| FR-021 | M | The server shall validate item availability, permitted choices, current price, table state, and totals at submission; client-provided totals shall never be trusted. |
| FR-022 | M | A successful submission shall create one uniquely identified order and return a durable confirmation that the guest can revisit during the session. |
| FR-023 | M | Repeated taps, retries, or network timeouts shall not create duplicate orders for the same submission attempt. |
| FR-024 | M | The system shall allow a guest to place additional orders against the active table session where restaurant policy permits. |
| FR-025 | S | The guest shall be able to add an order note subject to length and content validation; staff shall be able to distinguish notes from item modifiers. |
| FR-026 | S | The guest interface shall provide configurable language selection and display localized menu labels, currency, and policy text. |

### 13.5 Kitchen and order operations

| ID | Priority | Requirement |
|---|---|---|
| FR-027 | M | Each accepted guest order shall appear on the correct location’s kitchen display with order ID, table, time, items, quantities, modifiers, and notes. |
| FR-028 | M | Authorized kitchen staff shall acknowledge and update order state using configured stages, at minimum new, accepted, preparing, ready, and cancelled/voided. |
| FR-029 | M | The system shall record who changed an order state and when; invalid state transitions shall be rejected or require an authorized override. |
| FR-030 | M | The kitchen display shall visually distinguish new, overdue, and completed tickets and provide sorting/filtering suitable for active service. |
| FR-031 | M | Authorized floor staff shall mark an order or items as served and record a reason for cancellation, rejection, or post-acceptance change. |
| FR-032 | S | The system shall support routing items to configured preparation stations (for example, kitchen or bar) while retaining a consolidated guest order. |
| FR-033 | S | The guest-facing page shall show a useful order status where enabled, without exposing internal staff notes. |

### 13.6 Service requests

| ID | Priority | Requirement |
|---|---|---|
| FR-034 | M | A guest shall be able to submit a service request associated with their table, such as requesting staff assistance or Wi-Fi information. |
| FR-035 | M | The floor team shall receive, acknowledge, complete, and close service requests independently from kitchen orders. |
| FR-036 | M | The guest shall receive confirmation that a request was submitted; repeated requests shall remain individually identifiable. |
| FR-037 | S | Managers shall be able to configure request types, availability, routing, and optional priority. |

### 13.7 Bills, payments, and receipts

| ID | Priority | Requirement |
|---|---|---|
| FR-038 | M | The system shall calculate a bill from accepted order snapshots and configured currency, tax, fee, discount, and rounding rules. |
| FR-039 | M | The guest and authorized staff shall be able to view an itemized bill for the active table session. |
| FR-040 | M | The system shall support the configured payment methods: online payment, cash at table, and cash/card at counter as applicable to the business. |
| FR-041 | M | Online payment shall use a supported payment provider; the bill shall be marked paid only from a verified provider confirmation or reconciliation event. |
| FR-042 | M | Payment initiation, provider callbacks, retries, and webhook replays shall be idempotent and linked to the correct bill and provider transaction reference. |
| FR-043 | M | Authorized staff shall record cash or counter payments, with amount, method, staff identity, timestamp, and receipt/reference where available. |
| FR-044 | M | Failed, cancelled, pending, paid, and refunded payment states shall be distinguishable; a timeout shall not be treated as success. |
| FR-045 | M | The system shall prevent a paid bill from being charged again without an explicit, authorized new transaction. |
| FR-046 | S | The system shall support split bills, partial payments, discounts, tips, and refunds only after business rules, permissions, and audit behavior are approved. |
| FR-047 | S | The system shall provide a printable or digital receipt and retain a payment reconciliation view for authorized staff. |

### 13.8 Feedback, notifications, and reporting

| ID | Priority | Requirement |
|---|---|---|
| FR-048 | M | A guest shall be able to submit an optional star rating and, where configured, written feedback after service. |
| FR-049 | M | Internal feedback shall be stored separately from any third-party public review; the guest may optionally follow a public-review link. |
| FR-050 | M | The system shall notify the appropriate staff when a new order or configured critical event occurs, with delivery failure visible to administrators. |
| FR-051 | S | The system shall send configured WhatsApp Business notifications for events such as new orders and low-stock alerts, subject to provider approval, templates, and consent rules. |
| FR-052 | M | Authorized managers shall view order and sales summaries for a selected location and time period. |
| FR-053 | M | Reports shall state their time zone, date range, currency, included statuses, and calculation basis; sales totals shall be reconcilable to payment records. |
| FR-054 | S | Authorized managers shall export permitted reports in a common format, with access and export events audited. |
| FR-055 | S | The system shall provide configurable alerts for overdue kitchen tickets, low stock, and notification or payment integration failures. |

### 13.9 Audit, support, and configuration

| ID | Priority | Requirement |
|---|---|---|
| FR-056 | M | The system shall maintain an append-only audit history for authentication-sensitive events, staff/permission changes, menu/price changes, order edits, state transitions, and payment adjustments. |
| FR-057 | M | Authorized support/management users shall be able to search orders by order ID, table, status, and time range without exposing payment secrets. |
| FR-058 | M | The system shall provide understandable validation and failure messages and a support/contact route for guests and staff. |
| FR-059 | S | Administrators shall configure retention periods, notification destinations, order-status labels, service types, and operational thresholds. |

## 14. Non-functional requirements

The figures below are **proposed initial acceptance targets**, not facts from the video. Confirm them against expected locations, traffic, budget, jurisdiction, and hosting provider before committing to production service levels.

| ID | Quality attribute | Requirement / proposed target |
|---|---|---|
| NFR-001 | Availability | Production guest ordering and staff operations shall target 99.9% monthly availability, excluding scheduled maintenance announced in advance. |
| NFR-002 | Performance | For normal operating load, guest menu pages shall reach usable content within 2.5 seconds at the 95th percentile on a representative mobile connection; core API responses shall target under 500 ms at P95, excluding third-party provider latency. |
| NFR-003 | Capacity | The service shall scale horizontally and pass an agreed load test for the forecast peak. Initial planning assumption: 100 concurrent guest sessions and 25 order submissions/minute per location; revise using measured demand. |
| NFR-004 | Reliability | An order shall not be acknowledged as accepted until durably stored and queued for kitchen delivery. The system shall recover or clearly expose delayed events rather than silently dropping them. |
| NFR-005 | Consistency | Order totals, payment status, and table/location associations shall be calculated and validated server-side; the same confirmed payment event shall not be applied twice. |
| NFR-006 | Recovery | Proposed recovery objectives: RPO no greater than 15 minutes and RTO no greater than 4 hours. Backups and restoration shall be tested at least quarterly. |
| NFR-007 | Security | All network traffic shall use TLS; staff authentication, least-privilege authorization, secure session handling, input validation, rate limiting, secret management, and security logging shall be implemented. |
| NFR-008 | Payment security | Card data shall be handled by the payment provider’s hosted/tokenized components. The restaurant application shall not store CVV or full payment-card numbers. Confirm applicable PCI DSS responsibilities with the acquirer/provider. |
| NFR-009 | Privacy | Collect only data necessary to fulfil orders and legal obligations. Document purposes, lawful basis/consent where required, retention, access, deletion, and processor relationships for each deployment jurisdiction. |
| NFR-010 | Accessibility | Guest and staff interfaces shall target WCAG 2.2 AA, including keyboard navigation, screen-reader semantics, contrast, scalable text, and non-color status cues. |
| NFR-011 | Compatibility | The guest site shall support current and previous major versions of common mobile browsers on iOS and Android; define and test exact browser/device versions before release. |
| NFR-012 | Usability | A first-time guest shall be able to identify the table, select an item, and submit an order without staff guidance in moderated usability tests; the exact completion threshold shall be agreed before pilot. |
| NFR-013 | Maintainability | Code shall be modular, reviewed, documented, linted, and covered by automated unit, integration, and end-to-end tests for critical flows. Database changes shall be versioned and reversible where safe. |
| NFR-014 | Observability | Production shall expose structured logs, metrics, traces, health checks, and actionable alerts for order latency/loss, payment state mismatch, queue backlog, failed notifications, and availability. |
| NFR-015 | Auditability | Audit records for financial and privileged actions shall be time-stamped, access-controlled, tamper-evident, and retained according to the approved legal/accounting schedule. |
| NFR-016 | Localization | Currency, time zone, date/time display, language, tax labels, and number formatting shall be configurable per location; calculations shall use decimal-safe monetary representations. |
| NFR-017 | Degraded operation | The system shall clearly indicate outages or stale order status. Staff shall have a documented manual process and a reconciliation procedure after service restoration. |
| NFR-018 | Portability | Deployment configuration, secrets, and environment-specific settings shall be separated from application code; data export shall use documented formats. |
| NFR-019 | Data integrity | Foreign keys or equivalent constraints shall prevent orphaned order lines, payments, and table references; destructive deletion of financial history shall be disallowed. |
| NFR-020 | Supportability | Each production release shall include release notes, rollback instructions, operational runbooks, and a named escalation route for payment and ordering incidents. |

## 15. Technical requirements and reference architecture

These are implementation requirements, not a mandate to use a specific vendor or programming language. The design should remain replaceable at integration boundaries.

### 15.1 Application components

1. **Guest web application:** Responsive, mobile-first website/PWA for QR entry, menu, cart, order confirmation, service requests, bill, payment handoff, receipt, and feedback.
2. **Staff/manager portal:** Authenticated web application for menu, tables/QRs, availability, orders, staff, reports, and settings.
3. **Kitchen display system (KDS):** Authenticated, persistent screen for live tickets, acknowledgments, preparation state, overdue highlighting, and recovery after refresh/reconnect.
4. **Backend API:** Versioned application API enforcing authorization, business rules, validation, pricing, idempotency, and audit events. A modular monolith is a suitable initial architecture unless scale/team boundaries justify services.
5. **Relational database:** PostgreSQL or an equivalent managed relational database for transactional restaurant, order, bill, and payment-reference data.
6. **Asynchronous event/queue component:** Durable queue or outbox-driven worker for KDS delivery, WhatsApp/email/SMS notifications, and report generation; delivery shall support retries and deduplication.
7. **External adapters:** Separate adapters for payment provider, WhatsApp Business provider, optional POS/accounting integration, and public review links.
8. **Operational services:** Centralized logs/metrics/traces, alerting, backups, secret storage, and a managed deployment/runtime environment.

Redis or a comparable cache may be added for short-lived cache/session/rate-limit use, but it shall not be the only durable store for orders, payments, or audit history.

### 15.2 Technical implementation constraints

- The guest QR must resolve to an HTTPS domain controlled by the restaurant/system; the QR payload shall contain an opaque identifier, not a table name that can be used to enumerate internal records.
- Server-side APIs shall authorize every staff action and validate object ownership by business/location; hiding a UI control is not authorization.
- Money shall be represented in integer minor units or a decimal type with explicit currency and rounding policy; binary floating-point shall not be used for financial calculations.
- Order submission, payment creation, provider callbacks, and notification dispatch shall use idempotency keys or equivalent deduplication.
- Realtime KDS updates shall use an authenticated channel (for example WebSocket/SSE) with reconnect and periodic state resynchronization; polling fallback may be provided.
- External integrations shall use provider timeouts, bounded retries with backoff, idempotent handlers, signature verification where supported, and dead-letter/manual-retry handling.
- Payment webhooks shall be signature-verified, replay-safe, and reconciled with provider transaction IDs. A browser redirect alone shall not establish payment success.
- All dates shall be persisted in UTC and rendered in the location’s configured time zone.
- Database migrations shall be version-controlled and run through a controlled release process; production data shall not be used in development/test environments without approved de-identification.
- Secrets and provider credentials shall be stored in a managed secret store/environment injection mechanism, never in source control, QR codes, or client bundles.
- File/image uploads shall enforce size/type limits, malware/content validation as appropriate, and private storage rules where content is not public.

### 15.3 Core data entities

The implementation shall define a versioned schema covering at least:

- **Business, Location, User, Role, Permission**
- **Table, QRCode/QRToken, TableSession**
- **MenuCategory, MenuItem, ModifierGroup, ModifierOption, AvailabilityWindow**
- **Order, OrderLine, OrderStatusEvent, KitchenStation**
- **ServiceRequest, ServiceRequestStatusEvent**
- **Bill, Tax/ChargeRule, Discount, Payment, PaymentEvent, Refund**
- **InventoryItem/StockEvent** if inventory deductions/alerts are implemented
- **Feedback, Notification, NotificationDelivery**
- **AuditEvent, IntegrationCredentialReference, ReportJob**

Every tenant-owned record shall include a business/location ownership reference as applicable. Financial and order records shall retain immutable snapshots and references rather than depending on mutable menu data.

### 15.4 API and integration requirements

- APIs shall be documented using OpenAPI or an equivalent machine-readable contract and versioned for backward-compatible evolution.
- The API shall provide operations for public menu/session access, order submission/status, guest service requests, staff authentication, menu/table/order/payment management, and reporting.
- Public endpoints shall be rate-limited and protected against automated abuse; staff endpoints shall require authenticated role-scoped access.
- The payment integration shall support payment initiation, provider confirmation/webhook processing, status inquiry, refund where approved, and reconciliation export.
- WhatsApp delivery shall use an approved Business integration/provider and approved templates where required; notification failures shall not roll back a valid food order.
- POS/accounting integration, if selected, shall define the authoritative source for menu, tax, sales, settlement, and refund data before implementation.
- Integration contracts shall define timeouts, retries, signatures, error mapping, data retention, and provider outage behavior.

### 15.5 Environments, delivery, and operations

- Maintain isolated local/development, automated test, staging, and production environments with separate data, credentials, and provider accounts.
- Use CI to run formatting/linting, static analysis, dependency/security checks, unit/integration tests, and build verification on every change.
- Release through reviewed, repeatable deployment automation; support health checks, gradual rollout where possible, and a tested rollback path.
- Store production data in a managed database with encryption at rest, automated backups, point-in-time recovery where available, and periodic restore drills.
- Define log redaction so passwords, tokens, card data, and unnecessary personal data never enter logs.
- Publish operational dashboards and alerts for API availability/latency, order-to-KDS delay, queue backlog, payment mismatches, provider errors, and backup failures.
- Maintain incident runbooks for internet/provider outage, KDS outage, incorrect table mapping, payment reconciliation mismatch, suspected account compromise, and data restoration.

## 16. Acceptance criteria for initial production release

The MVP is ready for a controlled pilot only when all of the following pass:

1. A guest can scan a valid table QR, confirm the correct table, browse available items, choose modifiers, submit an order once, and see a confirmation.
2. The order is durably stored and appears on the correct KDS with the correct item/price snapshot; staff can update its state and the audit history records the changes.
3. Unavailable items, invalid modifiers, changed prices, invalid/revoked QRs, duplicate submissions, and network retry cases produce safe and understandable outcomes.
4. Service requests reach the floor workflow and can be acknowledged and resolved without appearing as food tickets.
5. Bills calculate using approved tax/fee/rounding rules; online and staff-recorded payments produce correct, auditable states; failed or duplicated callbacks do not mark a bill paid twice.
6. Staff permissions prevent unauthorized menu, order, payment, refund, and user-management actions.
7. Manager reports reconcile to the defined payment/order source of truth for the tested period and time zone.
8. Critical guest/staff flows pass accessibility, supported-browser, security, backup-restore, and agreed peak-load tests.
9. A tabletop/manual fallback and post-outage reconciliation procedure are documented and demonstrated to staff.

## 17. Decisions required before implementation

The following are business decisions, not safe assumptions for engineering to make:

- Initial product scope: one restaurant or multiple locations; dine-in only or takeaway/delivery too.
- Country/jurisdiction, currency, tax and service-charge rules, receipt requirements, privacy obligations, and data-retention periods.
- Whether a table has one shared session/bill or separate guest bills; split payment and partial-payment policy.
- Whether guests can edit/cancel after submission and which staff role can approve changes, voids, refunds, and discounts.
- Payment provider, supported payment methods, settlement/reconciliation owner, and POS/accounting source of truth.
- Kitchen stages, station routing, order acceptance policy, delay thresholds, and guest-visible status updates.
- Whether inventory is a simple low-stock alert or full ingredient/recipe depletion with purchasing workflows.
- WhatsApp provider, message templates, recipients, consent, operating hours, and fallback channel.
- Staff device/browser/hardware requirements for KDS and counter workflows.
- Expected peak concurrency, service-level objectives, hosting region, budget, support hours, and recovery objectives.
- Whether hotel room service/PMS integration is a later product phase or excluded entirely.

## 18. Recommended implementation phases

1. **Discovery and policy:** Resolve section 17, confirm legal/accounting/payment requirements, and agree measurable NFR targets.
2. **MVP:** Staff access, menu/availability, table/QR management, guest menu/cart/order, KDS, service requests, bill, one online provider plus staff-recorded cash, basic audit, and core operational reporting.
3. **Operational hardening:** Reconciliation, receipts, backups/restore, alerting, accessibility, load/security testing, role review, and staff runbooks.
4. **Enhancements:** WhatsApp alerts, low-stock logic, feedback analytics, exports, multiple locations, kitchen stations, scheduled menus, and approved POS integration.
5. **Hotel extension (separate scope):** PMS identity/session integration, room-service delivery, folio posting, room/housekeeping workflows, and hotel-specific compliance and permissions.

## 19. Step-by-step development plan

Follow the sequence below so foundational business decisions and data contracts are settled before dependent features are built. Each step should produce a reviewable deliverable and pass its stated exit check before the next dependent step begins.

### Phase 1 — Discovery and product definition

1. **Confirm users, scope, and launch location.** Interview owner/manager, kitchen, floor/cashier staff, and representative guests. Confirm one location vs. multiple, dine-in vs. takeaway, supported languages, devices, and launch jurisdiction.  
   **Deliverable:** Signed scope statement, user roles, and MVP boundary.
2. **Resolve business policies.** Decide currency, taxes, fees, tips, receipts, order edits/cancellations, split bills, refunds, payment methods, table-session rules, and data retention. Identify POS/accounting source of truth.  
   **Deliverable:** Approved policy and decision register; no unresolved policy that changes payment or bill calculations.
3. **Set measurable service targets.** Forecast peak guests/orders, agree availability/performance/recovery targets, support hours, accessibility target, and budget.  
   **Deliverable:** Baseline NFRs updated from the provisional targets in section 14.
4. **Map workflows and exceptions.** Walk through opening, ordering, kitchen, service requests, payment, closeout, and outage scenarios with staff.  
   **Deliverable:** Approved workflow diagrams, order/payment state transitions, and exception procedures.
5. **Define MVP acceptance tests.** Turn section 16 into test cases with expected outcomes and sample data.  
   **Deliverable:** Traceability from FR/NFR IDs to acceptance tests and owners.

### Phase 2 — UX, architecture, and project foundation

6. **Create user journeys and wireframes.** Design guest QR/menu/cart/confirmation/bill screens, staff order/table flows, manager configuration, and KDS. Review mobile usability and accessibility with representative users.  
   **Deliverable:** Approved wireframes/design system and accessible interaction patterns.
7. **Choose the implementation stack and hosting.** Select frontend/backend/database/runtime, hosting region, queue, observability, payment provider, and messaging provider based on team skills and operational requirements.  
   **Deliverable:** Architecture decision records, threat model, deployment diagram, and cost estimate.
8. **Define contracts and domain model.** Specify API schemas, database entities, tenant/location boundaries, order/payment state machines, immutable order-line price snapshots, event names, and idempotency behavior.  
   **Deliverable:** Versioned API specification, ER diagram, and migration conventions.
9. **Create repository and delivery pipeline.** Configure code review, branch protections, formatting/linting, type/static checks, automated tests, dependency scanning, secrets handling, CI, and development/staging environments.  
   **Deliverable:** Reproducible build/deploy pipeline; no production secrets in code.
10. **Implement shared foundations.** Add configuration management, database migrations, logging/metrics/tracing, error handling, health checks, audit-event framework, and environment-specific settings.  
    **Exit check:** A minimal service deploys to staging, reports health, and emits useful non-sensitive telemetry.

### Phase 3 — Core backend and staff administration

11. **Implement identity and permissions.** Build staff sign-in, session handling, role-based authorization, account lifecycle, and audit logging for privileged changes.  
    **Exit check:** Automated tests prove each role can perform only its permitted actions.
12. **Implement business/location and table setup.** Build restaurant settings, tables, table states, opaque QR identifiers, printable QR output, revocation, and reassignment.  
    **Exit check:** A QR resolves to the correct active location/table; revoked identifiers cannot start orders.
13. **Implement menu and availability management.** Build categories, items, modifiers, price/availability editing, validation, and historical price snapshots. Add scheduled menus only if included in MVP.  
    **Exit check:** Staff changes affect new carts; accepted orders retain their original item/price details.
14. **Implement order and table-session services.** Add order creation, item snapshots, state transitions, cancellation/change reasons, table association, transaction boundaries, and duplicate-submission protection.  
    **Exit check:** Concurrent/retried submissions do not create duplicate orders or inconsistent totals.
15. **Implement the durable event path.** Ensure accepted orders are durably recorded and delivered to the KDS through an outbox/queue or equivalent reliable mechanism. Add retries, deduplication, and visible failure handling.  
    **Exit check:** Simulated worker/KDS interruption does not lose an accepted order; backlog recovery is observable.

### Phase 4 — Guest and staff applications

16. **Build the guest menu journey.** Implement QR landing/table confirmation, menu browsing, item details, modifiers, cart, server-side price/availability revalidation, and accessible responsive behavior.  
    **Exit check:** A guest can complete the order journey on supported mobile browsers without an account.
17. **Build order confirmation and status.** Show an unambiguous order ID and confirmation only after durable acceptance; show useful status without leaking internal staff notes.  
    **Exit check:** Refresh/reconnect preserves the same order and does not resubmit it.
18. **Build the KDS.** Show new orders, ticket detail, station/priority if needed, staff acknowledgment, preparation states, overdue indicators, and reconnect/resynchronization behavior.  
    **Exit check:** Kitchen staff can process a test order from new to ready; status events are audited.
19. **Build table and floor operations.** Provide table overview, service request queue, order delivery, table reset state, and authorized manual order/payment support.  
    **Exit check:** Floor staff can respond to a guest request and close/reset a table without interfering with an active bill.
20. **Build manager administration.** Add staff management, menu/prices/availability, QR/table tools, order search, and essential configuration.  
    **Exit check:** Manager tasks can be completed without direct database access.

### Phase 5 — Billing, payments, and reporting

21. **Implement bill calculation.** Apply approved tax/fee/discount/tip/rounding rules to immutable order snapshots using decimal-safe arithmetic.  
    **Exit check:** Finance-approved examples produce exact expected totals, including edge cases.
22. **Integrate online payment in test mode.** Add provider checkout/tokenization, signed webhook verification, idempotency, pending/success/failure/cancel states, reconciliation references, and refund flow only if approved.  
    **Exit check:** Success is recorded only from verified provider state; timeout, replay, and failure cases never double-charge or falsely close a bill.
23. **Implement cash/counter settlement and receipts.** Restrict payment recording to authorized staff and capture amount, method, user, timestamp, and receipt reference.  
    **Exit check:** Cash and online payments reconcile to the same bill without duplicate settlement.
24. **Build reports and audit search.** Deliver agreed daily sales/order summaries with explicit time zone, status inclusion, currency, and reconciliation basis; add authorized order lookup/export if in scope.  
    **Exit check:** Report totals match payment/order records for independently verified sample periods.

### Phase 6 — Integrations and product enhancements

25. **Add service requests and notifications.** Route requests to floor staff and add new-order alerts. Integrate WhatsApp only after provider setup, consent/template rules, retries, and failure monitoring are agreed.  
    **Exit check:** Notification outages do not block ordering; failed delivery is visible and retryable.
26. **Add inventory alerts if in scope.** Define what stock means, how orders consume it, when manual adjustments occur, and how thresholds behave before coding alerts.  
    **Exit check:** Low-stock test scenarios produce correct alerts without claiming recipe-level inventory accuracy the product does not support.
27. **Add feedback and public-review links.** Keep internal feedback optional and separate from third-party reviews; confirm retention and privacy behavior.  
    **Exit check:** Guests can skip feedback and still receive bill/payment confirmation.

### Phase 7 — Verification, pilot, and production

28. **Complete automated and exploratory testing.** Run unit, API/integration, browser end-to-end, concurrency/idempotency, accessibility, supported-device, and regression tests for critical flows.  
    **Exit check:** Section 16 acceptance suite passes; known defects have owners and severity-based release decisions.
29. **Complete security and privacy review.** Threat-model QR abuse, tenant separation, staff access, payment callbacks, data exposure, uploads, rate limits, secrets, logging, and retention. Remediate critical/high findings before production.  
    **Exit check:** Security/privacy sign-off and documented incident response contacts.
30. **Validate operations and recovery.** Test database restore, queue recovery, provider outage, KDS reconnect, manual fallback, reconciliation, monitoring alerts, and rollback.  
    **Exit check:** Staff can follow runbooks in a simulation; recovery targets are demonstrated or risks accepted.
31. **Run a limited pilot.** Train one shift or service area, use a small table/menu set, retain paper/manual fallback, monitor orders and settlements, and collect staff/guest feedback.  
    **Exit check:** Pilot issues are triaged; order/payment reconciliation has no unexplained variance.
32. **Launch in stages.** Expand tables/shifts/locations incrementally, monitor agreed service targets, and keep a rollback/disable-QR plan available.  
    **Exit check:** Each expansion gate is approved by the business owner and operations lead.
33. **Operate and improve.** Review incidents, feedback, service metrics, access, backups, provider changes, and dependency updates on a defined cadence. Prioritize improvements from evidence, not assumed benefits.  
    **Deliverable:** Ongoing product backlog, operating review, and release schedule.

### 19.1 Suggested first development milestone

For the first end-to-end demonstration, build only: staff login and roles; menu and table/QR setup; guest menu/cart/order; durable order storage; a basic KDS; order status updates; and a test-mode payment handoff. Use seeded test data and simulated notifications. Do not process real payments or rely on WhatsApp/POS integration until business policies, provider credentials, reconciliation, and failure handling have been reviewed.