// Q3: Multi-Step Form with Next/Back & Validation
if (typeof document !== "undefined") {
  const steps = Array.from(document.querySelectorAll(".step"));
  const stepIndicator = document.getElementById("stepIndicator");
  const stepError = document.getElementById("stepError");
  const backBtn = document.getElementById("backBtn");
  const nextBtn = document.getElementById("nextBtn");
  const submitBtn = document.getElementById("submitBtn");
  const form = document.getElementById("multiStepForm");
  const summaryBox = document.getElementById("summaryBox");

  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");

  let currentStepIndex = 0;

  function validateStep(index) {
    if (index === 0) {
      if (nameInput.value.trim().length < 2) {
        return "Please enter your name (at least 2 characters).";
      }
    } else if (index === 1) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        return "Please enter a valid email address.";
      }
    } else if (index === 2) {
      if (passwordInput.value.length < 6) {
        return "Password must be at least 6 characters long.";
      }
    }
    return "";
  }

  function renderStep() {
    steps.forEach((stepEl, idx) => {
      stepEl.classList.toggle("active", idx === currentStepIndex);
    });
    stepIndicator.textContent = `Step ${currentStepIndex + 1} of ${steps.length}`;
    stepError.textContent = "";
    backBtn.disabled = currentStepIndex === 0;

    const isLastStep = currentStepIndex === steps.length - 1;
    nextBtn.style.display = isLastStep ? "none" : "inline-block";
    submitBtn.style.display = isLastStep ? "inline-block" : "none";
  }

  nextBtn.addEventListener("click", () => {
    const errorMsg = validateStep(currentStepIndex);
    if (errorMsg) {
      stepError.textContent = errorMsg;
      return;
    }
    if (currentStepIndex < steps.length - 1) {
      currentStepIndex += 1;
      renderStep();
    }
  });

  backBtn.addEventListener("click", () => {
    if (currentStepIndex > 0) {
      currentStepIndex -= 1;
      renderStep();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const errorMsg = validateStep(currentStepIndex);
    if (errorMsg) {
      stepError.textContent = errorMsg;
      return;
    }

    form.style.display = "none";
    stepIndicator.textContent = "Completed";
    summaryBox.style.display = "block";
    summaryBox.innerHTML = `
      <h2>Registration Summary</h2>
      <p><strong>Name:</strong> ${nameInput.value.trim()}</p>
      <p><strong>Email:</strong> ${emailInput.value.trim()}</p>
      <p><strong>Password:</strong> ${"*".repeat(passwordInput.value.length)}</p>
    `;
  });

  renderStep();
} else {
  console.log("Open q03-multi-step-form/index.html in a browser to run the 3-step form.");
}
