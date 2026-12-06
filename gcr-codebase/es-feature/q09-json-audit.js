"use strict";

// Q9 - JSON Audit
const rawData = [
  '{"user":"Alex", "age":25}',
  '{"id":2}',
  '{invalid}',
  '{"user":"Mina", "age": "22"}',
  '{"user":"Riya", "age": "16"}',
];

const validUsers = [];
const auditErrors = [];

for (let i = 0; i < rawData.length; i++) {
  const lineNumber = i + 1;
  const jsonString = rawData[i];

  // Debug breakpoint tip: Step through here to see control jump to `catch` on line 3 ('{invalid}')
  try {
    const parsed = JSON.parse(jsonString);

    // Check required keys: `user` and `age`
    if (!Object.prototype.hasOwnProperty.call(parsed, "user") || !Object.prototype.hasOwnProperty.call(parsed, "age")) {
      throw new Error('Missing required key(s): both "user" and "age" must be present.');
    }

    // Bonus: Convert age to Number and validate
    const numericAge = Number(parsed.age);
    if (!Number.isFinite(numericAge)) {
      throw new Error(`Invalid age value: "${parsed.age}"`);
    }

    validUsers.push({
      user: parsed.user,
      age: numericAge,
    });
  } catch (error) {
    const errorMessage = `Line ${lineNumber}: ${error.message} | Raw: ${jsonString}`;
    auditErrors.push(errorMessage);
    console.error(errorMessage);
  }
}

// Bonus: Filter adult users (>= 18) and under-18 users
const under18Users = validUsers.filter((entry) => entry.age < 18);
const adultUsers = validUsers.filter((entry) => entry.age >= 18);

console.log("\n--- All Valid Parsed Entries ---");
console.table(validUsers);

console.log("\n--- Under-18 Users (Filtered) ---");
console.table(under18Users);

console.log("\n--- Adult Users (18+) ---");
console.table(adultUsers);
