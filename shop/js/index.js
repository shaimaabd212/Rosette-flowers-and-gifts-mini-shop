// MODULE S1 · Catalogue  ·  Owner: Yasmina
// Products: GET /products and GET /categories

const grid = $("#products");
const statusBox = $("#status");

// What the customer is looking for right now. Every change here → loadProducts().
const filters = { page: 1, per_page: 12 };

/** One product card. textContent (never innerHTML) because the text comes from the API. */
function productCard(product) {
  const card = document.createElement("a");
  card.className = "product-card";
  card.href = "product.html?id=" + encodeURIComponent(product.id);

  const image = document.createElement("img");
  image.className = "product-card__image";
  image.alt = "";
  image.loading = "lazy";
  const showLogo = () => { image.src = "../assets/images/logo.svg"; image.classList.add("no-photo"); };
  image.addEventListener("error", showLogo, { once: true }); // the photo link is broken
  if (product.image_url) image.src = product.image_url;
  else showLogo();

  const name = document.createElement("h2");
  name.className = "product-card__name";
  name.textContent = t(product.name);

  const category = document.createElement("span");
  category.className = "product-card__category";
 category.textContent = t(product.category?.name ?? "");

  const price = document.createElement("strong");
  price.className = "product-card__price";
  price.textContent = priceText(product.price);

  card.append(image, name, category, price);

  if (Number(product.stock) < 1) {
    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = t("Out of stock");
    card.append(badge);
  }
  return card;
}

/** Previous · Page X of Y · Next */
function renderPagination({ current_page, last_page }) {
  const nav = $("#pagination");
  nav.replaceChildren();
  if (last_page <= 1) return;

  const pageButton = (text, page) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--secondary";
    button.textContent = t(text);
    button.disabled = page < 1 || page > last_page;
    button.addEventListener("click", () => {
      filters.page = page;
      loadProducts();
      $("h1").scrollIntoView();
    });
    return button;
  };

  const label = document.createElement("span");
  label.textContent = t("Page {page} of {last}", { page: current_page, last: last_page });
  nav.append(pageButton("Previous", current_page - 1), label, pageButton("Next", current_page + 1));
}

let lastRequest = 0;

/** Ask the API for products and draw them. States: loading → cards, "nothing found" or an error. */
async function loadProducts() {
  const request = ++lastRequest; // a slow old answer must not replace a newer one
  showMessage(statusBox, t("Loading…"), "info");
  grid.replaceChildren();
  $("#pagination").replaceChildren();

  // Keep only the filters that have a value: ?search=rose&page=1&per_page=12
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value !== "" && value != null));

  try {
    const result = await api("/products?" + query); // { data, current_page, last_page, total }
    if (request !== lastRequest) return;
    grid.replaceChildren(...result.data.map(productCard));
    renderPagination(result);
    showMessage(statusBox, result.data.length ? "" : t("No products found. Try another word or category."), "info");
  } catch (error) {
    if (request !== lastRequest) return;
    showMessage(statusBox, t("The products did not load.") + " " + error.message, "error");
  }
}

// ---- Category filter ----

/** GET /categories → one <option> for each category. */
async function loadCategories() {
  try {
    const categories = await api("/categories");
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.slug;
      option.textContent = t(category.name);
      $("#category").append(option);
    });
  } catch {
    // The list stays on "All categories". loadProducts() shows the error message.
  }
}

/** Change one filter, go back to page 1 and load again. */
function setFilter(name, value) {
  filters[name] = value;
  filters.page = 1;
  loadProducts();
}

$("#category").addEventListener("change", (event) => setFilter("category", event.target.value));

// ---- Price range ----
$("#min-price").addEventListener("change", (event) => setFilter("min_price", event.target.value));
$("#max-price").addEventListener("change", (event) => setFilter("max_price", event.target.value));

// ---- Sort ----
$("#sort").addEventListener("change", (event) => setFilter("sort", event.target.value));

// ---- Search: wait until typing stops for 300 ms, so we don't ask the API on every letter ----
let searchTimer;
$("#search").addEventListener("input", (event) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => setFilter("search", event.target.value.trim()), 300);
});

// Enter must not reload the page
$("#filters").addEventListener("submit", (event) => event.preventDefault());

loadCategories();
loadProducts();
