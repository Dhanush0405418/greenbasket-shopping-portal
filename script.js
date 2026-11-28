function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (e) {
    return [];
  }
}

function addToCart(name, price, inputId) {
  const qty = Number(document.getElementById(inputId).value);

  if (!isValidQuantity(qty)) {
    alert("Please enter a positive whole number");
    return;
  }

  const cart = getCart();
  const item = cart.find(i => i.name === name);

  if (item) {
    item.qty += qty;
  } else {
    cart.push({ name, price, qty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart");
}

function showCart() {
  const body = document.getElementById("cart-body");
  if (!body) return;

  const cart = getCart();
  const table = document.getElementById("cart-table");
  const emptyMsg = document.getElementById("empty-msg");
  const summary = document.getElementById("summary");

  if (cart.length === 0) {
    table.style.display = "none";
    summary.style.display = "none";
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";

  const amounts = [];
  body.innerHTML = "";

  cart.forEach(i => {
    const amount = calculateAmount(i.price, i.qty);
    amounts.push(amount);

    body.innerHTML +=
      "<tr><td>" + i.name +
      "</td><td>Rs. " + i.price +
      "</td><td>" + i.qty +
      "</td><td>Rs. " + amount +
      "</td></tr>";
  });

  const subtotal = calculateCartTotal(amounts);

  document.getElementById("subtotal").textContent =
    "Shopping subtotal: Rs. " + subtotal;

  document.getElementById("discount").textContent =
    "Discount: Rs. " + calculateDiscount(subtotal);

  document.getElementById("final").textContent =
    "Final payable: Rs. " + calculateFinalPayable(subtotal);
}

function clearCart() {
  localStorage.removeItem("cart");
  location.reload();
}

showCart();