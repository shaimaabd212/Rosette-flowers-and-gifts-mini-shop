// MODULE A3 · Categories & customers  ·  Owner: Shora
requireAdmin();

const table = $("#categories-table");
const message = $("#message");
message.hidden = false;

// Show the list
async function loadCategories() {
  message.textContent = t("Loading…");
  try {
    const categories = await api("/categories");
    table.textContent = ""; // empty the old table
    addTitles();
    const body = table.createTBody();
    categories.forEach((category) => addRow(body, category));
    message.textContent = categories.length ? "" : t("No categories yet.");
  } catch (error) {
    message.textContent = error.message;
  }
}

// Make the titles
function addTitles() {
  const row = table.createTHead().insertRow();
  ["Name", "Slug", "Products", "Actions"].forEach((title) => {
    const th = document.createElement("th");
    th.textContent = t(title);
    row.append(th);
  });
}

// Make one row
function addRow(body, category) {
  const row = body.insertRow();
  row.insertCell().textContent = t(category.name);
  row.insertCell().textContent = category.slug;
  row.insertCell().textContent = category.products_count;
  const cell = row.insertCell();
  addButton(cell, "Rename", () => {
    const name = prompt(t("New name:"), category.name);
    if (name) send(`/categories/${category.id}`, "PUT", { name });
  });
  addButton(cell, "Delete", () => {
    const yes = confirm(t("Delete {name}?", { name: t(category.name) }));
    if (yes) send(`/categories/${category.id}`, "DELETE");
  });
}

// Make one button
function addButton(cell, text, action) {
  const button = document.createElement("button");
  button.textContent = t(text);
  button.className = "btn " + text.toLowerCase(); // stays English for the CSS
  button.addEventListener("click", action);
  cell.append(button);
}

// Send a change to the server
async function send(path, method, body) {
  message.textContent = t("Saving…");
  try {
    await api(path, { method, body });
    await loadCategories();
    message.textContent = t("Done!");
  } catch (error) {
    message.textContent = error.message;
  }
}

// Add button
$("#category-form").addEventListener("submit", (event) => {
  event.preventDefault();
  send("/categories", "POST", { name: $("#category-name").value });
});

loadCategories();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));