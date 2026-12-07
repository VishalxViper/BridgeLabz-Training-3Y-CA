// Q4: Theme Switcher Using Attribute Manipulation
if (typeof document !== "undefined") {
  const buttons = document.querySelectorAll("[data-theme-choice]");
  const statusEl = document.getElementById("themeStatus");

  function applyTheme(themeName) {
    // Apply theme class on <body> and store current theme in data-theme attribute
    document.body.setAttribute("class", `theme-${themeName}`);
    document.body.setAttribute("data-theme", themeName);
    statusEl.textContent = `Active Theme: ${document.body.getAttribute("data-theme")}`;
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedTheme = btn.getAttribute("data-theme-choice");
      applyTheme(selectedTheme);
    });
  });

  // Initialize default Light theme via setAttribute
  applyTheme("light");
} else {
  console.log("Open q04-theme-switcher/index.html in a browser to switch themes.");
}
