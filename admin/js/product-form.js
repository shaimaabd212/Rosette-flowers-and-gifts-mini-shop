// MODULE A2 · Products  ·  Owner: Shora
requireAdmin();
const form = $("#product-form");
const message = $("#message");
const saveButton = form.querySelector("button");
const id = new URLSearchParams(location.search).get("id");
const fields = ["name", "category_id", "price",
  "stock", "image_url", "description"];

function showMessage(text) {
  message.textContent = text;
  message.hidden = !text;
}

// Fill the category list, then the form (when editing)
async function loadForm() {
  saveButton.disabled = true;
  showMessage("Loading...");
  try {
    const categories = await api("/categories");
    categories.forEach((category) => {
      $("#category_id").add(new Option(category.name, category.id));
    });
    if (id) await fillForm();
    saveButton.disabled = false;
    showMessage("");
  } catch (error) {
    showMessage(error.message);
  }
}

// Put the old product inside the boxes
async function fillForm() {
  $("#form-title").textContent = "Edit product";
  const product = await api(`/products/${id}`);
  fields.forEach((field) => {
    $(`#${field}`).value = product[field] ?? "";
  });
}

// Save button
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const body = {};
  fields.forEach((field) => body[field] = $(`#${field}`).value);
  const path = id ? `/products/${id}` : "/products";
  const method = id ? "PUT" : "POST";
  saveButton.disabled = true;
  showMessage("Saving...");
  try {
    await api(path, { method, body });
    showMessage("Saved!");
    location.href = "products.html";
  } catch (error) {
    showFieldErrors(form, error.errors || {});
    showMessage(error.message);
    saveButton.disabled = false;
  }
});

loadForm();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));