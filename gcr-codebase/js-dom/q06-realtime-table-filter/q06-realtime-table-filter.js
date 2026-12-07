// Q6: Real-Time Table Filter Using input Event
if (typeof document !== "undefined") {
  const searchInput = document.getElementById("searchInput");
  const rows = Array.from(document.querySelectorAll("#studentTable tbody tr"));
  const noResultsMsg = document.getElementById("noResultsMsg");

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    rows.forEach((row) => {
      const rowText = row.textContent.toLowerCase();
      const matches = rowText.includes(query);
      row.style.display = matches ? "" : "none";
      if (matches) visibleCount += 1;
    });

    noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
  });
} else {
  console.log("Open q06-realtime-table-filter/index.html in a browser to filter table rows live.");
}
