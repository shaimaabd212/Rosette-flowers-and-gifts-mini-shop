// MODULE A3 · Categories & customers  ·  Owner: Shora
requireAdmin();
const table = $("#customers-table");
const message = table.createCaption();

// Get the customers and show them
async function loadCustomers() {
  message.textContent = "Loading...";
  try {
    const result = await api("/admin/customers");
    const customers = result.data || result;
    addTitles();
    customers.forEach(addRow);
    message.textContent = customers.length ? "" : "No customers yet.";
  } catch (error) {
    message.textContent = error.message;
  }
}

// Make the titles
function addTitles() {
  const row = table.insertRow();
  ["Name", "Email", "Orders", "Joined"].forEach((title) => {
    const th = document.createElement("th");
    th.textContent = title;
    row.append(th);
  });
}

// Make one row
function addRow(customer) {
  const row = table.insertRow();
  const joined = new Date(customer.created_at);
  row.insertCell().textContent = customer.name;
  row.insertCell().textContent = customer.email;
  row.insertCell().textContent = customer.orders_count;
  row.insertCell().textContent = joined.toLocaleDateString("en-GB");
}

loadCustomers();
$("#logout-button")?.addEventListener("click", () => logout("login.html"));


// Search by name
$("#customer-search").addEventListener("input", (event) => {
  const word = event.target.value.trim().toLowerCase();
  document.querySelectorAll("main table tr").forEach((row) => {
    if (row.querySelector("th")) return; // keep the titles
    row.hidden = !row.cells[0].textContent.toLowerCase().includes(word);
  });
});