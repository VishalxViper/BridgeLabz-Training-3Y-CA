// Q7: Login Form Validation using RegExp
const usernameRegex = /^.{5,}$/;
const passwordRules = [
  { regex: /^.{8,}$/, message: "Password must be at least 8 characters long." },
  { regex: /[A-Z]/, message: "Password must include at least one uppercase letter." },
  { regex: /[a-z]/, message: "Password must include at least one lowercase letter." },
  { regex: /\d/, message: "Password must include at least one number." },
  { regex: /[^A-Za-z0-9]/, message: "Password must include at least one special character." },
];

function validateLogin(username, password) {
  const errors = [];

  if (!usernameRegex.test(username.trim())) {
    errors.push("Username must be at least 5 characters long.");
  }

  for (const rule of passwordRules) {
    if (!rule.regex.test(password)) {
      errors.push(rule.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

if (typeof document !== "undefined") {
  const form = document.getElementById("loginForm");
  const feedbackEl = document.getElementById("loginFeedback");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const result = validateLogin(username, password);

      if (result.isValid) {
        feedbackEl.style.color = "#15803d";
        feedbackEl.textContent = "Login validation passed! Welcome back.";
      } else {
        feedbackEl.style.color = "#dc2626";
        feedbackEl.innerHTML = result.errors.join("<br>");
      }
    });
  }
} else {
  console.log("Node.js Login Validation Test:", validateLogin("vishal_dev", "Strong@2026"));
}
