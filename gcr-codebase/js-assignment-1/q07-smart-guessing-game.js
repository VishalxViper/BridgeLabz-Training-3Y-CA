// Q7. Smart Guessing Game (Number Range)
const secretNumber = Math.floor(Math.random() * 50) + 1;
const userGuess = 25; // Test value between 1 and 50

console.log(`Secret Number: ${secretNumber} | User Guess: ${userGuess}`);

if (userGuess === secretNumber) {
  console.log("Correct guess!");
} else {
  // Nested if conditions and logical operators for proximity and direction
  if (Math.abs(userGuess - secretNumber) <= 3 && userGuess >= 1 && userGuess <= 50) {
    console.log("Very close!");
  } else if (userGuess > secretNumber) {
    console.log("Too high");
  } else {
    console.log("Too low");
  }
}
