"use strict";

// Q1 - Dynamic Data Parser
const apiData = ["25", "true", "false", "NaN", "", "100px", "3.14", null, undefined];

const validNumbers = [];
const invalidEntries = [];
const detailedReport = [];

for (let i = 0; i < apiData.length; i++) {
  const rawItem = apiData[i];

  // String and Boolean conversions
  const asString = String(rawItem);
  const asBoolean = Boolean(rawItem);

  // Strict numeric check: reject null, undefined, booleans, empty/whitespace strings, and non-finite numbers
  const isEmptyString = typeof rawItem === "string" && rawItem.trim() === "";
  const isNullOrUndefined = rawItem === null || rawItem === undefined;
  const parsedNumber = Number(rawItem);
  const isValidNumber = !isNullOrUndefined && !isEmptyString && Number.isFinite(parsedNumber);

  if (isValidNumber) {
    validNumbers.push(parsedNumber);
  } else {
    invalidEntries.push(rawItem);
    console.log(`[SKIPPED INVALID NUMBER] Index ${i} | Raw:`, rawItem, `| Converted Number: ${parsedNumber}`);
  }

  detailedReport.push({
    Index: i,
    RawValue: rawItem === "" ? '"" (empty string)' : String(rawItem),
    NumberForm: isValidNumber ? parsedNumber : "INVALID (NaN)",
    BooleanForm: asBoolean,
    StringForm: `"${asString}"`,
    Status: isValidNumber ? "VALID" : "INVALID",
  });
}

console.log("\n--- Valid Numeric Data Array ---");
console.log(validNumbers);

console.log("\n--- Invalid Data Array ---");
console.log(invalidEntries);

console.log("\n--- Detailed Conversion Report ---");
console.table(detailedReport);
