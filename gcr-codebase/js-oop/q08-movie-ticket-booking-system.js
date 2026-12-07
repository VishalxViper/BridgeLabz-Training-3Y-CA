// Q8. Movie Ticket Booking System (Class Inheritance + Prototype Method)
"use strict";

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

// Add printTicket() directly on MovieTicket.prototype
MovieTicket.prototype.printTicket = function () {
  console.log(
    `[TICKET] Movie: "${this.movieName}" | Seat: ${this.seatNo} | Base Price: ₹${this.price}`
  );
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

const ticket1 = new OnlineTicket("Interstellar (IMAX)", "G-14", 450, 55);
const ticket2 = new OnlineTicket("Dune: Part Two", "E-08", 380, 45);

// Demonstrate prototype chain lookup: OnlineTicket -> MovieTicket.prototype.printTicket()
ticket1.printTicket();
console.log(`Total Payable (including convenience fee): ₹${ticket1.getTotalAmount()}`);

ticket2.printTicket();
console.log(`Total Payable (including convenience fee): ₹${ticket2.getTotalAmount()}`);

console.log(
  "Prototype chain verified:",
  Object.getPrototypeOf(OnlineTicket.prototype) === MovieTicket.prototype
);
