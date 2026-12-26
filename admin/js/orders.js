// MODULE A4 · Orders  ·  Owner: Shora
requireAdmin();
const table = $("#orders-table");
const message = $("#message");
const filter = $("#status-filter");
const pages = $("#pagination");
let page = 1;

function showMessage(text) {
  message.textContent = text;
  message.hidden = !text;
}

// Get the orders and show them
async function loadOrders() {
  showMessage(t("Loading…"));
  try {
    const url = `/admin/orders?status=${filter.value}&page=${page}`;
    const result = await api(url);
    const orders = result.data || result;
    table.textContent = "";
    addTitles();
    orders.forEach(addRow);
    showPages(result.last_page || 1);
    showMessage(orders.length ? "" : t("No orders found."));
  } catch (error) {
    showMessage(error.message);
  }
}

// Make the titles
function addTitles() {
  const row = table.insertRow();
  ["Order number", "Customer", "Date", "Items", "Status", "Total"].forEach((title) => {
    const th = document.createElement("th");
    th.textContent = t(title);
    row.append(th);
  });
}

// Make one row
function addRow(order) {
  const row = table.insertRow();
  const link = document.createElement("a");
  link.textContent = `#${order.id}`;
  link.href = `order.html?id=${order.id}`;
  row.insertCell().append(link);
  row.insertCell().textContent = order.user?.name || t("Unknown");
  row.insertCell().textContent = new Date(order.created_at).toLocaleDateString(
    LANG === "ar" ? "ar-LY" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  row.insertCell().textContent = order.items_count ?? order.items?.length;
  const badge = document.createElement("span");
  badge.textContent = t(order.status[0].toUpperCase() + order.status.slice(1));
  badge.className = `status-badge ${order.status}`;
  row.insertCell().append(badge);
  row.insertCell().textContent = Number(order.total).toFixed(2);
}

// Previous and Next buttons
function showPages(lastPage) {
  const previous = document.createElement("button");
  const next = document.createElement("button");
  previous.textContent = t("Previous");
  next.textContent = t("Next");
  previous.className = next.className = "btn";
  previous.disabled = page <= 1;
  next.disabled = page >= lastPage;
  previous.onclick = () => { page--; loadOrders(); };
  next.onclick = () => { page++; loadOrders(); };
  pages.textContent = "";
  pages.append(previous, ` ${t("Page {page} of {last}", { page, last: lastPage })} `, next);
}

// Reload when the status changes
filter.addEventListener("change", () => {
  page = 1;
  loadOrders();
});

loadOrders();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));