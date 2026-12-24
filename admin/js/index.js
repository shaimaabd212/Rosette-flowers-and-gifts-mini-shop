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

async function loadDashboard() {
  showMessage(messageBox, t("Loading…"), "info");
  try {
    const stats = await api("/admin/stats");
    renderStatCards(stats);
    renderOrdersByStatus(stats.orders_by_status);
    $("#details").hidden = false;
    showMessage(messageBox, "");
  } catch (error) {
    if (error.status === 401 || error.status === 403) { logout("login.html"); return; } // login expired
    showMessage(messageBox, t("The dashboard did not load.") + " " + error.message, "error");
  }
}

$("#logout-button").addEventListener("click", () => logout("login.html"));

if (auth.isAdmin()) loadDashboard();
