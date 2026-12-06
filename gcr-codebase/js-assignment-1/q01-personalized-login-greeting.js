// Q1. Personalized Login Greeting
const userName = "Vishal";
const currentHour = new Date().getHours();

// Format name cleanly (trim whitespace and capitalize first letter)
const formattedName =
  userName.trim().charAt(0).toUpperCase() + userName.trim().slice(1);

let greetingMessage = "";

if (currentHour < 12) {
  greetingMessage = `Good Morning ${formattedName}!`;
} else if (currentHour >= 12 && currentHour <= 17) {
  greetingMessage = `Good Afternoon ${formattedName}!`;
} else {
  greetingMessage = `Good Evening ${formattedName}!`;
}

console.log(`Current Hour: ${currentHour}`);
console.log(greetingMessage);
