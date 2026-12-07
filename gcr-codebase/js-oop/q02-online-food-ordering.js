// Q2. Online Food Ordering (map + Error Handling)
"use strict";

const menu = [
  { name: "Margherita Pizza", price: 299 },
  { name: "Paneer Tikka Wrap", price: 189 },
  { name: "Cold Coffee", price: 120 },
  { name: "Garlic Bread", price: 149 },
  { name: "Brownie Sundae", price: 175 },
];

function calculateBill(orderItems) {
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    throw new Error("Order list cannot be empty.");
  }

  // Use map() to resolve each ordered item to its price (or throw if invalid)
  const itemPrices = orderItems.map((orderedName) => {
    const menuItem = menu.find(
      (item) => item.name.toLowerCase() === String(orderedName).trim().toLowerCase()
    );
    if (!menuItem) {
      throw new Error(`Invalid menu item ordered: "${orderedName}"`);
    }
    return menuItem.price;
  });

  // Use reduce() to compute total bill amount
  const totalBill = itemPrices.reduce((sum, price) => sum + price, 0);
  return { itemPrices, totalBill };
}

// 1. Valid order test
try {
  const validOrder = ["Margherita Pizza", "Cold Coffee", "Garlic Bread"];
  const bill = calculateBill(validOrder);
  console.log("Valid Order:", validOrder);
  console.log("Itemized Prices:", bill.itemPrices);
  console.log(`Total Bill: ₹${bill.totalBill}`);
} catch (error) {
  console.error("Order Error:", error.message);
}

console.log("--------------------------------------------------");

// 2. Invalid order test handled via try-catch
try {
  const invalidOrder = ["Margherita Pizza", "Sushi Platter"];
  const bill = calculateBill(invalidOrder);
  console.log(`Total Bill: ₹${bill.totalBill}`);
} catch (error) {
  console.error("Order Error Caught:", error.message);
}
