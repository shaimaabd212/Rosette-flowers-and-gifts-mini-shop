// MODULE A1 · Dashboard  ·  Owner: Yasmina
// Admin · Log in

// ✅ WORKED EXAMPLE: same pattern as shop/login.js + an admin check.
const form = $("#login-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("button[type=submit]", form);
  showFieldErrors(form);
  setLoading(button, true, t("Please wait…"));

  try {
    const { user, token } = await api("/auth/login", {
      method: "POST",
      body: { email: $("#email").value, password: $("#password").value },
    });
    if (user.role !== "admin") {
      showMessage($("#message"), t("This account is not an admin."), "error");
      return;
    }
    auth.save({ user, token });
    location.href = "index.html";
  } catch (error) {
    showFieldErrors(form, error.errors);
    showMessage($("#message"), error.message, "error");
  } finally {
    setLoading(button, false);
  }
});

// Quick testing: write the course's demo account in the form
$("#fill-demo").addEventListener("click", () => {
  $("#email").value = "admin@shop.test";
  $("#password").value = "password";
  $("button[type=submit]", form).focus(); // press Enter to log in
});
