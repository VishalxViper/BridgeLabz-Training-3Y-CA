// Q10 - Registration Form Validation
$(document).ready(function () {
  // Simulated existing registered emails for uniqueness check
  const registeredEmails = [
    "admin@example.com",
    "vishal@example.com",
    "mentor@university.edu",
    "student1@domain.com",
    "support@platform.io"
  ];

  function markFieldValidity($input, $errorBox, errorMessage) {
    if (errorMessage) {
      // 5. Highlight invalid fields dynamically with red border using .css()
      $input.css("border", "2px solid #dc2626");
      $errorBox.text(errorMessage);
      return false;
    }
    $input.css("border", "2px solid #16a34a");
    $errorBox.text("");
    return true;
  }

  // 1. Validate Name is not empty
  function validateName() {
    const nameVal = $("#regName").val().trim();
    const msg = nameVal.length === 0 ? "Name cannot be empty." : "";
    return markFieldValidity($("#regName"), $("#nameError"), msg);
  }

  // 2. Validate Email format and uniqueness
  function validateEmail() {
    const emailVal = $("#regEmail").val().trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let msg = "";
    if (!emailRegex.test(emailVal)) {
      msg = "Please enter a valid email address.";
    } else if (registeredEmails.includes(emailVal)) {
      msg = "This email is already registered. Please choose another.";
    }
    return markFieldValidity($("#regEmail"), $("#emailError"), msg);
  }

  // 3. Validate Password minimum 8 characters
  function validatePassword() {
    const passVal = $("#regPassword").val();
    const msg = passVal.length < 8 ? "Password must be at least 8 characters long." : "";
    return markFieldValidity($("#regPassword"), $("#passwordError"), msg);
  }

  // Live validation as user types
  $("#regName").on("input", validateName);
  $("#regEmail").on("input", validateEmail);
  $("#regPassword").on("input", validatePassword);

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    const isNameOk = validateName();
    const isEmailOk = validateEmail();
    const isPassOk = validatePassword();

    if (isNameOk && isEmailOk && isPassOk) {
      const cleanEmail = $("#regEmail").val().trim().toLowerCase();
      registeredEmails.push(cleanEmail);
      // 4. Show success message if all fields are valid
      $("#regSuccess")
        .text(`Registration successful for ${$("#regName").val().trim()} (${cleanEmail})!`)
        .fadeIn(200);
    } else {
      $("#regSuccess").hide();
    }
  });
});
