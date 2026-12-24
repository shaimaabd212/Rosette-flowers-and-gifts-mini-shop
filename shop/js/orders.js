// MODULE S4 · Checkout & orders  ·  Owner: Shaima
// My orders

requireLogin(); // not logged in → login.html?next=orders.html, then back here

const message = $("#message");
const orderList = $("#orders");

/** <tag class="…">text</tag>. textContent keeps API text safe. */
function element(tag, className, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** "2026-12-22T10:00:00Z" → "22 December 2026" */
function orderDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/** "pending" → a coloured "Pending" badge. The colours are in base.css. */
function statusBadge(status) {
  const text = status.charAt(0).toUpperCase() + status.slice(1);
  return element("span", "badge badge--" + status, text);
}

/** One order: number, date, status, total. order = { id, created_at, status, total, items } */
function orderRow(order) {
  const line = element("div", "order__line");
  line.append(
    element("strong", "order__number", "Order #" + order.id),
    element("span", "order__date", orderDate(order.created_at)),
    statusBadge(order.status),
    element("strong", "order__total", formatPrice(order.total)),
  );

  const row = element("li", "order");
  row.append(line);
  return row;
}

/** GET /orders → a list of my orders */
async function loadOrders() {
  showMessage(message, "Loading your orders…", "info");
  try {
    const orders = await api("/orders");
    showMessage(message, "");

    orders.sort((a, b) => b.id - a.id); // newest first: the newest order has the biggest number
    $("#no-orders").hidden = orders.length > 0;
    orderList.replaceChildren(...orders.map(orderRow));
  } catch (error) {
    if (error.status === 401) requireLogin(); // the login expired
    showMessage(message, "Your orders did not load. " + error.message, "error");
  }
}

if (auth.isLoggedIn()) loadOrders();
