// MODULE S2 · Accounts (header login state) + S3 · Cart (header cart count)  ·  Owner: Shaima
// =====================================================================
//  Runs on EVERY shop page, after ui.js and before the page's own script.
//  - Header: "Log in"  or  "Hi, name · Log out"
//  - Header: cart count (GET /cart), updated by cart pages via setCartCount()
//  - Show / hide password buttons: <button data-toggle-password="inputId">
//  - safeNext(): where to go after login / register (only our own pages)
// =====================================================================

/** Only allow "page.html" or "page.html?query" so ?next= can't send users to another site. */
function safeNext(fallback = "index.html") {
  const next = getParam("next");
  return next && /^[a-z0-9-]+\.html(\?[^#]*)?$/i.test(next) ? next : fallback;
}

/** "cart.html?x=1": the current page, used as ?next= when sending the user to log in. */
function currentPage() {
  return (location.pathname.split("/").pop() || "index.html") + location.search;
}

/** Link to the login page that brings the user back here afterwards. */
function loginUrl() {
  return "login.html?next=" + encodeURIComponent(currentPage());
}

/** Write the number in the header: "Cart (3)". */
function setCartCount(count) {
  const el = $("#cart-count");
  if (el) el.textContent = String(Number(count) || 0);
}

/** Ask the API for the cart and update the header count. */
async function refreshCartCount() {
  if (!auth.isLoggedIn()) return setCartCount(0);
  try {
    const cart = await api("/cart");
    setCartCount(cart.count);
  } catch (error) {
    if (error.status === 401) renderAuthArea(); // token expired: api() already cleared it
  }
}

/** Fill <span id="auth-area"> with "Log in" or "Hi, name · Log out". */
function renderAuthArea() {
  const area = $("#auth-area");
  if (!area) return;
  area.replaceChildren();

  const user = auth.user();
  if (!auth.isLoggedIn() || !user) {
    setCartCount(0);
    const onAuthPage = /(login|register)\.html$/.test(location.pathname);
    const link = document.createElement("a");
    link.href = onAuthPage ? "login.html" : loginUrl();
    link.textContent = "Log in";
    area.append(link);
    return;
  }

  const hello = document.createElement("span");
  hello.className = "auth-area__name";
  hello.textContent = "Hi, " + user.name;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "link-button";
  button.textContent = "Log out";
  button.addEventListener("click", () => {
    setLoading(button, true, "Logging out…");
    logout("index.html"); // api.js: POST /auth/logout, clear, redirect
  });

  area.append(hello, " · ", button);
}

/** Check the saved login is still valid and refresh the name: GET /auth/me */
async function refreshUser() {
  if (!auth.isLoggedIn()) return;
  try {
    const user = await api("/auth/me");
    auth.save({ user, token: auth.token() });
  } catch {
    // 401 → api() cleared the login. Network errors → keep what we have.
  }
  renderAuthArea();
}

/** <button type="button" data-toggle-password="password">Show</button> */
function setupPasswordToggles() {
  $$("[data-toggle-password]").forEach((button) => {
    const input = document.getElementById(button.dataset.togglePassword);
    if (!input) return;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.textContent = show ? "Hide" : "Show";
      button.setAttribute("aria-pressed", String(show));
      button.setAttribute("aria-label", (show ? "Hide" : "Show") + " password");
    });
  });
}

renderAuthArea();
refreshUser();
refreshCartCount();
setupPasswordToggles();
