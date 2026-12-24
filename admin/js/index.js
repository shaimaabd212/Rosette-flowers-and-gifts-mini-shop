// MODULE A1 · Dashboard  ·  Owner: Yasmina
// Admin · Dashboard: GET /admin/stats
requireAdmin(); // not an admin → back to login.html

const messageBox = $("#message");

/** <tag class="…">text</tag>. textContent keeps API text safe. */
function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** Four cards: revenue, orders, customers, products. */
function renderStatCards(stats) {
  const cards = [
    ["Revenue", priceText(stats.revenue)],
    ["Orders", stats.orders],
    ["Customers", stats.customers],
    ["Products", stats.products],
  ];
  $("#stats").replaceChildren(...cards.map(([label, value]) => {
    const card = document.createElement("div");
    card.className = "stat-card";
    card.append(element("span", "stat-card__label", t(label)), element("strong", "stat-card__value", value));
    return card;
  }));
}

const STATUS_LABELS = { pending: "Pending", paid: "Paid", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled" };

/** A bar for each status. The longest bar is the status with the most orders. */
function renderOrdersByStatus(counts = {}) {
  const most = Math.max(1, ...Object.values(counts).map(Number));
  $("#orders-by-status").replaceChildren(...Object.keys(STATUS_LABELS).flatMap((status) => {
    const count = Number(counts[status] ?? 0);
    const track = element("div", "status-bars__track", "");
    const bar = element("div", "status-bars__bar status-bars__bar--" + status, "");
    bar.style.width = (count / most) * 100 + "%";
    track.append(bar);
    return [element("span", "", t(STATUS_LABELS[status])), track, element("strong", "", count)];
  }));
}

/** Products with fewer than 5 left. Each name opens the edit form. */
function renderLowStock(products = []) {
  if (!products.length) {
    $("#low-stock").replaceChildren(element("li", "", t("All products have enough stock.")));
    return;
  }
  $("#low-stock").replaceChildren(...products.map((product) => {
    const item = document.createElement("li");
    const link = element("a", "", product.name);
    link.href = "product-form.html?id=" + encodeURIComponent(product.id);
    item.append(link, element("strong", "low-stock__count", t("{stock} left", { stock: product.stock })));
    return item;
  }));
}

/** The 5 newest orders. Each number opens the order. */
function renderRecentOrders(orders = []) {
  const table = $("#recent-orders");
  table.replaceChildren();
  if (!orders.length) {
    table.createTBody().insertRow().append(element("td", "", t("No orders yet.")));
    return;
  }

  const head = table.createTHead().insertRow();
  ["Order number", "Customer", "Date", "Status", "Total"].forEach((title) => {
    const th = element("th", "", t(title));
    th.scope = "col";
    head.append(th);
  });

  const body = table.createTBody();
  orders.slice(0, 5).forEach((order) => {
    const row = body.insertRow();
    const link = element("a", "", "#" + order.id);
    link.href = "order.html?id=" + encodeURIComponent(order.id);
    link.dir = "ltr";
    row.insertCell().append(link);
    row.insertCell().textContent = order.user?.name ?? "";
    row.insertCell().textContent = order.created_at ? dateText(order.created_at) : "";
    row.insertCell().append(element("span", "badge badge--" + order.status, t(STATUS_LABELS[order.status] ?? order.status)));
    row.insertCell().textContent = priceText(order.total);
  });
}

async function loadDashboard() {
  showMessage(messageBox, t("Loading…"), "info");
  try {
    const stats = await api("/admin/stats");
    renderStatCards(stats);
    renderOrdersByStatus(stats.orders_by_status);
    renderLowStock(stats.low_stock);
    renderRecentOrders(stats.recent_orders);
    $("#details").hidden = false;
    showMessage(messageBox, "");
  } catch (error) {
    if (error.status === 401 || error.status === 403) { logout("login.html"); return; } // login expired
    showMessage(messageBox, t("The dashboard did not load.") + " " + error.message, "error");
  }
}

$("#logout-button").addEventListener("click", () => logout("login.html"));

if (auth.isAdmin()) loadDashboard();
