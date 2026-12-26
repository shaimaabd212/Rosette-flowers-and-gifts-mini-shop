// MODULE A3 · Categories & customers  ·  Owner: Shora
requireAdmin();

const table = $("#categories-table");
const message = $("#message");
const deleteBox = $("#delete-box");

function showMessage(text) {
  message.textContent = text;
  message.hidden = !text;
}

// Make an element and put it inside another
function make(tag, parent, text = "", style = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = style;
  parent.append(element);
  return element;
}

function makeButton(parent, text, style, action) {
  const button = make("button", parent, t(text), "btn " + style);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

// Show the list
async function loadCategories() {
  showMessage(t("Loading…"));
  try {
    const categories = await api("/categories");
    table.textContent = "";
    deleteBox.hidden = true;
    const titles = table.createTHead().insertRow();
    ["Name", "Products", "Actions"].forEach((title) => make("th", titles, t(title)));
    const body = table.createTBody();
    categories.forEach((category) => showRow(body.insertRow(), category));
    showMessage(categories.length ? "" : t("No categories yet."));
  } catch (error) {
    showMessage(error.message);
  }
}

// Normal row
function showRow(row, category) {
  row.textContent = "";
  make("strong", row.insertCell(), t(category.name));
  row.insertCell().textContent = category.products_count;
  const actions = row.insertCell();
  makeButton(actions, "Rename", "rename", () => editRow(row, category));
  makeButton(actions, "Delete", "delete", () => askDelete(category));
}

// Row while renaming
function editRow(row, category) {
  row.textContent = "";
  const input = make("input", row.insertCell());
  input.value = category.name;
  input.setAttribute("aria-label", t("Category name"));
  row.insertCell().textContent = category.products_count;
  const actions = row.insertCell();
  const save = () => {
    const name = input.value.trim();
    if (name) send(`/categories/${category.id}`, "PUT", { name });
  };
  makeButton(actions, "Save", "save", save);
  makeButton(actions, "Cancel", "rename", () => showRow(row, category));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") save();
    if (event.key === "Escape") showRow(row, category);
  });
  input.focus();
}

// Delete box under the table
function askDelete(category) {
  deleteBox.textContent = "";
  make("h3", deleteBox, t("Delete {name}?", { name: t(category.name) }));
  make("p", deleteBox, t("Its {count} products will stay, without a category.",
    { count: category.products_count }));
  makeButton(deleteBox, "Delete category", "confirm-delete",
    () => send(`/categories/${category.id}`, "DELETE"));
  const keep = makeButton(deleteBox, "Keep it", "keep",
    () => { deleteBox.hidden = true; });
  deleteBox.hidden = false;
  keep.focus();
}

// Send a change to the server
async function send(path, method, body) {
  showMessage(t("Saving…"));
  try {
    await api(path, { method, body });
    await loadCategories();
    showMessage(t("Done!"));
  } catch (error) {
    showMessage(error.message);
  }
}

$("#category-form").addEventListener("submit", (event) => {
  event.preventDefault();
  send("/categories", "POST", { name: $("#category-name").value.trim() });
  event.target.reset();
});

loadCategories();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));