// Q4. Array Performance Analyzer
// Generate 8 random student scores between 30 and 100
const scores = Array.from({ length: 8 }, () => Math.floor(Math.random() * 71) + 30);

const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);

// Use reduce() to compute total and average score
const totalScore = scores.reduce((sum, score) => sum + score, 0);
const averageScore = totalScore / scores.length;

// Use filter() to count students who passed (>= 50)
const passingScores = scores.filter((score) => score >= 50);

// Use map() to label each score as Pass or Fail
const labeledResults = scores.map((score, idx) => ({
  Student: `Student ${idx + 1}`,
  Score: score,
  Status: score >= 50 ? "Pass" : "Fail",
}));

console.table(labeledResults);
console.log(`All Scores: [${scores.join(", ")}]`);
console.log(`Highest Score: ${highestScore}`);
console.log(`Lowest Score: ${lowestScore}`);
console.log(`Average Score: ${averageScore.toFixed(2)}`);
console.log(`Students Passed (>= 50): ${passingScores.length} / ${scores.length}`);
