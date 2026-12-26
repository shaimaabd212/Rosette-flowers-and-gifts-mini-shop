// MODULE A2 · Products  ·  Owner: Shora
requireAdmin();
const table = $("#products-table");
const pages = $("#pagination");
const message = $("#message");
let page = 1;

// Make an element with text
function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

// Get the products and show them
async function loadProducts() {
  message.hidden = false;
  message.textContent = t("Loading…");
  try {
    const search = encodeURIComponent($("#search").value);
    const url = `/products?search=${search}&page=${page}&per_page=20`;
    const result = await api(url);
    table.textContent = ""; // empty the old table
    const head = table.insertRow();
    ["Image", "Name", "Category", "Price", "Stock", "Actions"]
      .forEach((title) => head.append(make("th", t(title))));
    result.data.forEach(addRow);
    showPages(result.last_page);
    message.textContent = result.data.length ? "" : t("No products found.");
  } catch (error) {
    message.textContent = error.message;
  }
}

// Make one product row
function addRow(product) {
  const row = table.insertRow();
  if (product.stock < 5) row.className = "low-stock";
  const image = make("img", "");
  image.src = product.image_url;
  image.alt = t(product.name);
  image.width = 60;
  row.insertCell().append(image);
  row.insertCell().textContent = t(product.name);
  row.insertCell().textContent = t(product.category?.name || "None");
  row.insertCell().textContent = product.price;
  row.insertCell().textContent = product.stock;
  const edit = make("a", t("Edit"));
  edit.href = `product-form.html?id=${product.id}`;
  edit.className = "btn";
  const remove = make("button", t("Delete"));
  remove.className = "btn";
  remove.addEventListener("click", () => deleteProduct(product));
  row.insertCell().append(edit, " ", remove);
}

// Delete one product
async function deleteProduct(product) {
  if (!confirm(t("Delete {name}?", { name: t(product.name) }))) return;
  try {
    await api(`/products/${product.id}`, { method: "DELETE" });
    loadProducts();
  } catch (error) {
    message.hidden = false;
    message.textContent = error.message;
  }
}

// Previous and Next buttons
function showPages(lastPage) {
  const previous = make("button", t("Previous"));
  const next = make("button", t("Next"));
  previous.className = next.className = "btn";
  previous.disabled = page <= 1;
  next.disabled = page >= lastPage;
  previous.onclick = () => { page--; loadProducts(); };
  next.onclick = () => { page++; loadProducts(); };
  pages.textContent = "";
  pages.append(previous, ` ${t("Page {page} of {last}", { page, last: lastPage })} `, next);
}

// Search: type a word, then press Enter
$("#search").addEventListener("change", () => {
  page = 1;
  loadProducts();
});

loadProducts();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));