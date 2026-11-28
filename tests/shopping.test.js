const test = require("node:test");
const assert = require("node:assert/strict");

const {
  calculateAmount,
  calculateCartTotal,
  calculateFinalPayable
} = require("../business-logic.js");

test("TC-01 price x quantity", () => {
  assert.equal(calculateAmount(120, 2), 240);
});

test("TC-02 cart total", () => {
  assert.equal(calculateCartTotal([240, 60, 120]), 420);
});

test("TC-03 empty cart", () => {
  assert.equal(calculateCartTotal([]), 0);
});

test("TC-04 final payable for subtotal 600 with 10% discount", () => {
  assert.equal(calculateFinalPayable(600), 540);
});