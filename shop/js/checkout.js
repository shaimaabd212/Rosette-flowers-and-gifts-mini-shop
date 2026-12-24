// MODULE S4 · Checkout & orders  ·  Owner: Shaima
// Checkout

requireLogin(); // not logged in → login.html?next=checkout.html, then back here

const message = $("#message");
const emptyCart = $("#empty-cart");
const checkoutBox = $("#checkout");

/** <tag class="…">text</tag>. textContent keeps API text safe. */
function element(tag, className, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** One line of the summary: photo, "Rose bouquet × 2", subtotal. Read-only, no buttons. */
function summaryRow(item) {
  const name = item.product?.name ?? "Product #" + item.product_id; // the admin may have deleted the product

  const image = element("img", "summary__image");
  image.alt = ""; // the name is right next to it
  const showLogo = () => { image.src = "../assets/images/logo.svg"; };
  image.addEventListener("error", showLogo, { once: true }); // the photo link is broken
  if (item.product?.image_url) image.src = item.product.image_url;
  else showLogo();

  const row = element("li", "summary__item");
  row.append(
    image,
    element("span", "summary__name", name + " ×\u00a0" + item.quantity), // \u00a0 = a space that never breaks the line
    element("span", "summary__price", formatPrice(item.subtotal)),
  );
  return row;
}

/** Draw the summary. cart = { items: [...], count, total } */
function renderSummary(cart) {
  setCartCount(cart.count); // header.js

  const hasItems = cart.items.length > 0;
  emptyCart.hidden = hasItems;
  checkoutBox.hidden = !hasItems;

  $("#summary-items").replaceChildren(...cart.items.map(summaryRow));
  $("#summary-total").textContent = formatPrice(cart.total);
}

/** GET /cart */
async function loadSummary() {
  showMessage(message, "Loading your order…", "info");
  try {
    const cart = await api("/cart");
    showMessage(message, "");
    renderSummary(cart);
  } catch (error) {
    if (error.status === 401) requireLogin(); // the login expired
    showMessage(message, "Your order did not load. " + error.message, "error");
  }
}

if (auth.isLoggedIn()) loadSummary();
