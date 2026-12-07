// Q9. Fitness App Analytics (filter, reduce, map + Empty Dataset Validation)
"use strict";

const workoutData = [
  { user: "A", steps: 8000, calories: 300 },
  { user: "B", steps: 12000, calories: 500 },
  { user: "C", steps: 4000, calories: 200 },
];

class FitnessAnalytics {
  constructor(records) {
    if (!Array.isArray(records) || records.length === 0) {
      throw new Error("Workout dataset cannot be empty.");
    }
    this.records = records;
  }

  // Return users with steps > 7000 using filter()
  getActiveUsers() {
    return this.records.filter((entry) => entry.steps > 7000);
  }

  // Compute average calories burned using reduce()
  getAverageCalories() {
    const totalCalories = this.records.reduce((sum, entry) => sum + entry.calories, 0);
    return Number((totalCalories / this.records.length).toFixed(2));
  }

  // Format each user's activity as a readable message using map()
  getUserSummary() {
    return this.records.map(
      (entry) =>
        `User ${entry.user} walked ${entry.steps.toLocaleString()} steps and burned ${entry.calories} kcal.`
    );
  }
}

// Execute all methods on workoutData
const analytics = new FitnessAnalytics(workoutData);

console.log("=== Active Users (steps > 7000) ===");
console.table(analytics.getActiveUsers());

console.log(`=== Average Calories Burned: ${analytics.getAverageCalories()} kcal ===`);

console.log("=== User Summaries ===");
analytics.getUserSummary().forEach((msg) => console.log(msg));

// Verify empty dataset error handling
try {
  new FitnessAnalytics([]);
} catch (error) {
  console.error("Empty Dataset Error Caught:", error.message);
}
