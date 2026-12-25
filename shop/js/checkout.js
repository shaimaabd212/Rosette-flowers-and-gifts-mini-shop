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

// ---- Place order ----
const form = $("#checkout-form");
const orderError = $("#order-error");

/** Show the error under the address and put the cursor there. */
function showAddressError(text) {
  showFieldErrors(form, { shipping_address: [text] });
  $("#address").focus();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("button[type=submit]", form);
  const address = $("#address").value.trim();
  showFieldErrors(form); // clear old errors
  showMessage(orderError, "");

  if (!address) {
    showAddressError("Please enter your shipping address.");
    return;
  }

  setLoading(button, true, "Placing order…"); // disabled, so nobody orders twice

  try {
    // POST /orders → the new order. The API lowers the stock and empties the cart.
    const order = await api("/orders", { method: "POST", body: { shipping_address: address } });
    // replace(): the Back button skips this finished checkout
    location.replace("orders.html?placed=" + order.id);
  } catch (error) {
    setLoading(button, false);
    if (error.status === 401) requireLogin(); // the login expired

    const addressError = error.errors?.shipping_address?.[0];
    if (addressError) showAddressError(addressError);
    else showMessage(orderError, error.message, "error"); // empty cart, not enough stock, API is off
  }
});

if (auth.isLoggedIn()) loadSummary();
