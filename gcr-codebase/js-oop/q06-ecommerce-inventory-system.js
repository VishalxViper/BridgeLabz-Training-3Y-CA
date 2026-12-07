// Q6. E-Commerce Inventory System (filter, sort, reduce & grouping)
"use strict";

const inventory = [
  { id: 1, name: "Mechanical Keyboard", category: "Electronics", price: 3200, stock: 12 },
  { id: 2, name: "USB-C Hub", category: "Electronics", price: 1450, stock: 3 },
  { id: 3, name: "Standing Desk Mat", category: "Office", price: 1800, stock: 2 },
  { id: 4, name: "Ergonomic Chair", category: "Office", price: 14500, stock: 6 },
  { id: 5, name: "Insulated Flask", category: "Lifestyle", price: 799, stock: 4 },
  { id: 6, name: "Desk Organizer", category: "Lifestyle", price: 549, stock: 18 },
];

// 1. Get low stock products (stock < 5 by default) using filter()
function getLowStockProducts(products, threshold = 5) {
  return products.filter((product) => product.stock < threshold);
}

// 2. Sort products by price (ascending) using sort() without mutating original array
function sortProductsByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}

// 3. Calculate total inventory value (price * stock) using reduce()
function calculateTotalInventoryValue(products) {
  return products.reduce((total, product) => total + product.price * product.stock, 0);
}

// 4. Group products by category using reduce() + object grouping
function groupByCategory(products) {
  return products.reduce((groups, product) => {
    const key = product.category;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(product);
    return groups;
  }, {});
}

console.log("=== 1. Low Stock Products (stock < 5) ===");
console.table(getLowStockProducts(inventory));

console.log("=== 2. Products Sorted by Price (Ascending) ===");
console.table(sortProductsByPrice(inventory));

console.log(`=== 3. Total Inventory Value: ₹${calculateTotalInventoryValue(inventory)} ===`);

console.log("=== 4. Grouped by Category ===");
console.log(groupByCategory(inventory));
