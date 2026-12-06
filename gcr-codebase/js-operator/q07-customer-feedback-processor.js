// Q7. Customer Feedback Processor
const feedback = "Great product! Fast delivery and amazing sound quality!";

// Count words cleanly after trimming
const words = feedback.trim().split(/\s+/);
const wordCount = words.length;

// Normalize case to check for negative keywords
const lowerFeedback = feedback.toLowerCase();
const hasNegativeKeyword = lowerFeedback.includes("bad") || lowerFeedback.includes("poor");

const sentimentResult = !hasNegativeKeyword ? "Positive Feedback" : "Needs Improvement";

console.log(`Feedback: "${feedback}"`);
console.log(`Word Count: ${wordCount}`);
console.log(`Evaluation: ${sentimentResult}`);
