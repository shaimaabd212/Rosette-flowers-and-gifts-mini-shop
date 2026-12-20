// MODULE S2 · Accounts  ·  Owner: Shaima
// Log in: POST /auth/login → save the login → go back to the page the user came from

const form = $("#login-form");
const message = $("#message");
const next = safeNext(); // from layout.js: e.g. "cart.html" or "index.html"

// Keep ?next= when the user switches to "Create one"
$("#register-link").href = "register.html?next=" + encodeURIComponent(next);

// Came here from a protected page (cart, checkout, orders)?
if (getParam("next")) showMessage(message, "Please log in to continue.", "info");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("button[type=submit]", form);
  showFieldErrors(form);
  showMessage(message, "");
  setLoading(button, true, "Logging in…");

  try {
    const { user, token } = await api("/auth/login", {
      method: "POST",
      body: { email: $("#email").value.trim(), password: $("#password").value },
    });
    auth.save({ user, token });
    location.href = next;
  } catch (error) {
    showFieldErrors(form, error.errors); // 422 → messages under the fields
    showMessage(message, error.message, "error");
    setLoading(button, false);
  }
});
