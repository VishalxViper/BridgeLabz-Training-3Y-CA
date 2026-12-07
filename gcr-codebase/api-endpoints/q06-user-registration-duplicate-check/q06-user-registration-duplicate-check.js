// Q6. User Registration With Duplicate Check (Axios + GET + POST) -> Port 3006
const USERS_API = "http://localhost:3006/users";
const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("regName");
const emailInput = document.getElementById("regEmail");
const statusDiv = document.getElementById("registerStatus");

function setStatus(type, message) {
  statusDiv.innerHTML = `<p class="status-banner status-${type}">${message}</p>`;
}

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();

  if (!name || !email) {
    setStatus("error", "Please enter both name and email.");
    return;
  }

  try {
    // 1. Check if email already exists using Axios GET /users?email=...
    const checkResponse = await axios.get(USERS_API, {
      params: { email }
    });

    if (Array.isArray(checkResponse.data) && checkResponse.data.length > 0) {
      setStatus("error", "Email already registered.");
      return;
    }

    // 2. Otherwise submit new user using Axios POST
    const createResponse = await axios.post(USERS_API, { name, email });
    setStatus(
      "success",
      `User registered successfully! (ID: ${createResponse.data.id}, Email: ${createResponse.data.email})`
    );
    registerForm.reset();
  } catch (error) {
    console.error("Registration error:", error);
    setStatus("error", "API request failed. Ensure JSON Server is running on port 3006.");
  }
});
