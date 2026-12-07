// Q8: Custom Dropdown Using Only JavaScript (No <select> Tag)
if (typeof document !== "undefined") {
  const dropdown = document.getElementById("customDropdown");
  const dropdownBtn = document.getElementById("dropdownBtn");
  const dropdownMenu = document.getElementById("dropdownMenu");

  function openDropdown() {
    dropdownMenu.classList.add("open");
  }

  function closeDropdown() {
    dropdownMenu.classList.remove("open");
  }

  dropdownBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = dropdownMenu.classList.contains("open");
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });

  dropdownMenu.addEventListener("click", (event) => {
    const optionEl = event.target.closest(".dropdown-option");
    if (!optionEl) return;
    dropdownBtn.textContent = optionEl.textContent;
    closeDropdown();
  });

  // Capturing phase listener on document to close dropdown when clicking outside
  document.addEventListener(
    "click",
    (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    },
    true
  );
} else {
  console.log("Open q08-custom-dropdown/index.html in a browser to test the custom dropdown.");
}
