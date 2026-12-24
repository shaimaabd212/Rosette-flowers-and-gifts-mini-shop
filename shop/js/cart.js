// MODULE S3 · Cart  ·  Owner: Shaima
// Your cart

requireLogin(); // not logged in → login.html?next=cart.html, then back here

const message = $("#message");
const emptyCart = $("#empty-cart");
const cartBox = $("#cart");
const itemList = $("#cart-items");
const clearButton = $("#clear-cart");

/** <tag class="…">text</tag>. textContent keeps API text safe. */
function element(tag, className, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** A small button. label = the full text for screen readers, e.g. "Remove Rose bouquet". */
function rowButton(className, text, label, onClick) {
  const button = element("button", className, text);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

/** The "− 2 +" box. Each click sends the new quantity to the API. */
function quantityBox(item, name) {
  const stock = item.product?.stock ?? 0;
  const change = (quantity) => changeCart("/cart/" + item.product_id, { method: "PATCH", body: { quantity } });

  const minus = rowButton("quantity__button", "−", "One less " + name, () => change(item.quantity - 1));
  const plus = rowButton("quantity__button", "+", "One more " + name, () => change(item.quantity + 1));
  minus.disabled = item.quantity <= 1;    // to go to 0, use "Remove"
  plus.disabled = item.quantity >= stock; // no more in stock

  const box = element("div", "quantity");
  box.append(minus, element("span", "quantity__value", item.quantity), plus);
  return box;
}

/** One row: photo, name, price, quantity, subtotal, Remove. item = { product_id, quantity, subtotal, product } */
function cartRow(item) {
  const product = item.product ?? {}; // the admin may have deleted the product
  const name = product.name ?? "Product #" + item.product_id;

  const image = element("img", "cart-item__image");
  image.alt = name;
  const showLogo = () => { image.src = "../assets/images/logo.svg"; image.classList.add("cart-item__image--logo"); };
  image.addEventListener("error", showLogo, { once: true }); // the photo link is broken
  if (product.image_url) image.src = product.image_url;
  else showLogo();

  const link = element("a", "cart-item__name", name);
  link.href = "product.html?id=" + item.product_id;

  const info = element("div", "cart-item__info");
  info.append(link);
  if (product.price != null) info.append(element("span", "cart-item__price", "Price: " + formatPrice(product.price)));

  const row = element("li", "cart-item");
  row.append(
    image,
    info,
    quantityBox(item, name),
    element("strong", "cart-item__subtotal", formatPrice(item.subtotal)),
    rowButton("link-button cart-item__remove", "Remove", "Remove " + name,
      () => changeCart("/cart/" + item.product_id, { method: "DELETE" })),
  );
  return row;
}

/** Draw the whole cart. cart = { items: [...], count, total } */
function renderCart(cart) {
  setCartCount(cart.count); // header.js

  const hasItems = cart.items.length > 0;
  emptyCart.hidden = hasItems; // no items → show the "empty" message
  cartBox.hidden = !hasItems;  // items → show the list and the total
  clearButton.hidden = !hasItems;

  itemList.replaceChildren(...cart.items.map(cartRow)); // one row per item
  $("#cart-total").textContent = formatPrice(cart.total);
}

/** Send one change to the API. The answer is the full cart → draw it again. */
async function changeCart(path, options) {
  const clicked = document.activeElement?.getAttribute("aria-label"); // to put the keyboard focus back
  showMessage(message, "");
  cartBox.inert = true; // no more clicks until the API answers (shop.css fades it)
  clearButton.disabled = true;

  try {
    renderCart(await api(path, options));
  } catch (error) {
    if (error.status === 401) requireLogin(); // the login expired
    showMessage(message, error.message, "error"); // e.g. not enough stock
    message.scrollIntoView({ block: "center" });
  } finally {
    cartBox.inert = false;
    clearButton.disabled = false;
    // The rows are new elements: focus the same button again, or the title if it is gone or disabled
    const again = $$("button", cartBox).find((b) => b.getAttribute("aria-label") === clicked && !b.disabled);
    (again ?? $(".page-title")).focus({ preventScroll: true });
  }
}

/** GET /cart */
async function loadCart() {
  showMessage(message, "Loading your cart…", "info");
  try {
    const cart = await api("/cart");
    showMessage(message, "");
    renderCart(cart);
  } catch (error) {
    if (error.status === 401) requireLogin(); // the login expired
    showMessage(message, "Your cart did not load. " + error.message, "error");
  }
}

// "Empty cart": ask first, because it can't be undone. DELETE /cart → the full (empty) cart
clearButton.addEventListener("click", () => {
  if (confirm("Remove all items from your cart?")) changeCart("/cart", { method: "DELETE" });
});

if (auth.isLoggedIn()) loadCart();
