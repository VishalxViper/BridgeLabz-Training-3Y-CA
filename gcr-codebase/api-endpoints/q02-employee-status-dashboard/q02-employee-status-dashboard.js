// Q2. Employee Status Dashboard (XMLHttpRequest + PATCH) -> Port 3002
const EMP_API = "http://localhost:3002/employees";
const tableBody = document.getElementById("employeeTableBody");
const errorBox = document.getElementById("errorBox");

function showError(message) {
  errorBox.textContent = message;
  errorBox.style.display = "block";
}

function clearError() {
  errorBox.textContent = "";
  errorBox.style.display = "none";
}

function updateRowVisuals(rowEl, status) {
  const badgeEl = rowEl.querySelector(".status-pill");
  const toggleBtn = rowEl.querySelector(".toggle-btn");

  badgeEl.textContent = status;
  badgeEl.className = `pill status-pill ${status === "active" ? "pill-active" : "pill-inactive"}`;
  toggleBtn.textContent = status === "active" ? "Set Inactive" : "Set Active";
  rowEl.dataset.status = status;
}

function renderEmployees(employees) {
  tableBody.innerHTML = "";
  employees.forEach((emp) => {
    const tr = document.createElement("tr");
    tr.dataset.id = emp.id;
    tr.dataset.status = emp.status;

    tr.innerHTML = `
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td><span class="pill status-pill"></span></td>
      <td><button type="button" class="toggle-btn"></button></td>
    `;

    updateRowVisuals(tr, emp.status);
    tableBody.appendChild(tr);
  });
}

// Fetch all employees using XMLHttpRequest
function loadEmployeesXHR() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", EMP_API, true);

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      clearError();
      const employees = JSON.parse(xhr.responseText);
      renderEmployees(employees);
    } else {
      showError(`Failed to load employees (HTTP ${xhr.status}).`);
    }
  };

  xhr.onerror = function () {
    showError("Network error while loading employees on port 3002.");
  };

  xhr.send();
}

// Optimistic UI toggle with PATCH via XMLHttpRequest and rollback on failure
function toggleEmployeeStatusXHR(rowEl) {
  clearError();
  const empId = rowEl.dataset.id;
  const previousStatus = rowEl.dataset.status;
  const nextStatus = previousStatus === "active" ? "inactive" : "active";

  // Immediately update UI
  updateRowVisuals(rowEl, nextStatus);

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", `${EMP_API}/${empId}`, true);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

  xhr.onload = function () {
    if (xhr.status < 200 || xhr.status >= 300) {
      // Revert UI on HTTP error
      updateRowVisuals(rowEl, previousStatus);
      showError(`Failed to update employee #${empId} (HTTP ${xhr.status}). Reverted status.`);
    }
  };

  xhr.onerror = function () {
    // Revert UI on network failure
    updateRowVisuals(rowEl, previousStatus);
    showError(`Network failure updating employee #${empId}. Reverted status to "${previousStatus}".`);
  };

  xhr.send(JSON.stringify({ status: nextStatus }));
}

tableBody.addEventListener("click", (event) => {
  const btn = event.target.closest(".toggle-btn");
  if (!btn) return;
  const rowEl = btn.closest("tr");
  toggleEmployeeStatusXHR(rowEl);
});

loadEmployeesXHR();
