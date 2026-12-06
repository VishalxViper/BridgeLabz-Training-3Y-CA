// Q3. Math Utility Dashboard
const x = 16.75;

const roundedValue = Math.round(x);
const squareRootValue = Math.sqrt(x);
const powerCubeValue = Math.pow(x, 3);
const randomBetween10And50 = Math.floor(Math.random() * 41) + 10;

const dashboardSummary = `
=== Math Utility Dashboard (x = ${x}) ===
- Rounded Value (Math.round): ${roundedValue}
- Square Root (Math.sqrt): ${squareRootValue.toFixed(4)}
- Cube Power (Math.pow(x, 3)): ${powerCubeValue.toFixed(4)}
- Random Number (10 - 50): ${randomBetween10And50}
`;

console.log(dashboardSummary.trim());
