// Q9: Form Submit Blocker with preventDefault() and Live Errors
if (typeof document !== "undefined") {
  const form = document.getElementById("signupForm");
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const successBanner = document.getElementById("successBanner");

  function checkName() {
    if (!nameInput.value.trim()) {
      nameError.textContent = "Name is required.";
      return false;
    }
    nameError.textContent = "";
    return true;
  }

  function checkEmail() {
    const val = emailInput.value.trim();
    if (!val || !val.includes("@")) {
      emailError.textContent = "Email is required and must contain '@'.";
      return false;
    }
    emailError.textContent = "";
    return true;
  }

  function checkPassword() {
    if (passwordInput.value.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters.";
      return false;
    }
    passwordError.textContent = "";
    return true;
  }

  // Clear or update inline errors live as the user corrects input
  nameInput.addEventListener("input", () => {
    checkName();
    successBanner.style.display = "none";
  });

  emailInput.addEventListener("input", () => {
    checkEmail();
    successBanner.style.display = "none";
  });

  passwordInput.addEventListener("input", () => {
    checkPassword();
    successBanner.style.display = "none";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = checkName();
    const isEmailValid = checkEmail();
    const isPasswordValid = checkPassword();

    if (!isNameValid || !isEmailValid || !isPasswordValid) {
      successBanner.style.display = "none";
      return;
    }

    successBanner.style.display = "block";
  });
} else {
  console.log("Open q09-form-submit-blocker/index.html in a browser to test form validation.");
}
