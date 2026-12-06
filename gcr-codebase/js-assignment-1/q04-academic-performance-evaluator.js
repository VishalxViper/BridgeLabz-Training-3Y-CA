// Q4. Academic Performance Evaluator
const subjectMarks = [88, 91, 84, 79, 93];
const maxMarksPerSubject = 100;

let totalMarks = 0;
let hasFailedAnySubject = false;

for (let i = 0; i < subjectMarks.length; i++) {
  totalMarks += subjectMarks[i];
  if (subjectMarks[i] < 35) {
    hasFailedAnySubject = true;
  }
}

const averageMarks = totalMarks / subjectMarks.length;
const overallPercentage = (totalMarks / (subjectMarks.length * maxMarksPerSubject)) * 100;

let status = "";

// Validation first: if any subject < 35 -> automatically Detained
if (hasFailedAnySubject || overallPercentage < 50) {
  status = "Detained";
} else if (overallPercentage >= 85) {
  status = "Promoted with Distinction";
} else if (overallPercentage >= 50 && overallPercentage <= 84) {
  status = "Promoted";
}

console.log(`Subject Marks: ${subjectMarks.join(", ")}`);
console.log(`Average Marks: ${averageMarks.toFixed(2)}`);
console.log(`Overall Percentage: ${overallPercentage.toFixed(2)}%`);
console.log(`Result Status: ${status}`);
