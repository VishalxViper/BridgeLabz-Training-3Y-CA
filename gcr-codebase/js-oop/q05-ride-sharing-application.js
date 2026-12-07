// Q5. Ride-Sharing Application (Inheritance + Error Handling)
"use strict";

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicleDetails) {
    super(name, rating);
    this.vehicleDetails = vehicleDetails;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance, rider, driver) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
    this.rider = rider;
    this.driver = driver;
  }

  calculateFare() {
    if (
      this.distance === undefined ||
      this.distance === null ||
      typeof this.distance !== "number" ||
      Number.isNaN(this.distance)
    ) {
      throw new Error("Trip distance must be provided as a valid number.");
    }
    if (this.distance <= 0) {
      throw new Error(`Invalid distance (${this.distance} km): distance cannot be zero or negative.`);
    }

    const baseFare = 40;
    const perKmRate = 14;
    return Number((baseFare + this.distance * perKmRate).toFixed(2));
  }
}

const rider = new User("Vishal", 4.9);
const driver = new Driver("Suresh", 4.85, "White Swift Dzire (UP-85-AB-1234)");

// 1. Valid trip
try {
  const validTrip = new Trip("Mathura Junction", "GLA University", 14.5, rider, driver);
  const fare = validTrip.calculateFare();
  console.log(
    `Trip: ${validTrip.fromLocation} -> ${validTrip.toLocation} (${validTrip.distance} km) | Driver: ${driver.name} [${driver.vehicleDetails}] | Fare: ₹${fare}`
  );
} catch (error) {
  console.error("Trip Error:", error.message);
}

// 2. Negative distance error
try {
  const negativeTrip = new Trip("Sector 18", "Cyber Hub", -6, rider, driver);
  console.log("Fare:", negativeTrip.calculateFare());
} catch (error) {
  console.error("Negative Distance Handled:", error.message);
}

// 3. Missing distance error
try {
  const missingDistanceTrip = new Trip("Airport", "City Center", undefined, rider, driver);
  console.log("Fare:", missingDistanceTrip.calculateFare());
} catch (error) {
  console.error("Missing Distance Handled:", error.message);
}
