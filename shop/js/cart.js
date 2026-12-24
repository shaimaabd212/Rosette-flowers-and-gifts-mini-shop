// MODULE S3 · Cart  ·  Owner: Shaima
// Your cart

requireLogin(); // not logged in → login.html?next=cart.html, then back here

const message = $("#message");
const emptyCart = $("#empty-cart");
const cartBox = $("#cart");
const itemList = $("#cart-items");

/** <tag class="…">text</tag>. textContent keeps API text safe. */
function element(tag, className, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** One row: photo, name, price, quantity, subtotal. item = { product_id, quantity, subtotal, product } */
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
    element("span", "cart-item__quantity", "Quantity: " + item.quantity),
    element("strong", "cart-item__subtotal", formatPrice(item.subtotal)),
  );
  return row;
}

/** Draw the whole cart. cart = { items: [...], count, total } */
function renderCart(cart) {
  setCartCount(cart.count); // header.js

  const hasItems = cart.items.length > 0;
  emptyCart.hidden = hasItems; // no items → show the "empty" message
  cartBox.hidden = !hasItems;  // items → show the list and the total

  itemList.replaceChildren(...cart.items.map(cartRow)); // one row per item
  $("#cart-total").textContent = formatPrice(cart.total);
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

if (auth.isLoggedIn()) loadCart();
