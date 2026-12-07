// Q5. College Timetable Viewer (Fetch + Dynamic Rendering) -> Port 3005
const TIMETABLE_API = "http://localhost:3005/timetable";
const weekdaySelect = document.getElementById("weekdaySelect");
const resultsContainer = document.getElementById("timetableResults");

async function loadTimetableForDay(day) {
  resultsContainer.innerHTML = '<p class="loading-text">Loading schedule...</p>';

  try {
    const response = await fetch(`${TIMETABLE_API}?day=${encodeURIComponent(day)}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const classes = await response.json();
    resultsContainer.innerHTML = "";

    if (!Array.isArray(classes) || classes.length === 0) {
      resultsContainer.innerHTML = '<p class="status-banner status-warn">No classes today.</p>';
      return;
    }

    classes.forEach((slot) => {
      const card = document.createElement("article");
      card.className = "schedule-card";
      card.innerHTML = `
        <h3>${slot.subject}</h3>
        <p><strong>Faculty:</strong> ${slot.faculty}</p>
        <p><strong>Time:</strong> ${slot.time}</p>
      `;
      resultsContainer.appendChild(card);
    });
  } catch (error) {
    resultsContainer.innerHTML =
      '<p class="status-banner status-error">Failed to fetch timetable from port 3005.</p>';
  }
}

weekdaySelect.addEventListener("change", (event) => {
  loadTimetableForDay(event.target.value);
});

// Load Monday timetable initially
loadTimetableForDay(weekdaySelect.value);
