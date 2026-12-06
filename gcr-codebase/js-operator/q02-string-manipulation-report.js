// Q2. String Manipulation Report
const rawProductTitle = "   wireless headphones PRO   ";

// Trim extra spaces, lowercase, and capitalize first letter of each word
const capitalizedTitle = rawProductTitle
  .trim()
  .toLowerCase()
  .split(/\s+/)
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

// Replace "Pro" with "Pro Edition"
const cleanedTitle = capitalizedTitle.replace("Pro", "Pro Edition");

console.log(`Original Title: "${rawProductTitle}"`);
console.log(`Cleaned Title: "${cleanedTitle}"`);
console.log(`Title Length: ${cleanedTitle.length}`);
