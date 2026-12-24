// MODULE S1 · Catalogue (display)  ·  Owner: Yasmina
//      + S3 · Cart (Add to cart)    ·  Owner: Shaima
// Product: product.html?id=5

const productBox = $("#product");
const messageBox = $("#message");

/** <tag class="…">text</tag>. textContent keeps API text safe. */
function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** Image, category, name, price, description and stock. */
function renderProduct(product) {
  document.title = product.name + " · " + t("Rosette");

  const image = document.createElement("img");
  image.className = "product-detail__image";
  image.alt = product.name;
  const showLogo = () => { image.src = "../assets/images/logo.svg"; image.classList.add("no-photo"); };
  image.addEventListener("error", showLogo, { once: true }); // the photo link is broken
  if (product.image_url) image.src = product.image_url;
  else showLogo();

  const stock = Number(product.stock);
  const info = document.createElement("div");
  info.className = "product-detail__info";
  info.append(
    element("span", "product-detail__category", product.category?.name ?? ""),
    element("h1", "product-detail__name", product.name),
    element("strong", "product-detail__price", priceText(product.price)),
    element("p", "product-detail__description", product.description ?? ""),
    element("p", stock > 0 ? "product-detail__stock" : "product-detail__stock product-detail__stock--out",
      stock > 0 ? t("In stock: {stock}", { stock }) : t("Out of stock")),
  );

  productBox.replaceChildren(image, info);
}

async function loadProduct() {
  const id = getParam("id");

  // No id, or an id that is not a number → there is no such product
  if (!/^\d+$/.test(id ?? "")) {
    showMessage(messageBox, t("Product not found"), "error");
    return;
  }

  showMessage(messageBox, t("Loading…"), "info");
  try {
    const product = await api("/products/" + id);
    renderProduct(product);
    showMessage(messageBox, "");
    if (typeof setupAddToCart === "function") setupAddToCart(product); // S3 (Shaima)
  } catch (error) {
    const text = error.status === 404 ? t("Product not found") : t("The product did not load.") + " " + error.message;
    showMessage(messageBox, text, "error");
  }
}

loadProduct();


// ===================== S3 · Cart (Add to cart)  ·  Owner: Shaima =====================
// loadProduct() above calls setupAddToCart(product) after the product is shown.

/** Add "− 1 +" and the "Add to cart" button under the product details. */
function setupAddToCart(product) {
  const stock = Number(product.stock);
  if (stock < 1) return; // out of stock → no button, the page already says "Out of stock"

  // 1. Build the form
  const form = document.createElement("form");
  form.className = "add-to-cart";
  form.noValidate = true;

  const label = element("label", "visually-hidden", t("Quantity"));
  label.htmlFor = "quantity";

  const input = document.createElement("input");
  input.id = "quantity";
  input.type = "number";
  input.min = 1;
  input.max = stock;
  input.value = 1;

  const minus = quantityButton("−", t("Less"));
  const plus = quantityButton("+", t("More"));

  const quantityBox = document.createElement("div");
  quantityBox.className = "quantity";
  quantityBox.append(minus, input, plus);

  const button = element("button", "btn", t("Add to cart"));
  button.type = "submit";

  const result = document.createElement("p"); // "Added to your cart." or the error
  result.setAttribute("role", "status");
  result.hidden = true;

  form.append(label, quantityBox, button, result);
  $(".product-detail__info").append(form);

  // 2. Keep the quantity between 1 and the stock
  function setQuantity(number) {
    const quantity = Math.min(Math.max(Math.trunc(number) || 1, 1), stock);
    input.value = quantity;
    minus.disabled = quantity <= 1;
    plus.disabled = quantity >= stock;
  }
  minus.addEventListener("click", () => setQuantity(Number(input.value) - 1));
  plus.addEventListener("click", () => setQuantity(Number(input.value) + 1));
  input.addEventListener("change", () => setQuantity(Number(input.value))); // typed by hand
  setQuantity(1);

  // 3. Send it to the API
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    requireLogin(); // not logged in → login.html?next=product.html?id=5, then back here
    if (!auth.isLoggedIn()) return;

    setQuantity(Number(input.value));
    showMessage(result, "");
    setLoading(button, true, t("Adding…"));

    try {
      // POST /cart → the full cart. Already in the cart? The API adds to its quantity.
      const cart = await api("/cart", {
        method: "POST",
        body: { product_id: product.id, quantity: Number(input.value) },
      });
      setCartCount(cart.count); // header.js
      showMessage(result, t("Added to your cart."), "success");

      const link = element("a", "", t("View cart"));
      link.href = "cart.html";
      result.append(" ", link);
    } catch (error) {
      if (error.status === 401) requireLogin(); // the login expired
      showMessage(result, error.message, "error"); // e.g. not enough stock
    } finally {
      setLoading(button, false);
    }
  });
}

/** One round button of the quantity box. The label is for screen readers. */
function quantityButton(sign, label) {
  const button = element("button", "quantity__button", sign);
  button.type = "button";
  button.setAttribute("aria-label", label);
  return button;
}
