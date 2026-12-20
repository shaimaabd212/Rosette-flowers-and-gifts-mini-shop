// MODULE S2 · Accounts  ·  Owner: Shaima
// Create account

// Pattern copied from login.js:
// preventDefault → setLoading(true) → await api(…) → success: save + redirect → error: show errors → setLoading(false)

// Step 2: the elements we need
const form = $("#register-form");
const message = $("#message");

// Step 3: run this when the form is submitted (button click OR Enter key)
form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the browser from reloading the page

  const button = $("button[type=submit]", form);
  showFieldErrors(form);           // clear old errors under the fields
  showMessage(message, "");        // clear (and hide) the old message
  setLoading(button, true, "Creating account…"); // disable the button while we wait

  try {
    // Step 4: POST /auth/register → the API answers 201 { user, token }
    const { user, token } = await api("/auth/register", {
      method: "POST",
      body: {
        name: $("#name").value.trim(),
        email: $("#email").value.trim(),
        password: $("#password").value,
        password_confirmation: $("#password_confirmation").value,
      },
    });

    // Step 5: success → the API gave us a token, so the user is logged in now
    auth.save({ user, token }); // keep the login in localStorage
    location.href = "index.html"; // go to the products page
  } catch (error) {
    // Step 6: error
    // 422 → error.errors = { email: ["The email has already been taken."], ... }
    showFieldErrors(form, error.errors); // each message goes under its own field
    showMessage(message, error.message, "error"); // one sentence at the top
    setLoading(button, false); // enable the button again so the user can retry
  }
});
