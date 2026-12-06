// Q9: Shopping Cart Total (Classes + RegExp for Coupon)
class Cart {
  constructor() {
    this.items = [];
  }

  addItem(name, price, quantity = 1) {
    this.items.push({ name, price, quantity });
  }

  // Calculate subtotal before discount
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // Validate coupon format like SAVE20 or DISC10 and compute final total
  applyCoupon(couponCode) {
    const subtotal = this.getTotal();
    const couponPattern = /^(SAVE|DISC)(\d{1,2})$/i;
    const match = String(couponCode).trim().match(couponPattern);

    if (!match) {
      console.log(`Invalid coupon "${couponCode}". Subtotal remains ₹${subtotal.toFixed(2)}`);
      return subtotal;
    }

    const discountPercent = Number(match[2]);
    if (discountPercent <= 0 || discountPercent > 90) {
      console.log(`Coupon discount ${discountPercent}% out of valid range (1-90%).`);
      return subtotal;
    }

    const discountAmount = (subtotal * discountPercent) / 100;
    const finalTotal = subtotal - discountAmount;

    console.log(
      `Coupon "${couponCode.toUpperCase()}" applied (${discountPercent}% off): -₹${discountAmount.toFixed(2)} | Final Total: ₹${finalTotal.toFixed(2)}`
    );
    return finalTotal;
  }
}

const cart = new Cart();
cart.addItem("Wireless Headphones", 2500, 1);
cart.addItem("Notebook Pack", 300, 2);
cart.addItem("Desk Lamp", 1200, 1);

console.table(cart.items);
console.log(`Cart Subtotal: ₹${cart.getTotal().toFixed(2)}`);

cart.applyCoupon("INVALID999");
cart.applyCoupon("SAVE20");
cart.applyCoupon("DISC10");
