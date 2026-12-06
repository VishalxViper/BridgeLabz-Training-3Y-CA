// Q1: E-Commerce Product Manager (Classes + Objects)
class Product {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  // Apply percentage discount and update product price
  applyDiscount(discountPercent) {
    if (discountPercent < 0 || discountPercent > 100) {
      throw new Error("Discount percentage must be between 0 and 100.");
    }
    const discountAmount = (this.price * discountPercent) / 100;
    this.price = Number((this.price - discountAmount).toFixed(2));
    return this.price;
  }

  // Return formatted product summary string
  getFormattedDetails() {
    return `[#${this.id}] ${this.name} (${this.category}) - ₹${this.price.toFixed(2)}`;
  }
}

// Create multiple product objects and store in an array
const products = [
  new Product(101, "Mechanical Keyboard", 3499, "Electronics"),
  new Product(102, "USB-C Braided Cable", 499, "Accessories"),
  new Product(103, "27-Inch IPS Monitor", 16500, "Electronics"),
  new Product(104, "Ergonomic Laptop Stand", 1250, "Office"),
  new Product(105, "Wireless Mouse Pad", 799, "Accessories"),
];

// Apply a 10% discount to the monitor
products[2].applyDiscount(10);

console.log("=== All Products ===");
products.forEach((product) => console.log(product.getFormattedDetails()));

// Filter products with price > 1000
const premiumProducts = products.filter((product) => product.price > 1000);

console.log("\n=== Products Priced Above ₹1000 ===");
premiumProducts.forEach((product) => console.log(product.getFormattedDetails()));
