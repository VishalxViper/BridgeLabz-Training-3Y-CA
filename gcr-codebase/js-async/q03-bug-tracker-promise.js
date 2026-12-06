// Q3 - Bug Tracker: Callback to Promise Migration

// Original callback-based function kept for reference:
// function fetchBugs(callback) {
//   setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
// }

// Modernized Promise-based function
function getBugs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const simulateApiFailure = Math.random() < 0.35; // Boolean failure toggle

      if (simulateApiFailure) {
        reject(new Error("Bug tracker API failed with HTTP 503 Service Unavailable."));
        return;
      }

      const bugs = [
        { id: 101, title: "UI glitch", severity: "Medium" },
        { id: 102, title: "API timeout", severity: "High" },
        { id: 103, title: "Login failure", severity: "Critical" },
      ];
      resolve(bugs);
    }, 1000);
  });
}

console.log("Fetching open bugs from tracker...");

getBugs()
  .then((bugsList) => {
    console.log("Bugs fetched successfully:");
    console.table(bugsList);
  })
  .catch((error) => {
    console.error("Failed to fetch bugs:", error.message);
  });
