// MODULE S3 · Cart  ·  Owner: Shaima
// Your cart
//   GET /cart                      → { items: [{ product_id, quantity, subtotal, product }], count, total }
//   PATCH /cart/{productId}        { quantity }  → full cart
//   DELETE /cart/{productId}       remove one    → full cart
//   DELETE /cart                   empty all     → full cart
// Every call returns the full cart, so we simply render it again.
requireLogin();

const list = $("#cart-items");
const footer = $("#cart-footer");
const message = $("#message");
const emptyButton = $("#empty-cart");

/** Draw the whole cart, and update the header count. */
function renderCart(cart) {
  setCartCount(cart.count); // layout.js
  list.replaceChildren();

  if (!cart.items || cart.items.length === 0) {
    footer.hidden = true;
    const empty = document.createElement("li");
    empty.className = "empty-state";
    const text = document.createElement("p");
    text.textContent = "Your cart is empty.";
    const link = document.createElement("a");
    link.href = "index.html";
    link.className = "btn";
    link.textContent = "Browse products";
    empty.append(text, link);
    list.append(empty);
    return;
  }

  cart.items.forEach((item) => list.append(renderItem(item)));
  $("#cart-total").textContent = formatPrice(cart.total);
  footer.hidden = false;
}

/** One cart row: image, name, unit price, − qty +, subtotal, remove. */
function renderItem(item) {
  const product = item.product || {};
  const name = product.name || "Product #" + item.product_id;
  const stock = Number(product.stock);

  const row = document.createElement("li");
  row.className = "cart-item";

  const img = document.createElement("img");
  img.className = "cart-item__image";
  img.src = product.image_url || "../assets/images/placeholder.svg";
  img.alt = name;
  img.width = 96;
  img.height = 64;

  const info = document.createElement("div");
  info.className = "cart-item__info";
  const title = document.createElement("a");
  title.className = "cart-item__name";
  title.href = "product.html?id=" + encodeURIComponent(item.product_id);
  title.textContent = name;
  const unit = document.createElement("p");
  unit.className = "muted";
  unit.textContent = formatPrice(product.price) + " each";
  info.append(title, unit);

  // − quantity +
  const qty = document.createElement("div");
  qty.className = "qty";
  qty.setAttribute("role", "group");
  qty.setAttribute("aria-label", "Quantity of " + name);

  const minus = makeButton("−", "Decrease quantity of " + name, "qty__btn");
  minus.disabled = item.quantity <= 1; // use "Remove" to go to 0
  minus.addEventListener("click", () =>
    changeCart(row, "/cart/" + item.product_id, "PATCH", { quantity: item.quantity - 1 }));

  const value = document.createElement("output");
  value.className = "qty__value";
  value.textContent = item.quantity;

  const plus = makeButton("+", "Increase quantity of " + name, "qty__btn");
  const atLimit = Number.isFinite(stock) && item.quantity >= stock;
  plus.disabled = atLimit; // SHOULD: disable "+" at the stock limit
  if (atLimit) plus.title = "Only " + stock + " in stock";
  plus.addEventListener("click", () =>
    changeCart(row, "/cart/" + item.product_id, "PATCH", { quantity: item.quantity + 1 }));

  qty.append(minus, value, plus);

  const subtotal = document.createElement("p");
  subtotal.className = "cart-item__subtotal";
  subtotal.textContent = formatPrice(item.subtotal);

  const remove = makeButton("Remove", "Remove " + name + " from cart", "btn btn--secondary btn--small");
  remove.addEventListener("click", () =>
    changeCart(row, "/cart/" + item.product_id, "DELETE"));

  row.append(img, info, qty, subtotal, remove);
  return row;
}

function makeButton(text, label, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.setAttribute("aria-label", label);
  return button;
}

/** Send one change, lock the row (or the whole cart) while waiting, then re-render. */
async function changeCart(row, path, method, body) {
  const buttons = $$("button", row || $("main"));
  buttons.forEach((b) => (b.disabled = true));
  if (row) row.classList.add("is-busy");
  showMessage(message, "");

  try {
    const cart = await api(path, { method, body });
    renderCart(cart);
  } catch (error) {
    showMessage(message, cartErrorText(error), "error");
    // Re-load so the page matches the server again (e.g. stock changed)
    await loadCart({ keepMessage: true });
  }
}

/** Turn API errors into readable sentences. */
function cartErrorText(error) {
  if (error.status === 404) return "That item is no longer in your cart.";
  if (error.status === 422) {
    // e.g. { quantity: ["Only 3 left in stock."] }
    const first = Object.values(error.errors || {})[0];
    return (first && first[0]) || error.message;
  }
  return error.message;
}

async function loadCart({ keepMessage = false } = {}) {
  if (!keepMessage) showMessage(message, "Loading your cart…", "info");
  try {
    const cart = await api("/cart");
    if (!keepMessage) showMessage(message, "");
    renderCart(cart);
  } catch (error) {
    if (error.status === 401) return requireLogin(); // token expired → login, then back
    showMessage(message, "Could not load your cart: " + error.message, "error");
  }
}

emptyButton.addEventListener("click", async () => {
  if (!confirm("Remove all items from your cart?")) return;
  setLoading(emptyButton, true, "Emptying…");
  await changeCart(null, "/cart", "DELETE");
  setLoading(emptyButton, false);
});

if (auth.isLoggedIn()) loadCart();
