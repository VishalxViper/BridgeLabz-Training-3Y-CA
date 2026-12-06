// Q2: Student Form Validator (Forms + RegExp)
const validationPatterns = {
  // Only alphabets and spaces
  name: /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/,
  // Standard email format: example@domain.com
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  // Exactly 10 digits
  phone: /^\d{10}$/,
  // At least 1 uppercase letter, 1 digit, and 1 special character
  password: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/,
};

const errorMessages = {
  name: "Name must contain alphabets only.",
  email: "Enter a valid email address (e.g., example@domain.com).",
  phone: "Phone number must be exactly 10 digits.",
  password: "Password needs at least 1 uppercase letter, 1 number, and 1 special character.",
};

function validateStudentData(data) {
  const results = {};
  for (const field of Object.keys(validationPatterns)) {
    const value = (data[field] || "").trim();
    const isValid = validationPatterns[field].test(value);
    results[field] = {
      isValid,
      message: isValid ? "Valid" : errorMessages[field],
    };
  }
  return results;
}

// Browser DOM integration when opened via q02-student-form-validator.html
if (typeof document !== "undefined") {
  const form = document.getElementById("studentForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        password: document.getElementById("password").value,
      };

      const validation = validateStudentData(formData);

      for (const [field, result] of Object.entries(validation)) {
        const inputEl = document.getElementById(field);
        const msgEl = document.getElementById(`${field}Error`);
        inputEl.style.border = result.isValid ? "2px solid #16a34a" : "2px solid #dc2626";
        msgEl.style.color = result.isValid ? "#16a34a" : "#dc2626";
        msgEl.textContent = result.message;
      }
    });
  }
} else {
  // Node.js console test run
  console.log("Node.js Test Sample:", validateStudentData({
    name: "Vishal Kumar",
    email: "vishal@example.com",
    phone: "9876543210",
    password: "Pass@123",
  }));
}
