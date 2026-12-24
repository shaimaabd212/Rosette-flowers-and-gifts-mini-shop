// MODULE S3 · Cart  ·  Owner: Shaima
// Your cart

requireLogin(); // not logged in → login.html?next=cart.html, then back here

const message = $("#message");
const emptyCart = $("#empty-cart");

/** Draw the whole cart. cart = { items: [...], count, total } */
function renderCart(cart) {
  setCartCount(cart.count); // header.js
  emptyCart.hidden = cart.items.length > 0; // no items → show the "empty" message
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
