// SWAG checkout: validation and receipt

const PRICES = {
  "Classic Tee": 450,
  "Graphic Tee": 600,
  "Polo": 750,
  "Hoodie": 1200
};

const MAX_PER_ITEM = 5;
let orderCounter = 1042;

const form = document.getElementById("order-form");
const message = document.getElementById("message");
const quantityInput = document.getElementById("quantity");
const receipt = document.getElementById("confirmation");
const receiptEmpty = document.getElementById("receipt-empty");

function formatPeso(amount) {
  return "₱" + amount.toLocaleString("en-PH");
}

function showError(text) {
  message.textContent = text;
  message.hidden = false;
  quantityInput.setAttribute("aria-invalid", "true");
  quantityInput.focus();
}

function clearError() {
  message.textContent = "";
  message.hidden = true;
  quantityInput.removeAttribute("aria-invalid");
}

function addRow(list, label, value, extraClass) {
  const row = document.createElement("div");
  row.className = "row" + (extraClass ? " " + extraClass : "");
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  row.append(dt, dd);
  list.appendChild(row);
}

function showReceipt(order) {
  receipt.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = "SWAG";

  const status = document.createElement("p");
  status.className = "status";
  status.textContent = "Order confirmed";

  const thanks = document.createElement("p");
  thanks.className = "thanks";
  thanks.textContent = "Thanks, " + order.name + "! Your order is in.";

  const list = document.createElement("dl");
  addRow(list, "Order no.", order.number);
  addRow(list, "Date", order.date);
  addRow(list, "Shirt", order.shirt);
  addRow(list, "Size", order.size);
  addRow(list, "Quantity", String(order.quantity));
  addRow(list, "Price each", formatPeso(order.unitPrice));
  addRow(list, "Total", formatPeso(order.total), "total");

  const note = document.createElement("p");
  note.className = "note";
  note.textContent = "A copy of this receipt will be sent to " + order.email + ".";

  const again = document.createElement("button");
  again.type = "button";
  again.className = "btn btn-outline";
  again.textContent = "Start a new order";
  again.addEventListener("click", function () {
    form.reset();
    clearError();
    receipt.hidden = true;
    receiptEmpty.hidden = false;
    document.getElementById("fullName").focus();
  });

  receipt.append(title, status, thanks, list, note, again);
  receiptEmpty.hidden = true;
  receipt.hidden = false;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // keep the page from reloading

  const data = new FormData(form);
  const name = data.get("fullName").trim();
  const email = data.get("email").trim();
  const shirt = data.get("shirt");
  const size = data.get("size");
  const quantity = Number(data.get("quantity"));

  // Project rule: whole number from 1 to 5 per item
  if (!Number.isInteger(quantity) || quantity < 1) {
    showError("Enter a whole number of 1 or more for quantity.");
    return;
  }
  if (quantity > MAX_PER_ITEM) {
    showError("You can order up to " + MAX_PER_ITEM + " of each item. Lower the quantity to " + MAX_PER_ITEM + " or less and try again.");
    return;
  }

  // Passed validation: clear errors and show the receipt
  clearError();
  orderCounter += 1;

  const unitPrice = PRICES[shirt];
  showReceipt({
    number: "#SWAG-" + orderCounter,
    date: new Date().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" }),
    name: name,
    email: email,
    shirt: shirt,
    size: size,
    quantity: quantity,
    unitPrice: unitPrice,
    total: unitPrice * quantity
  });
});

// Remove the error as soon as the user edits the quantity
quantityInput.addEventListener("input", clearError);
