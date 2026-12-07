// Q2: Live Character Counter with Warning Behavior
if (typeof document !== "undefined") {
  const MAX_CHARS = 100;
  const textarea = document.getElementById("bioTextarea");
  const counterEl = document.getElementById("charCounter");
  const resetBtn = document.getElementById("resetBtn");

  function updateCounter() {
    const remaining = Math.max(0, MAX_CHARS - textarea.value.length);
    counterEl.textContent = `Remaining characters: ${remaining}`;

    counterEl.classList.remove("warning", "danger");
    if (remaining === 0) {
      counterEl.classList.add("danger");
    } else if (remaining <= 20) {
      counterEl.classList.add("warning");
    }
  }

  // Prevent adding characters beyond MAX_CHARS when 0 remain (excluding selection replacement)
  textarea.addEventListener("keydown", (event) => {
    const hasSelection = textarea.selectionStart !== textarea.selectionEnd;
    const isPrintableChar = event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

    if (textarea.value.length >= MAX_CHARS && isPrintableChar && !hasSelection) {
      event.preventDefault();
    }
  });

  // Also clamp pasted or programmatic text if needed
  textarea.addEventListener("input", () => {
    if (textarea.value.length > MAX_CHARS) {
      textarea.value = textarea.value.slice(0, MAX_CHARS);
    }
    updateCounter();
  });

  resetBtn.addEventListener("click", () => {
    textarea.value = "";
    updateCounter();
    textarea.focus();
  });

  updateCounter();
} else {
  console.log("Open q02-live-character-counter/index.html in a browser to test live typing.");
}
