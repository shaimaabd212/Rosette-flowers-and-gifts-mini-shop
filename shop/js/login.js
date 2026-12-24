// MODULE S2 · Accounts  ·  Owner: Shaima
// Log in

const form = $("#login-form");
const message = $("#message");

/** The page to open after login: ?next=cart.html → cart.html, otherwise the products page. */
function nextPage() {
  const next = getParam("next") || "";
  // Only our own pages ("cart.html", "product.html?id=5"), never a link to another site
  return /^[a-z-]+\.html(\?.*)?$/.test(next) ? next : "index.html";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the browser from reloading the page

  const button = $("button[type=submit]", form);
  showFieldErrors(form);    // clear old errors
  showMessage(message, "");
  setLoading(button, true, "Logging in…");

  try {
    // POST /auth/login → { user, token }
    const { user, token } = await api("/auth/login", {
      method: "POST",
      body: { email: $("#email").value.trim(), password: $("#password").value },
    });
    auth.save({ user, token }); // keep the login in localStorage
    location.href = nextPage();
  } catch (error) {
    showFieldErrors(form, error.errors); // 422 → messages under the fields
    setLoading(button, false);

    const firstField = Object.keys(error.errors || {})[0];
    if (firstField) document.getElementById(firstField)?.focus(); // jump to the first wrong field
    else showMessage(message, error.message, "error"); // no field to blame, e.g. the API is off
  }
});

// "Show password" / "Hide password"
const showButton = $("#show-password");

showButton.addEventListener("click", () => {
  const show = $("#password").type === "password"; // hidden now → show it
  $("#password").type = show ? "text" : "password";
  showButton.textContent = show ? "Hide password" : "Show password";
});
