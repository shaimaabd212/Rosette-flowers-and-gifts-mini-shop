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
