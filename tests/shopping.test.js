const test = require("node:test");
const assert = require("node:assert/strict");

const {
  calculateAmount,
  calculateCartTotal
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