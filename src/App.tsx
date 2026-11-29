import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

type Role = "guest" | "kitchen" | "owner";
type Status = "New" | "Preparing" | "Ready" | "Served";
type MenuItem = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  color: string;
  time: string;
  tag?: string;
  available: boolean;
};
type OrderLine = { item: MenuItem; quantity: number; choice: string };
type Order = {
  id: string;
  table: string;
  guest: string;
  lines: OrderLine[];
  total: number;
  status: Status;
  time: string;
};

const initialMenu: MenuItem[] = [
  { id: 1, name: "Smash burger", category: "Mains", description: "Double-seared patty, aged cheddar, house pickles, and our signature sauce on a toasted brioche bun.", price: 18, image: "🍔", color: "peach", time: "15 min", tag: "Guest favorite", available: true },
  { id: 2, name: "Wild mushroom toast", category: "Starters", description: "Garlic-roasted wild mushrooms, whipped ricotta, lemon, and herbs on sourdough.", price: 14, image: "🍄", color: "sage", time: "10 min", tag: "Vegetarian", available: true },
  { id: 3, name: "Margherita pizza", category: "Mains", description: "San Marzano tomato, fior di latte, basil, and extra-virgin olive oil.", price: 19, image: "🍕", color: "rose", time: "18 min", available: true },
  { id: 4, name: "Crispy calamari", category: "Starters", description: "Lightly fried calamari, green chili aioli, and a squeeze of fresh lemon.", price: 13, image: "🦑", color: "butter", time: "12 min", available: true },
  { id: 5, name: "Mint cooler", category: "Drinks", description: "Fresh mint, lime, sparkling water, and just the right amount of sweetness.", price: 7, image: "🍹", color: "mint", time: "5 min", tag: "Refreshing", available: true },
  { id: 6, name: "Brown butter cake", category: "Desserts", description: "Warm brown-butter cake, vanilla bean cream, and seasonal berries.", price: 10, image: "🍰", color: "lavender", time: "8 min", available: true },
];

const seededOrders: Order[] = [
  { id: "1042", table: "08", guest: "Table 08", lines: [{ item: initialMenu[0], quantity: 2, choice: "Medium · No onions" }, { item: initialMenu[4], quantity: 2, choice: "Regular" }], total: 50, status: "Preparing", time: "2 min ago" },
  { id: "1041", table: "03", guest: "Table 03", lines: [{ item: initialMenu[2], quantity: 1, choice: "Thin crust" }, { item: initialMenu[3], quantity: 1, choice: "Regular" }], total: 32, status: "Ready", time: "8 min ago" },
  { id: "1040", table: "11", guest: "Table 11", lines: [{ item: initialMenu[1], quantity: 1, choice: "Regular" }], total: 14, status: "New", time: "Just now" },
];
const ownerNavigation = [
  { label: "Overview", icon: "grid" },
  { label: "Orders", icon: "order" },
  { label: "Menu", icon: "menu" },
  { label: "Tables", icon: "table" },
  { label: "Sales", icon: "chart" },
];

const money = (amount: number) => `$${amount.toFixed(2)}`;

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    table: <><path d="M3 9h18M5 9v9m14-9v9M3 18h18M7 9V5h10v4" /></>,
    order: <><path d="M6 3h12l2 3v15H4V6l2-3Z" /><path d="M8 11h8m-8 4h8" /></>,
    chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    back: <><path d="M19 12H5m6 6-6-6 6-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    wifi: <><path d="M5 9a11 11 0 0 1 14 0M8 12a6.5 6.5 0 0 1 8 0m-5 4h.01" /><circle cx="12" cy="18" r="1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.grid}</svg>;
}

