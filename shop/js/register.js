// MODULE S2 · Accounts  ·  Owner: Shaima
// Create account: POST /auth/register → logged in right away → back to where the user came from

const form = $("#register-form");
const message = $("#message");
const next = safeNext(); // from layout.js

$("#login-link").href = "login.html?next=" + encodeURIComponent(next);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("button[type=submit]", form);
  showFieldErrors(form);
  showMessage(message, "");
  setLoading(button, true, "Creating account…");

  try {
    const { user, token } = await api("/auth/register", {
      method: "POST",
      body: {
        name: $("#name").value.trim(),
        email: $("#email").value.trim(),
        password: $("#password").value,
        password_confirmation: $("#password_confirmation").value,
      },
    });
    auth.save({ user, token }); // the API returns a token: the user is logged in now
    location.href = next;
  } catch (error) {
    // 422 → e.g. "The email has already been taken." under the email field
    showFieldErrors(form, error.errors);
    showMessage(message, error.status === 422 ? "Please fix the errors below." : error.message, "error");
    setLoading(button, false);
  }
});
