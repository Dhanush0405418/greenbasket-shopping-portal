const DISCOUNT_PERCENT = 10;

function calculateAmount(price, quantity) {
  return price * quantity;
}

function calculateCartTotal(amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}

function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity > 0;
}

function calculateDiscount(subtotal) {
  if (subtotal >= 500) {
    return (subtotal * DISCOUNT_PERCENT) / 100;
  }

  return 0;
}

function calculateFinalPayable(subtotal) {
  return subtotal - calculateDiscount(subtotal);
}

if (typeof module !== "undefined") {
  module.exports = {
    calculateAmount,
    calculateCartTotal,
    isValidQuantity,
    calculateDiscount,
    calculateFinalPayable
  };
}