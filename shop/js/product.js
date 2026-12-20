// MODULE S1 · Catalogue (display) + S3 · Cart (Add to cart)  ·  Owner: [S1 name] + Shaima (S3)
// Product

// ===================== S1 · Catalogue (display) =====================
// TODO 1  const id = getParam("id")
// TODO 2  GET /products/{id}         → show image, name, category, description, price, stock
// TODO 5  404 → show "Product not found".
// ➜ After the product is shown, call:  setupAddToCart(product);   (S3, below)


// ===================== S3 · Cart (Add to cart) =====================
// Owner: Shaima. Please don't edit below this line without telling me 🙂
//   POST /cart { product_id, quantity }  → full cart (adds to the quantity if already there)
//   Not logged in → login.html?next=product.html?id=ID, then back here.

/** Add the "quantity + Add to cart" form under the product. Call it once with the loaded product. */
function setupAddToCart(product) {
  $("#add-to-cart")?.remove();

  const stock = Number(product.stock) || 0;
  const section = document.createElement("section");
  section.id = "add-to-cart";
  section.className = "add-to-cart";
  section.setAttribute("aria-label", "Add to cart");

  const message = document.createElement("p");
  message.hidden = true;
  message.setAttribute("role", "status");

  if (stock < 1) {
    showMessage(message, "Out of stock. This product can't be added to the cart right now.", "info");
    section.append(message);
    $("#product").after(section);
    return;
  }

  const form = document.createElement("form");
  form.className = "add-to-cart__form";
  form.noValidate = true;

  const field = document.createElement("div");
  field.className = "field";
  const label = document.createElement("label");
  label.htmlFor = "quantity";
  label.textContent = "Quantity (max " + stock + ")";
  const input = document.createElement("input");
  input.id = "quantity";
  input.type = "number";
  input.min = "1";
  input.max = String(stock);
  input.step = "1";
  input.value = "1";
  input.inputMode = "numeric";
  const error = document.createElement("small");
  error.dataset.errorFor = "quantity";
  field.append(label, input, error);

  const button = document.createElement("button");
  button.type = "submit";
  button.className = "btn";
  button.textContent = "Add to cart";

  form.append(field, button);
  section.append(form, message);
  $("#product").after(section);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showFieldErrors(form);
    showMessage(message, "");

    if (!auth.isLoggedIn()) {
      location.href = loginUrl(); // layout.js → comes back to this product after login
      return;
    }

    const quantity = Number(input.value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > stock) {
      showFieldErrors(form, { quantity: ["Choose a quantity between 1 and " + stock + "."] });
      input.focus();
      return;
    }

    setLoading(button, true, "Adding…");
    try {
      const cart = await api("/cart", {
        method: "POST",
        body: { product_id: product.id, quantity },
      });
      setCartCount(cart.count); // layout.js: header count
      showMessage(message, "Added " + quantity + " × " + product.name + " to your cart.", "success");
      const link = document.createElement("a");
      link.href = "cart.html";
      link.textContent = "View cart";
      message.append(" ", link);
    } catch (error) {
      if (error.status === 401) {
        location.href = loginUrl();
        return;
      }
      // 422 → e.g. not enough stock (also counts what's already in the cart)
      showFieldErrors(form, error.errors);
      showMessage(message, error.message, "error");
    } finally {
      setLoading(button, false);
    }
  });
}
