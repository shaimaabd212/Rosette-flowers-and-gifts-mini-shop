// MODULE A4 · Orders  ·  Owner: Shora
requireAdmin();
const id = new URLSearchParams(location.search).get("id");
const details = $("#order-details");
const message = $("#message");
const steps = ["pending", "paid", "shipped", "delivered"];

// Helper: make an element and put it inside another
function make(tag, parent, text = "", style = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = style;
  parent.append(element);
  return element;
}

// 1. Page design
function setupDesign() {
  document.body.classList.add("order-page");
  $("#status").remove();
  $('label[for="status"]').remove();
  $("#save-status").remove();
}

// 2. Get the order and show it
async function loadOrder() {
  message.hidden = false;
  message.textContent = "Loading...";
  try {
    const result = await api(`/admin/orders/${id}`);
    const order = result.data || result;
    const title = $("#order-title");
    title.textContent = `Order ${order.id}`;
    make("span", title, order.status, `badge status-badge ${order.status}`);
    details.textContent = "";
    showStatus(order.status);
    showItems(order);
    showDelivery(order);
    message.hidden = true;
  } catch (error) {
    message.textContent = error.message;
  }
}

// 3. Status boxes and buttons
function showStatus(status) {
  const boxes = make("div", details, "", "steps");
  steps.forEach((step, number) => {
    const done = number <= steps.indexOf(status) ? "done" : "";
    make("span", boxes, step, done);
  });
  if (status === "cancelled" || status === "delivered") return;
  const actions = make("div", details, "", "actions");
  const next = steps[steps.indexOf(status) + 1];
  const mark = make("button", actions, `Mark as ${next}`, "mark");
  mark.onclick = () => changeStatus(next);
  const cancel = make("button", actions, "Cancel order", "cancel");
  cancel.onclick = () => {
    if (confirm("Cancel this order?")) changeStatus("cancelled");
  };
}

// 4. Items table and total
function showItems(order) {
  const box = make("div", details, "", "items");
  make("h3", box, "Items");
  const table = make("table", box);
  addRow(table, "th", ["Product", "Price", "Quantity", "Subtotal"]);
  order.items.forEach((item) => {
    const name = item.product?.name || item.product_name || item.name;
    const price = Number(item.price ?? item.unit_price);
    const sum = (price * item.quantity).toFixed(2);
    addRow(table, "td", [name, price.toFixed(2), item.quantity, sum]);
  });
  const total = make("p", box, "", "total");
  make("span", total, "Total");
  make("strong", total, Number(order.total).toFixed(2));
}

function addRow(table, tag, values) {
  const row = table.insertRow();
  values.forEach((value) => make(tag, row, value));
}

// 5. Delivery card
function showDelivery(order) {
  const card = make("div", details, "", "delivery");
  const date = new Date(order.created_at).toLocaleDateString("en-GB",
    { day: "numeric", month: "short", year: "numeric" });
  make("h3", card, "Delivery");
  const info = [["Customer", order.user?.name || "Unknown"], ["Date", date],
    ["Shipping address", order.shipping_address || order.address]];
  info.forEach(([label, value]) => {
    make("small", card, label);
    make("p", card, value);
  });
}

// 6. Save a new status
async function changeStatus(status) {
  const buttons = details.querySelectorAll("button");
  buttons.forEach((button) => button.disabled = true);
  message.hidden = false;
  message.textContent = "Saving...";
  try {
    await api(`/admin/orders/${id}`, { method: "PATCH", body: { status } });
    await loadOrder();
  } catch (error) {
    message.textContent = error.message;
    buttons.forEach((button) => button.disabled = false);
  }
}

setupDesign();
loadOrder();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));
