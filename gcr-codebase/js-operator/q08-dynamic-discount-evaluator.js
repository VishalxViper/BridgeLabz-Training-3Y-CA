// Q8. Dynamic Discount Evaluator
const cart = [
  { item: "Laptop", category: "electronics", price: 45000 },
  { item: "Shoes", category: "fashion", price: 2500 },
  { item: "Book", category: "education", price: 600 },
];

// Apply category-level discounts using loop/map and conditionals
const discountedItems = [];
for (let i = 0; i < cart.length; i++) {
  const current = cart[i];
  let discountRate = 0;

  if (current.category === "electronics") {
    discountRate = 0.10;
  } else if (current.category === "fashion") {
    discountRate = 0.05;
  }

  const discountedPrice = current.price * (1 - discountRate);
  discountedItems.push({
    ...current,
    discountedPrice,
  });
}

// Sum subtotal after category discounts using reduce()
const subtotalAfterCategoryDiscounts = discountedItems.reduce(
  (total, product) => total + product.discountedPrice,
  0
);

// Apply extra 5% overall discount if total cart value > 50000
const rawCartTotal = cart.reduce((sum, product) => sum + product.price, 0);
let finalTotal = subtotalAfterCategoryDiscounts;

if (rawCartTotal > 50000 || subtotalAfterCategoryDiscounts > 50000) {
  finalTotal *= 0.95;
}

console.table(discountedItems);
console.log(`Raw Cart Total: ${rawCartTotal.toFixed(2)}`);
console.log(`After Category Discounts: ${subtotalAfterCategoryDiscounts.toFixed(2)}`);
console.log(`Final Payable Total: ${finalTotal.toFixed(2)}`);
