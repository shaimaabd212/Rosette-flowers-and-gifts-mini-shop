// MODULE S4 · Checkout & orders  ·  Owner: Shaima
// My orders
//   GET /orders       → my orders, with items and status
//   GET /orders/{id}  → one order (used only if the list came without items)
//   ?placed=ID        → "Thank you! Order #ID was placed."
requireLogin();

const list = $("#orders");
const message = $("#message");
const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"];

// Thank-you message after checkout
const placed = getParam("placed");
if (placed && /^\d+$/.test(placed)) {
  showMessage($("#thanks"), "Thank you! Order #" + placed + " was placed.", "success");
}

/** Item fields can be named a little differently; read them safely. */
const itemName = (item) => item.product?.name || item.product_name || item.name || "Product #" + item.product_id;
const itemPrice = (item) => item.price ?? item.unit_price ?? item.product?.price ?? 0;
const itemCount = (order) => (order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);

function statusBadge(status) {
  const badge = document.createElement("span");
  const known = STATUSES.includes(status) ? status : "unknown";
  badge.className = "badge badge--" + known;
  badge.textContent = status || "unknown";
  return badge;
}

/** One order: a header button (number, date, status, total) that expands its items. */
function renderOrder(order) {
  const li = document.createElement("li");
  li.className = "order-card card";
  if (String(order.id) === placed) li.classList.add("order-card--new");

  const panelId = "order-items-" + order.id;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "order-card__toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", panelId);

  const number = document.createElement("strong");
  number.className = "order-card__number";
  number.textContent = "Order #" + order.id;

  const date = document.createElement("span");
  date.className = "muted";
  date.textContent = order.created_at ? formatDate(order.created_at) : "";

  const count = document.createElement("span");
  count.className = "muted";
  const n = itemCount(order);
  count.textContent = order.items ? n + (n === 1 ? " item" : " items") : "";

  const total = document.createElement("strong");
  total.className = "order-card__total";
  total.textContent = formatPrice(order.total);

  const chevron = document.createElement("span");
  chevron.className = "order-card__chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "▾";

  toggle.append(number, date, statusBadge(order.status), count, total, chevron);

  const panel = document.createElement("div");
  panel.id = panelId;
  panel.className = "order-card__items";
  panel.hidden = true;

  toggle.addEventListener("click", async () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
    if (!open && !panel.dataset.loaded) await fillItems(panel, order);
  });

  li.append(toggle, panel);
  return li;
}

/** Show the items of an order (from the list, or GET /orders/{id} if missing). */
async function fillItems(panel, order) {
  let items = order.items;
  if (!items) {
    panel.textContent = "Loading items…";
    try {
      const full = await api("/orders/" + order.id);
      items = (full.order || full).items || [];
    } catch (error) {
      panel.textContent = error.status === 404 ? "Order not found." : "Could not load items: " + error.message;
      return;
    }
  }
  panel.replaceChildren();
  panel.dataset.loaded = "true";

  if (order.shipping_address) {
    const address = document.createElement("p");
    address.className = "muted";
    address.textContent = "Ship to: " + order.shipping_address;
    panel.append(address);
  }

  if (items.length === 0) {
    const none = document.createElement("p");
    none.textContent = "No items in this order.";
    panel.append(none);
    return;
  }

  const table = document.createElement("table");
  table.className = "table";
  const head = table.createTHead().insertRow();
  ["Product", "Price", "Qty", "Subtotal"].forEach((label) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = label;
    head.append(th);
  });
  const body = table.createTBody();
  items.forEach((item) => {
    const row = body.insertRow();
    row.insertCell().textContent = itemName(item);
    row.insertCell().textContent = formatPrice(itemPrice(item));
    row.insertCell().textContent = item.quantity;
    row.insertCell().textContent = formatPrice(item.subtotal ?? itemPrice(item) * item.quantity);
  });
  panel.append(table);
}

async function loadOrders() {
  showMessage(message, "Loading your orders…", "info");
  try {
    const data = await api("/orders");
    const orders = Array.isArray(data) ? data : data.data || [];
    showMessage(message, "");
    list.replaceChildren();

    if (orders.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-state";
      const text = document.createElement("p");
      text.textContent = "You have no orders yet.";
      const link = document.createElement("a");
      link.href = "index.html";
      link.className = "btn";
      link.textContent = "Start shopping";
      empty.append(text, link);
      list.append(empty);
      return;
    }

    // Newest first
    orders
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at) || b.id - a.id)
      .forEach((order) => list.append(renderOrder(order)));

    // Open the order that was just placed
    $(".order-card--new .order-card__toggle")?.click();
  } catch (error) {
    if (error.status === 401) return requireLogin();
    showMessage(message, "Could not load your orders: " + error.message, "error");
  }
}

if (auth.isLoggedIn()) loadOrders();
