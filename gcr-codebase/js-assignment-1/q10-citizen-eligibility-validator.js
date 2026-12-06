// Q10. Citizen Eligibility Validator
const age = 19;
const isCitizen = true;

console.log(`Age: ${age} | Citizen: ${isCitizen}`);

if (isCitizen && age >= 18) {
  // Nested check for 18-20 vs 21+ passport/full service rule
  if (age >= 18 && age <= 20) {
    console.log("Eligible to vote only.");
    console.log("Eligible for all services.");
  } else {
    console.log("Eligible for all services.");
  }
} else if (!isCitizen && age >= 18) {
  console.log("Only age criteria met.");
} else {
  console.log("Not eligible yet.");
}