function App() {
  const [role, setRole] = useState<Role>("guest");
  const [ownerTab, setOwnerTab] = useState("Overview");
  const [guestTab, setGuestTab] = useState("Menu");
  const [tableNumber] = useState(() => {
    const requestedTable = new URLSearchParams(window.location.search).get("table")?.replace(/^T/i, "");
    return requestedTable && /^\d{2}$/.test(requestedTable) ? requestedTable : "08";
  });
  const [menu, setMenu] = useState(initialMenu);
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [orders, setOrders] = useState(seededOrders);
  const [cart, setCart] = useState<OrderLine[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [choice, setChoice] = useState("Regular");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [serviceRequests, setServiceRequests] = useState(["Table 03 · Extra napkins"]);
  const [paymentMethod, setPaymentMethod] = useState("Cash at table");
  const [paymentDone, setPaymentDone] = useState(false);
  const [feedback, setFeedback] = useState(0);
  const [toast, setToast] = useState("");
  const [tables, setTables] = useState(["Available", "Occupied", "Available", "Occupied", "Needs reset", "Available", "Occupied", "Available"]);
  const [qrTable, setQrTable] = useState<string | null>(null);

  const cartTotal = cart.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const activeOrders = orders.filter((order) => order.status !== "Served");
  const currentOrder = orders[0];
  const billOrders = orders.filter((order) => order.table === tableNumber);
  const billTotal = billOrders.reduce((sum, order) => sum + order.total, 0);
  const categories = ["All", ...Array.from(new Set(menu.map((item) => item.category)))];
  const visibleItems = useMemo(() => menu.filter((item) =>
    item.available && (category === "All" || item.category === category) &&
    `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase()),
  ), [menu, category, search]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const addToCart = () => {
    if (!selectedItem) return;
    setCart((existing) => [...existing, { item: selectedItem, quantity, choice }]);
    setSelectedItem(null);
    setQuantity(1);
    setChoice("Regular");
    notify(`${selectedItem.name} added to your order`);
  };

  const submitOrder = () => {
    if (cart.length === 0) return;
    const newOrder: Order = {
      id: String(1043 + orders.length - seededOrders.length),
      table: tableNumber,
      guest: `Table ${tableNumber}`,
      lines: cart,
      total: cartTotal,
      status: "New",
      time: "Just now",
    };
    setOrders((existing) => [newOrder, ...existing]);
    setCart([]);
    setGuestTab("Status");
    notify(`Order #${newOrder.id} sent to the kitchen`);
  };

  const advanceOrder = (orderId: string) => {
    const stages: Status[] = ["New", "Preparing", "Ready", "Served"];
    setOrders((existing) => existing.map((order) => {
      if (order.id !== orderId) return order;
      return { ...order, status: stages[Math.min(stages.indexOf(order.status) + 1, stages.length - 1)] };
    }));
  };

  const toggleAvailability = (id: number) => setMenu((items) => items.map((item) => item.id === id ? { ...item, available: !item.available } : item));

  const addMenuItem = (item: Omit<MenuItem, "id">) => {
    const newItem = { ...item, id: Math.max(0, ...menu.map((menuItem) => menuItem.id)) + 1 };
    setMenu((existing) => [...existing, newItem]);
    setAddItemOpen(false);
    notify(`${newItem.name} added to the menu`);
  };

  const addTable = () => {
    const number = tables.length + 1;
    setTables((existing) => [...existing, "Available"]);
    notify(`Table ${String(number).padStart(2, "0")} added`);
  };

  if (role === "kitchen") {
    return <><Topbar role={role} setRole={setRole} /><main className="kitchen-shell">
      <div className="kitchen-heading"><div><p className="eyebrow">LIVE SERVICE · DEMO MODE</p><h1>Kitchen display</h1><p className="muted">A clear view of what’s cooking, ready, and next up.</p></div><div className="live-pill"><span /> Live queue <b>{activeOrders.length}</b></div></div>
      <div className="kitchen-stats"><Stat label="New orders" value={orders.filter((o) => o.status === "New").length} detail="Need acknowledgment" /><Stat label="Preparing" value={orders.filter((o) => o.status === "Preparing").length} detail="In the kitchen" /><Stat label="Ready to serve" value={orders.filter((o) => o.status === "Ready").length} detail="Waiting for pickup" /></div>
      <div className="ticket-grid">{orders.map((order) => <OrderTicket key={order.id} order={order} onAdvance={() => advanceOrder(order.id)} />)}</div>
    </main>{toast && <Toast>{toast}</Toast>}</>;
  }

  if (role === "owner") {
    return <><Topbar role={role} setRole={setRole} /><div className="admin-layout">
      <aside className="sidebar"><div className="location-select"><span className="location-mark">J</span><span><b>Juniper & Rye</b><small>Downtown · Main floor</small></span><span className="chevron">⌄</span></div><p className="nav-label">WORKSPACE</p>
        {ownerNavigation.map((item) => <button key={item.label} className={`side-link ${ownerTab === item.label ? "selected" : ""}`} onClick={() => setOwnerTab(item.label)}><Icon name={item.icon} />{item.label}{item.label === "Orders" && <span className="nav-count">{activeOrders.length}</span>}</button>)}
        <div className="sidebar-bottom"><div className="avatar">AM</div><span><b>Alex Morgan</b><small>Restaurant owner</small></span><span className="chevron">···</span></div>
      </aside>
      <main className="admin-main">
        <div className="admin-topline"><span>Juniper & Rye <b>/</b> {ownerTab}</span><div className="date-chip">◷ &nbsp;Today, Nov 28 <span>⌄</span></div></div>
        {ownerTab === "Overview" && <OwnerOverview orders={orders} requests={serviceRequests.length} setOwnerTab={setOwnerTab} />}
        {ownerTab === "Orders" && <section><PageTitle eyebrow="SERVICE FLOOR" title="Orders" description="Every ticket, from the first tap to the last plate." /><div className="admin-order-list">{orders.map((order) => <OrderRow key={order.id} order={order} onAdvance={() => advanceOrder(order.id)} />)}</div></section>}
        {ownerTab === "Menu" && <section><PageTitle eyebrow="YOUR OFFERING" title="Menu management" description="Keep the menu current. Changes apply to new guest orders." action={<button className="primary-button compact" onClick={() => setAddItemOpen(true)}>＋ Add item</button>} /><div className="table-card"><div className="table-toolbar"><b>{menu.length} menu items</b><span className="muted">Availability updates instantly in this demo</span></div>{menu.map((item) => <div className="menu-admin-row" key={item.id}><div className={`food-thumb ${item.color}`}>{item.image}</div><div className="menu-admin-name"><b>{item.name}</b><small>{item.category} · {money(item.price)}</small></div><span className={`availability ${item.available ? "is-available" : "is-unavailable"}`}><i />{item.available ? "Available" : "Unavailable"}</span><button className={`toggle ${item.available ? "on" : ""}`} onClick={() => toggleAvailability(item.id)} aria-label={`Set ${item.name} ${item.available ? "unavailable" : "available"}`}><span /></button></div>)}</div></section>}
        {ownerTab === "Tables" && <section><PageTitle eyebrow="FLOOR PLAN" title="Tables" description="A quick read of your dining room, with demo QR table entry." action={<button className="primary-button compact" onClick={addTable}>＋ Add table</button>} /><div className="table-summary"><Stat label="Total tables" value={tables.length} detail="Main dining room" /><Stat label="Available" value={tables.filter((status) => status === "Available").length} detail="Ready for guests" /><Stat label="Needs reset" value={tables.filter((status) => status === "Needs reset").length} detail="Staff follow-up" /></div><div className="floor-grid">{tables.map((status, index) => { const table = `T${String(index + 1).padStart(2, "0")}`; return <div className="floor-table" key={table}><div className="floor-table-header"><span className="table-number">{table}</span><button className={`table-state state-${status.toLowerCase().replace(" ", "-")}`} onClick={() => setTables((existing) => existing.map((value, i) => i === index ? value === "Available" ? "Occupied" : value === "Occupied" ? "Needs reset" : "Available" : value))}><i />{status}</button></div><button className="qr-mark" onClick={() => setQrTable(table)}>▦ &nbsp; View QR</button></div>; })}</div></section>}
        {ownerTab === "Sales" && <SalesView orders={orders} />}
      </main>
    </div>{addItemOpen && <AddMenuItemModal onClose={() => setAddItemOpen(false)} onSave={addMenuItem} />}{qrTable && <QrPreviewModal table={qrTable} onClose={() => setQrTable(null)} />}{toast && <Toast>{toast}</Toast>}</>;
  }

  return <><Topbar role={role} setRole={setRole} /><div className="guest-page">
    <div className="guest-content">
      <div className="restaurant-heading"><div><p className="eyebrow">A LITTLE SOMETHING GOOD</p><h1>Juniper <em>&</em> Rye</h1><p className="restaurant-sub">Seasonal plates, made for sharing.</p></div><div className="table-chip"><span className="table-chip-icon"><Icon name="table" size={16} /></span><span>YOUR TABLE< b>{tableNumber}</b></span><span className="green-dot" /></div></div>
      <div className="guest-tabs">{["Menu", "Status", "Service", "Your bill"].map((tab) => <button key={tab} onClick={() => setGuestTab(tab === "Your bill" ? "Bill" : tab)} className={guestTab === (tab === "Your bill" ? "Bill" : tab) ? "active" : ""}>{tab}{tab === "Menu" && cart.length > 0 && <span className="tab-count">{cart.reduce((sum, line) => sum + line.quantity, 0)}</span>}</button>)}</div>
      {guestTab === "Menu" && <section className="menu-section"><div className="menu-intro"><div><h2>Made fresh, just for you.</h2><p>Take a look around. We’ll bring it to your table.</p></div><div className="searchbox"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find something..." aria-label="Search menu" /></div></div>
        <div className="category-pills">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="food-grid">{visibleItems.map((item) => <button className="food-card" key={item.id} onClick={() => { setSelectedItem(item); setQuantity(1); }}><div className={`food-art ${item.color}`}><span className="food-emoji">{item.image}</span>{item.tag && <span className="food-tag">{item.tag}</span>}<span className="add-circle"><Icon name="plus" size={17} /></span></div><div className="food-info"><div><h3>{item.name}</h3><span>{item.description}</span></div><strong>{money(item.price)}</strong></div><div className="food-meta"><span><Icon name="clock" size={13} /> {item.time}</span><span>View item <Icon name="arrow" size={13} /></span></div></button>)}</div>
        {cart.length > 0 && <div className="cart-bar"><span className="cart-icon"><Icon name="bag" /></span><span><b>{cart.reduce((sum, line) => sum + line.quantity, 0)} items in your order</b><small>{money(cartTotal)} · Table {tableNumber}</small></span><button onClick={() => setGuestTab("Cart")}>Review order <Icon name="arrow" size={16} /></button></div>}
      </section>}
      {guestTab === "Cart" && <GuestCart cart={cart} setCart={setCart} total={cartTotal} table={tableNumber} onBack={() => setGuestTab("Menu")} onSubmit={submitOrder} />}
      {guestTab === "Status" && <GuestStatus orders={orders.filter((order) => order.table === tableNumber)} onService={() => setGuestTab("Service")} />}
      {guestTab === "Service" && <ServiceView requests={serviceRequests} onRequest={(request) => { setServiceRequests((existing) => [`Table ${tableNumber} · ${request}`, ...existing]); notify(`${request} request sent to the team`); }} />}
      {guestTab === "Bill" && <BillView orders={billOrders} total={billTotal} table={tableNumber} method={paymentMethod} setMethod={setPaymentMethod} paid={paymentDone} onPay={() => { setPaymentDone(true); notify("Demo payment recorded — no charge was made"); }} feedback={feedback} onFeedback={() => setGuestTab("Feedback")} />}
      {guestTab === "Feedback" && <FeedbackView feedback={feedback} setFeedback={setFeedback} onFinish={() => { setGuestTab("Menu"); notify("Thanks for sharing your feedback"); }} />}
    </div>
    <aside className="guest-aside"><div className="aside-photo"><span className="aside-sparkle">✳</span><div><span>GOOD FOOD.</span><span>GOOD COMPANY.</span></div><small>Since 2018 · Made with care</small></div><div className="aside-card"><div className="aside-card-icon"><Icon name="wifi" /></div><div><b>Need a hand?</b><p>We’re right here. Tap to call your server.</p></div><button onClick={() => { setGuestTab("Service"); setServiceRequests((existing) => [`Table ${tableNumber} · Assistance requested`, ...existing]); notify("Assistance request sent to the team"); }}>Call server <Icon name="arrow" size={14} /></button></div><div className="demo-caption"><span className="demo-dot" /> Guest ordering demo <span>·</span> No app needed</div></aside>
  </div>{selectedItem && <ItemModal item={selectedItem} quantity={quantity} setQuantity={setQuantity} choice={choice} setChoice={setChoice} onClose={() => setSelectedItem(null)} onAdd={addToCart} />}{toast && <Toast>{toast}</Toast>}</>;
}

function Topbar({ role, setRole }: { role: Role; setRole: (role: Role) => void }) {
  return <header className="topbar"><a className="brand" href="#" onClick={(event) => event.preventDefault()}><span className="brand-symbol">m.</span><span>mise</span></a><span className="demo-label"><i /> INTERACTIVE PROTOTYPE</span><div className="role-switch"><span>EXPLORE</span>{(["guest", "kitchen", "owner"] as Role[]).map((item) => <button key={item} onClick={() => setRole(item)} className={role === item ? "active" : ""}><Icon name={item === "guest" ? "user" : item === "kitchen" ? "order" : "grid"} size={14} />{item === "owner" ? "Owner" : item === "kitchen" ? "Kitchen" : "Guest"}</button>)}</div></header>;
}

function PageTitle({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-title"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">{description}</p></div>{action}</div>;
}

function Stat({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return <div className="stat-card"><span>{label}</span><b>{value}</b><small>{detail}</small></div>;
}

function OwnerOverview({ orders, requests, setOwnerTab }: { orders: Order[]; requests: number; setOwnerTab: (tab: string) => void }) {
  const revenue = orders.filter((order) => order.status === "Served" || order.status === "Ready").reduce((sum, order) => sum + order.total, 0) + 684;
  return <section><PageTitle eyebrow="SATURDAY, NOVEMBER 28" title="Good afternoon, Alex" description="Here’s what’s happening at Juniper & Rye today." action={<span className="open-badge"><i /> Open for service</span>} />
    <div className="overview-stats"><Stat label="Today’s sales" value={money(revenue)} detail="↑ 12.8% vs. last Saturday" /><Stat label="Orders today" value={orders.length + 38} detail="Across 8 active tables" /><Stat label="Avg. order value" value="$32.40" detail="↑ $2.10 this week" /><Stat label="Service requests" value={requests + 4} detail="1 waiting for a response" /></div>
    <div className="overview-grid"><div className="panel sales-panel"><div className="panel-heading"><div><h2>Sales overview</h2><p>Revenue across the day</p></div><button className="text-button" onClick={() => setOwnerTab("Sales")}>Full report <Icon name="arrow" size={14} /></button></div><div className="chart-total"><b>{money(revenue)}</b><span>Today <i>+12.8%</i></span></div><div className="chart"><div className="chart-y"><span>$800</span><span>$600</span><span>$400</span><span>$200</span><span>$0</span></div><div className="chart-area"><div className="chart-lines"><i /><i /><i /><i /><i /></div><svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-label="Sales trend chart"><defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#829575" stopOpacity=".25" /><stop offset="1" stopColor="#829575" stopOpacity="0" /></linearGradient></defs><path d="M0 148 C35 142 44 120 80 128 S130 103 160 110 S205 81 240 100 S290 72 320 79 S360 56 400 72 S452 42 480 55 S535 22 560 34 S582 12 600 16 L600 180 L0 180Z" fill="url(#salesFill)" /><path d="M0 148 C35 142 44 120 80 128 S130 103 160 110 S205 81 240 100 S290 72 320 79 S360 56 400 72 S452 42 480 55 S535 22 560 34 S582 12 600 16" fill="none" stroke="#718766" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x"><span>9 am</span><span>11 am</span><span>1 pm</span><span>3 pm</span><span>5 pm</span><span>7 pm</span></div></div></div></div>
      <div className="panel recent-panel"><div className="panel-heading"><div><h2>Live orders</h2><p>Fresh from the floor</p></div><button className="text-button" onClick={() => setOwnerTab("Orders")}>View all <Icon name="arrow" size={14} /></button></div>{orders.slice(0, 3).map((order) => <div className="recent-order" key={order.id}><div className="order-avatar">T{order.table}</div><div><b>Order #{order.id}</b><small>{order.lines.reduce((sum, line) => sum + line.quantity, 0)} items · {order.time}</small></div><StatusBadge status={order.status} /></div>)}</div></div>
    <div className="quick-stats"><span><i className="quick-dot sage-dot" /> 8 tables occupied</span><span><i className="quick-dot amber-dot" /> 1 request to check</span><button onClick={() => setOwnerTab("Tables")}>Open floor plan <Icon name="arrow" size={14} /></button></div>
  </section>;
}

function SalesView({ orders }: { orders: Order[] }) {
  const gross = orders.reduce((sum, order) => sum + order.total, 0) + 684;
  return <section><PageTitle eyebrow="THE NUMBERS" title="Sales report" description="A clear picture of today’s service. Demo figures are illustrative." action={<button className="secondary-button" onClick={() => window.print()}>Export report ↗</button>} /><div className="overview-stats"><Stat label="Gross sales" value={money(gross)} detail="Today · USD" /><Stat label="Orders" value={orders.length + 38} detail="All order statuses" /><Stat label="Cash & counter" value="$412.00" detail="Demo settlement mix" /><Stat label="Online payments" value="$906.00" detail="Simulated only" /></div><div className="panel sales-detail"><div className="panel-heading"><div><h2>Popular this week</h2><p>Top menu items by orders</p></div><span className="date-chip">This week ⌄</span></div>{[["Smash burger", "126 orders", "$2,268"], ["Margherita pizza", "94 orders", "$1,786"], ["Mint cooler", "81 orders", "$567"], ["Wild mushroom toast", "63 orders", "$882"]].map(([name, count, amount], index) => <div className="popular-row" key={name}><span className="rank">0{index + 1}</span><b>{name}</b><span className="muted">{count}</span><strong>{amount}</strong></div>)}</div></section>;
}

function StatusBadge({ status }: { status: Status }) {
  return <span className={`status-badge badge-${status.toLowerCase()}`}><i />{status}</span>;
}

function OrderTicket({ order, onAdvance }: { order: Order; onAdvance: () => void }) {
  const next: Record<Status, string> = { New: "Accept order", Preparing: "Mark ready", Ready: "Mark served", Served: "Completed" };
  return <article className={`ticket ticket-${order.status.toLowerCase()}`}><div className="ticket-top"><div><span className="ticket-id">#{order.id}</span><span className="ticket-time"><Icon name="clock" size={13} /> {order.time}</span></div><StatusBadge status={order.status} /></div><div className="ticket-table">Table <b>{order.table}</b></div><div className="ticket-items">{order.lines.map((line, index) => <div className="ticket-item" key={`${line.item.id}-${index}`}><b>{line.quantity}×</b><span>{line.item.name}<small>{line.choice}</small></span></div>)}</div><div className="ticket-bottom"><span>{money(order.total)}</span><button className={order.status === "Served" ? "ticket-done" : ""} onClick={onAdvance} disabled={order.status === "Served"}>{next[order.status]}{order.status !== "Served" && <Icon name="arrow" size={14} />}</button></div></article>;
}

function OrderRow({ order, onAdvance }: { order: Order; onAdvance: () => void }) {
  return <div className="order-row"><div className="order-avatar">T{order.table}</div><div className="order-row-main"><b>Order #{order.id}</b><small>{order.lines.map((line) => `${line.quantity}× ${line.item.name}`).join(" · ")}</small></div><span>{order.time}</span><StatusBadge status={order.status} /><button className="row-action" onClick={onAdvance} disabled={order.status === "Served"}>{order.status === "Served" ? "Done" : "Update"} <Icon name="arrow" size={13} /></button></div>;
}

function GuestCart({ cart, setCart, total, table, onBack, onSubmit }: { cart: OrderLine[]; setCart: (cart: OrderLine[]) => void; total: number; table: string; onBack: () => void; onSubmit: () => void }) {
  return <section className="guest-card-page"><button className="back-link" onClick={onBack}><Icon name="back" size={15} /> Back to menu</button><div className="guest-page-heading"><p className="eyebrow">TABLE {table} · REVIEW BEFORE SENDING</p><h2>Your order</h2><p>We’ll get this started as soon as you confirm.</p></div>{cart.length === 0 ? <div className="empty-state"><span>🛍️</span><b>Your order is empty</b><button className="text-button" onClick={onBack}>Browse the menu</button></div> : <><div className="cart-lines">{cart.map((line, index) => <div className="cart-line" key={`${line.item.id}-${index}`}><div className={`food-thumb ${line.item.color}`}>{line.item.image}</div><div><b>{line.item.name}</b><small>{line.choice} · Qty {line.quantity}</small></div><strong>{money(line.item.price * line.quantity)}</strong><button className="remove-line" aria-label={`Remove ${line.item.name}`} onClick={() => setCart(cart.filter((_, i) => i !== index))}><Icon name="close" size={15} /></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Tax <small>(demo estimate)</small></span><b>{money(total * .08)}</b></div><div className="total-line"><span>Total</span><strong>{money(total * 1.08)}</strong></div><button className="primary-button full-button" onClick={onSubmit}>Confirm & send to kitchen <Icon name="arrow" size={16} /></button><p className="fine-print">You can review your bill and choose how to pay after your meal.</p></div></>}</section>;
}

function GuestStatus({ orders, onService }: { orders: Order[]; onService: () => void }) {
  return <section className="guest-card-page"><div className="guest-page-heading"><p className="eyebrow">WE’VE GOT IT FROM HERE</p><h2>Your order status</h2><p>We’ll keep you in the loop while the kitchen works its magic.</p></div>{orders.length === 0 ? <div className="empty-state"><span>🍽️</span><b>No orders yet</b><p>Your confirmed orders will show up here.</p></div> : orders.map((order) => <div className="guest-order-card" key={order.id}><div className="guest-order-top"><div><span className="eyebrow">ORDER #{order.id}</span><h3>Table {order.table}</h3></div><StatusBadge status={order.status} /></div><div className="progress-track">{["New", "Preparing", "Ready", "Served"].map((stage, index) => <div className={`progress-step ${["New", "Preparing", "Ready", "Served"].indexOf(order.status) >= index ? "complete" : ""}`} key={stage}><span>{["New", "Preparing", "Ready", "Served"].indexOf(order.status) > index ? <Icon name="check" size={12} /> : index + 1}</span><small>{stage}</small></div>)}</div><div className="guest-order-items">{order.lines.map((line, index) => <span key={index}>{line.quantity}× {line.item.name}</span>)}</div><div className="guest-order-foot"><span><Icon name="clock" size={14} /> Placed {order.time}</span><b>{money(order.total)}</b></div></div>)}<div className="help-note"><span>Need anything?</span><button className="text-button" onClick={onService}>Ask your server <Icon name="arrow" size={14} /></button></div></section>;
}

function ServiceView({ requests, onRequest }: { requests: string[]; onRequest: (request: string) => void }) {
  const requestTypes = [{ icon: "👋", title: "Call a server", detail: "We’ll be right over." }, { icon: "🧂", title: "Extra napkins", detail: "A few more, please." }, { icon: "📶", title: "Wi-Fi details", detail: "Get connected while you dine." }, { icon: "💧", title: "Water, please", detail: "Fresh water for the table." }];
  return <section className="guest-card-page"><div className="guest-page-heading"><p className="eyebrow">HERE WHEN YOU NEED US</p><h2>How can we help?</h2><p>Choose a request and our floor team will take it from here.</p></div><div className="request-grid">{requestTypes.map((request) => <button className="request-card" key={request.title} onClick={() => onRequest(request.title)}><span>{request.icon}</span><b>{request.title}</b><small>{request.detail}</small><Icon name="arrow" size={16} /></button>)}</div><div className="requests-list"><h3>Recent requests <span>{requests.length}</span></h3>{requests.slice(0, 3).map((request, index) => <div key={`${request}-${index}`}><span><i className={index === 0 ? "request-waiting" : ""} />{request}</span><small>{index === 0 ? "Sent just now" : "Completed"}</small></div>)}</div></section>;
}

function BillView({ orders, total, table, method, setMethod, paid, onPay, feedback, onFeedback }: { orders: Order[]; total: number; table: string; method: string; setMethod: (method: string) => void; paid: boolean; onPay: () => void; feedback: number; onFeedback: () => void }) {
  return <section className="guest-card-page"><div className="guest-page-heading"><p className="eyebrow">NO SURPRISES, JUST GOOD FOOD</p><h2>Your bill</h2><p>Everything from Table {table}, in one place.</p></div><div className="bill-card"><div className="bill-top"><div><b>Juniper & Rye</b><small>Table {table} · Dine in</small></div><span className={paid ? "paid-badge" : "unpaid-badge"}><i />{paid ? "Demo paid" : "Unpaid"}</span></div>{orders.length === 0 ? <p className="bill-empty">Your ordered items will appear here.</p> : orders.flatMap((order) => order.lines.map((line, index) => <div className="bill-item" key={`${order.id}-${index}`}><span>{line.quantity} × {line.item.name}<small>{line.choice}</small></span><b>{money(line.quantity * line.item.price)}</b></div>))}<div className="bill-breakdown"><div><span>Subtotal</span><span>{money(total)}</span></div><div><span>Tax <small>(demo estimate · 8%)</small></span><span>{money(total * .08)}</span></div><div className="bill-total"><b>Total due</b><strong>{money(total * 1.08)}</strong></div></div></div>{!paid ? <div className="payment-section"><h3>How would you like to pay?</h3><p>Payment is simulated for this prototype. No charge will be made.</p>{["Cash at table", "Pay at counter", "Online payment"].map((choice) => <button className={`payment-option ${method === choice ? "selected" : ""}`} key={choice} onClick={() => setMethod(choice)}><span className="radio-dot" /><span><b>{choice}</b><small>{choice === "Cash at table" ? "Your server will collect payment" : choice === "Pay at counter" ? "Settle at the host stand" : "Simulated checkout only"}</small></span><span className="payment-icon">{choice === "Online payment" ? "◎" : choice === "Pay at counter" ? "⌂" : "$"}</span></button>)}<button className="primary-button full-button" onClick={onPay}>Confirm {method.toLowerCase()} <Icon name="arrow" size={16} /></button><div className="simulation-note"><span>ⓘ</span> Demo only — no real payment processing</div></div> : <div className="payment-success"><span><Icon name="check" size={19} /></span><div><b>All settled — thank you!</b><small>Demo payment only. No charge was made.</small></div><button className="text-button" onClick={onFeedback}>Leave a rating <Icon name="arrow" size={14} /></button>{feedback > 0 && <small className="rating-saved">Thanks for the {feedback}-star rating!</small>}</div>}</section>;
}

function FeedbackView({ feedback, setFeedback, onFinish }: { feedback: number; setFeedback: (rating: number) => void; onFinish: () => void }) {
  return <section className="guest-card-page feedback-page"><span className="feedback-icon">✳</span><p className="eyebrow">A LITTLE NOTE FOR OUR TEAM</p><h2>How was your meal?</h2><p>Your feedback helps us make every visit a little better.</p><div className="stars">{[1, 2, 3, 4, 5].map((star) => <button className={feedback >= star ? "active" : ""} key={star} onClick={() => setFeedback(star)} aria-label={`${star} star rating`}>★</button>)}</div><label className="feedback-label">Anything else? <span>Optional</span><textarea placeholder="Tell us what you loved (or what we could do better)..." /></label><button className="primary-button full-button" onClick={onFinish}>Send feedback <Icon name="arrow" size={15} /></button><button className="skip-button" onClick={onFinish}>Maybe next time</button></section>;
}

function ItemModal({ item, quantity, setQuantity, choice, setChoice, onClose, onAdd }: { item: MenuItem; quantity: number; setQuantity: (quantity: number) => void; choice: string; setChoice: (choice: string) => void; onClose: () => void; onAdd: () => void }) {
  const choices = item.category === "Mains" ? ["Regular", "No onions", "Extra spicy"] : ["Regular", "No changes"];
  return <div className="modal-backdrop" onClick={onClose}><section className="item-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" /></button><div className={`modal-art ${item.color}`}><span>{item.image}</span></div><div className="modal-content"><div className="modal-title"><div><p className="eyebrow">{item.category.toUpperCase()} · {item.time.toUpperCase()}</p><h2>{item.name}</h2></div><b>{money(item.price)}</b></div><p className="modal-description">{item.description}</p><div className="choice-section"><b>Make it yours <small>Choose one</small></b><div>{choices.map((option) => <button className={choice === option ? "chosen" : ""} onClick={() => setChoice(option)} key={option}><span className="radio-dot" />{option}</button>)}</div></div><div className="modal-actions"><div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><b>{quantity}</b><button onClick={() => setQuantity(quantity + 1)}>＋</button></div><button className="primary-button" onClick={onAdd}>Add to order · {money(item.price * quantity)} <Icon name="plus" size={15} /></button></div></div></section></div>;
}

function AddMenuItemModal({ onClose, onSave }: { onClose: () => void; onSave: (item: Omit<MenuItem, "id">) => void }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Mains");
  const [price, setPrice] = useState("");
  const categoryStyle: Record<string, Pick<MenuItem, "image" | "color">> = {
    Mains: { image: "🍽️", color: "peach" },
    Starters: { image: "🥗", color: "sage" },
    Drinks: { image: "🥤", color: "mint" },
    Desserts: { image: "🍮", color: "lavender" },
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedPrice = Number(price);
    if (!name.trim() || !description.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) return;
    onSave({
      name: name.trim(),
      description: description.trim(),
      category,
      price: parsedPrice,
      ...categoryStyle[category],
      time: "12 min",
      available: true,
    });
  };

  return <div className="modal-backdrop" onClick={onClose}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="add-item-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" /></button><p className="eyebrow">YOUR OFFERING</p><h2 id="add-item-title">Add a menu item</h2><p className="muted">It’ll be available to guests as soon as you save.</p><form className="admin-item-form" onSubmit={submit}><label>Item name<input autoFocus required maxLength={60} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Roasted tomato pasta" /></label><label>Description<textarea required maxLength={180} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="A short description for the menu" /></label><div className="form-row"><label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>{Object.keys(categoryStyle).map((value) => <option key={value}>{value}</option>)}</select></label><label>Price (USD)<input type="number" required min="0.01" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0.00" /></label></div><div className="admin-form-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button">Add to menu <Icon name="arrow" size={15} /></button></div></form></section></div>;
}

function QrPreviewModal({ table, onClose }: { table: string; onClose: () => void }) {
  const guestUrl = new URL(window.location.href);
  guestUrl.search = "";
  guestUrl.hash = "";
  guestUrl.searchParams.set("table", table.replace(/^T/i, ""));
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(guestUrl.toString(), { width: 240, margin: 2, errorCorrectionLevel: "H" })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrError("Could not generate the table QR code.");
      });
    return () => { active = false; };
  }, [guestUrl.href]);

  return <div className="modal-backdrop" onClick={onClose}><section className="qr-modal" role="dialog" aria-modal="true" aria-labelledby="qr-preview-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" /></button><p className="eyebrow">ACTIVE TABLE QR</p><h2 id="qr-preview-title">{table} guest entry</h2><p className="muted">Scan to open the guest menu for this table.</p>{qrDataUrl ? <img className="active-qr-image" src={qrDataUrl} alt={`Scannable guest menu QR code for ${table}`} /> : <div className="qr-loading">{qrError || "Generating QR code…"}</div>}<div className="qr-modal-caption"><b>Juniper & Rye</b><small>Downtown · Main floor</small><code>{guestUrl.toString()}</code></div><a className="primary-button qr-open-button" href={guestUrl.toString()} target="_blank" rel="noreferrer">Open guest view <Icon name="arrow" size={14} /></a><button className="secondary-button qr-close-button" onClick={onClose}>Close</button></section></div>;
}

function Toast({ children }: { children: React.ReactNode }) {
  return <div className="toast"><span>✓</span>{children}</div>;
}

export default App;
