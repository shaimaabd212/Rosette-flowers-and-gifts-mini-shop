// MODULE S2 · Accounts (header login state) + S3 · Cart (header cart count)  ·  Owner: Shaima
// Runs on EVERY shop page: shows "Log in" or "Hi, name · Log out" in the header.
// Load it after ui.js and before the page's own script.

/** Fill <span id="auth-area"> depending on whether someone is logged in. */
function renderAuthArea() {
  const area = $("#auth-area");
  if (!area) return; // this page has no header → nothing to do

  area.replaceChildren(); // empty it first (we may draw it more than once)

  // Not logged in → a "Log in" link
  if (!auth.isLoggedIn() || !auth.user()) {
    const link = document.createElement("a");
    link.href = "login.html";
    link.textContent = "Log in";
    if (location.pathname.endsWith("/login.html")) link.setAttribute("aria-current", "page"); // underline it on its own page
    area.append(link);
    return;
  }

  // Logged in → "Hi, name · Log out"
  const user = auth.user(); // { id, name, email, role } saved at login/register

  const hello = document.createElement("span");
  hello.className = "auth-area__name";
  hello.textContent = "Hi, " + user.name; // textContent: the name comes from the API

  const button = document.createElement("button");
  button.type = "button";
  button.className = "link-button";
  button.textContent = "Log out";
  button.addEventListener("click", () => {
    setLoading(button, true, "Logging out…");
    logout("index.html"); // api.js: POST /auth/logout → forget the token → go to products
  });

  area.append(hello, " · ", button);
}

/** Ask the server if the saved login still works, and refresh the name: GET /auth/me */
async function checkLogin() {
  if (!auth.isLoggedIn()) return; // no token → nothing to check

  try {
    const user = await api("/auth/me"); // → { id, name, email, role, ... }
    auth.save({ user, token: auth.token() }); // keep the same token, update the user
  } catch (error) {
    // 401 → token expired: api() has already cleared the login.
    // Other errors (e.g. no internet) → keep showing what we have.
  }
  renderAuthArea(); // draw again with the fresh information
}

/** Write the number in the header: "Cart (3)". Cart pages call this after every change. */
function setCartCount(count) {
  const el = $("#cart-count");
  if (el) el.textContent = Number(count) || 0;
}

/** Ask the API how many items are in the cart: GET /cart */
async function loadCartCount() {
  if (!auth.isLoggedIn() || !$("#cart-count")) return; // logged out → stays 0
  try {
    const cart = await api("/cart");
    setCartCount(cart.count);
  } catch (error) {
    // The count is only extra information → no error message in the header
  }
}

renderAuthArea(); // 1. draw right away from localStorage (fast, no waiting)
checkLogin();     // 2. then confirm with the server in the background
loadCartCount();  // 3. and show how many items are in the cart
