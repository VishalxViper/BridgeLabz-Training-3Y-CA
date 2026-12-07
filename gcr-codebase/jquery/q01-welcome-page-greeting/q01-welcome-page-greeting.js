// Q1 - Welcome Page Greeting
$(document).ready(function () {
  const quotes = [
    "Code is like humor. When you have to explain it, it’s bad.",
    "Small consistent improvements lead to remarkable engineering.",
    "First, solve the problem. Then, write the code.",
    "Simplicity is the soul of efficiency.",
    "Every great developer you know got there by solving problems they were unqualified to solve."
  ];
  let quoteIndex = 0;

  // 1. Display personalized greeting based on current hour on page load
  function setTimeBasedGreeting(visitorName) {
    const hour = new Date().getHours();
    let timeGreeting = "Good Evening";
    if (hour < 12) {
      timeGreeting = "Good Morning";
    } else if (hour < 17) {
      timeGreeting = "Good Afternoon";
    }
    $("#greetingBanner").text(`${timeGreeting}, ${visitorName}!`);
  }

  setTimeBasedGreeting("Vishal");

  // 2. "Change Greeting" button cycles through motivational quotes
  $("#changeGreetingBtn").on("click", function () {
    $("#greetingBanner").text(quotes[quoteIndex]);
    quoteIndex = (quoteIndex + 1) % quotes.length;
  });

  // 3. Toggle welcome message visibility with another button
  $("#toggleWelcomeBtn").on("click", function () {
    $("#welcomeMessage").slideToggle(200);
  });

  // 4. Show alert when greeting banner is clicked
  $("#greetingBanner").on("click", function () {
    alert(`Greeting clicked: "${$(this).text()}"`);
  });
});
