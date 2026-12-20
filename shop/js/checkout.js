// MODULE S4 · Checkout & orders  ·  Owner: Shaima
// Checkout
//   GET /cart                          → read-only summary (items + total)
//   POST /orders { shipping_address }  → 201 new order (lowers stock, empties the cart)
//   Success → orders.html?placed=ID    ("Thank you! Order #ID was placed.")
//   422 → empty cart / not enough stock / missing address
requireLogin();

const form = $("#checkout-form");
const summary = $("#summary");
const message = $("#message");

function renderSummary(cart) {
  setCartCount(cart.count); // layout.js
  summary.replaceChildren();

  if (!cart.items || cart.items.length === 0) {
    form.hidden = true;
    const text = document.createElement("p");
    text.textContent = "Your cart is empty, so there is nothing to check out.";
    const link = document.createElement("a");
    link.href = "index.html";
    link.className = "btn";
    link.textContent = "Browse products";
    summary.append(text, link);
    return;
  }

  const table = document.createElement("table");
  table.className = "table summary-table";
  const caption = document.createElement("caption");
  caption.className = "visually-hidden";
  caption.textContent = "Items in your order";
  table.append(caption);

  const head = table.createTHead().insertRow();
  ["Product", "Qty", "Subtotal"].forEach((label) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = label;
    head.append(th);
  });

  const body = table.createTBody();
  cart.items.forEach((item) => {
    const row = body.insertRow();
    const name = row.insertCell();
    name.textContent = item.product?.name || "Product #" + item.product_id;
    const price = document.createElement("small");
    price.className = "muted";
    price.textContent = formatPrice(item.product?.price) + " each";
    name.append(document.createElement("br"), price);
    row.insertCell().textContent = item.quantity;
    row.insertCell().textContent = formatPrice(item.subtotal);
  });

  const foot = table.createTFoot().insertRow();
  const label = document.createElement("th");
  label.scope = "row";
  label.colSpan = 2;
  label.textContent = "Total";
  const total = foot.insertCell();
  const strong = document.createElement("strong");
  strong.textContent = formatPrice(cart.total);
  total.append(strong);
  foot.prepend(label);

  summary.append(table);
  form.hidden = false;
}

async function loadSummary() {
  summary.textContent = "Loading your cart…";
  try {
    renderSummary(await api("/cart"));
  } catch (error) {
    if (error.status === 401) return requireLogin();
    summary.textContent = "";
    showMessage(message, "Could not load your cart: " + error.message, "error");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("button[type=submit]", form);
  const address = $("#address").value.trim();
  showFieldErrors(form);
  showMessage(message, "");

  if (!address) {
    showFieldErrors(form, { shipping_address: ["Please enter a shipping address."] });
    $("#address").focus();
    return;
  }

  setLoading(button, true, "Placing order…");
  try {
    const order = await api("/orders", { method: "POST", body: { shipping_address: address } });
    location.href = "orders.html?placed=" + encodeURIComponent(order.id);
  } catch (error) {
    if (error.status === 401) return requireLogin();
    // 422: "Your cart is empty." / not enough stock / address errors
    showFieldErrors(form, error.errors);
    showMessage(message, error.message, "error");
    setLoading(button, false);
    if (error.status === 422) loadSummary(); // cart or stock may have changed
  }
});

if (auth.isLoggedIn()) loadSummary();
