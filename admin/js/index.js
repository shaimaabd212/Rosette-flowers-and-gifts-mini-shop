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

async function loadDashboard() {
  showMessage(messageBox, t("Loading…"), "info");
  try {
    const stats = await api("/admin/stats");
    renderStatCards(stats);
    showMessage(messageBox, "");
  } catch (error) {
    if (error.status === 401 || error.status === 403) { logout("login.html"); return; } // login expired
    showMessage(messageBox, t("The dashboard did not load.") + " " + error.message, "error");
  }
}

$("#logout-button").addEventListener("click", () => logout("login.html"));

if (auth.isAdmin()) loadDashboard();
