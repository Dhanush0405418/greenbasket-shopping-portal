function calculateAmount(price, quantity) {
  return price * quantity;
}

function calculateCartTotal(amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}

function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity > 0;
}

if (typeof module !== "undefined") {
  module.exports = {
    calculateAmount,
    calculateCartTotal,
    isValidQuantity
  };
}