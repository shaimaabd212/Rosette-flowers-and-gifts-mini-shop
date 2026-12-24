// MODULE S4 · Checkout & orders  ·  Owner: Shaima
// My orders

requireLogin(); // not logged in → login.html?next=orders.html, then back here

const message = $("#message");
const orderList = $("#orders");

// Checkout sends people here with orders.html?placed=23
const placedId = getParam("placed");
if (/^\d+$/.test(placedId ?? "")) {
  showMessage($("#thanks"), "Thank you! Order #" + placedId + " was placed.", "success");
}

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

/** One item: "Rose bouquet × 2", price × quantity. item = { product_name, price, quantity } */
function itemRow(item) {
  const row = element("li", "order__item");
  row.append(
    element("span", "order__item-name", item.product_name + " ×\u00a0" + item.quantity), // \u00a0 = a space that never breaks the line
    element("span", "order__item-price", formatPrice(item.price * item.quantity)),
  );
  return row;
}

/** What you see when the order is open: the items and the address. */
function orderDetails(order) {
  const items = element("ul", "order__items");
  items.append(...order.items.map(itemRow));

  const box = element("div", "order__details");
  box.append(items);
  if (order.shipping_address) box.append(element("p", "order__address", "Shipping address: " + order.shipping_address));
  return box;
}

/** One order: number, date, status, total. Click it to see its items.
    <details> opens and closes by itself, also with the keyboard. <summary> is the line you click. */
function orderRow(order) {
  const line = element("summary", "order__line");
  line.append(
    element("strong", "order__number", "Order #" + order.id),
    element("span", "order__date", orderDate(order.created_at)),
    statusBadge(order.status),
    element("strong", "order__total", formatPrice(order.total)),
  );

  const details = element("details", "order");
  details.append(line, orderDetails(order));
  details.open = String(order.id) === placedId; // the order you just placed starts open

  const row = element("li", "orders__row");
  row.append(details);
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
