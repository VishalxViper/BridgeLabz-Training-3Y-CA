// Q8: Dynamic Object Updater
const user = {
  name: "John",
  email: "john@mail.com",
  age: 21,
};

function renderUserDetails(targetEl) {
  if (!targetEl) return;
  targetEl.innerHTML = `
    <h3>Live User Object</h3>
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Age:</strong> ${user.age}</p>
    <pre>${JSON.stringify(user, null, 2)}</pre>
  `;
}

if (typeof document !== "undefined") {
  const nameInput = document.getElementById("editName");
  const emailInput = document.getElementById("editEmail");
  const ageInput = document.getElementById("editAge");
  const displayEl = document.getElementById("userDisplay");
  const form = document.getElementById("userEditForm");

  if (form && displayEl) {
    // Pre-fill inputs with initial object values
    nameInput.value = user.name;
    emailInput.value = user.email;
    ageInput.value = user.age;
    renderUserDetails(displayEl);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      user.name = nameInput.value.trim() || user.name;
      user.email = emailInput.value.trim() || user.email;
      user.age = Number(ageInput.value) || user.age;

      renderUserDetails(displayEl);
      console.log("Updated User Object:", user);
    });
  }
} else {
  console.log("Initial User Object:", user);
}
