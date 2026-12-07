// Q3. Product Discount System (Constructor Function + Prototype + Abstraction)
"use strict";

function Product(name, price) {
  this.name = name;
  this.price = price;
}

// Prototype method encapsulating discount calculation & rounding logic
Product.prototype.applyDiscount = function (percent) {
  if (typeof percent !== "number" || percent < 0 || percent > 100) {
    throw new Error("Discount percent must be between 0 and 100.");
  }
  const discountedPrice = this.price - (this.price * percent) / 100;
  return Number(discountedPrice.toFixed(2));
};

// Create 3 products and apply different discounts
const laptop = new Product("Ultrabook Pro 14", 75000);
const headphones = new Product("Noise-Cancelling Headphones", 8500);
const backpack = new Product("Laptop Travel Backpack", 2400);

const catalogSummary = [
  {
    Product: laptop.name,
    OriginalPrice: laptop.price,
    Discount: "12%",
    FinalPrice: laptop.applyDiscount(12),
  },
  {
    Product: headphones.name,
    OriginalPrice: headphones.price,
    Discount: "20%",
    FinalPrice: headphones.applyDiscount(20),
  },
  {
    Product: backpack.name,
    OriginalPrice: backpack.price,
    Discount: "15%",
    FinalPrice: backpack.applyDiscount(15),
  },
];

console.table(catalogSummary);

/*
  HOW ABSTRACTION SIMPLIFIES OPERATIONS:
  Callers simply invoke `product.applyDiscount(percent)` without repeating percentage math,
  validation checks, or decimal rounding across every checkout screen or invoice script.
*/
