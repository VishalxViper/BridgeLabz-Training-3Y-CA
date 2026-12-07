// Q7 - Search Courses
$(document).ready(function () {
  const $courses = $("#courseList .course-item");
  const totalCourses = $courses.length;

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function filterCourses() {
    const query = $("#courseSearchInput").val().trim();
    const lowerQuery = query.toLowerCase();
    let matchedCount = 0;

    $courses.each(function () {
      const originalTitle = $(this).data("title");

      if (!query) {
        $(this).text(originalTitle).show();
        matchedCount += 1;
        return;
      }

      if (originalTitle.toLowerCase().includes(lowerQuery)) {
        // 2. Highlight matched substring using .css()
        const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
        const highlightedHtml = originalTitle.replace(
          regex,
          '<span class="matched-snippet">$1</span>'
        );
        $(this).html(highlightedHtml).show();
        $(this).find(".matched-snippet").css({
          "background-color": "#fef08a",
          "font-weight": "700",
          "padding": "0 2px",
          "border-radius": "3px"
        });
        matchedCount += 1;
      } else {
        // 3. Hide courses that do not match search
        $(this).hide();
      }
    });

    // 4. Update matched count dynamically
    $("#matchCount").text(`Showing ${matchedCount} of ${totalCourses} courses`);
  }

  // 1. Filter in real time using .keyup()
  $("#courseSearchInput").on("keyup", filterCourses);

  // 5. Clear search resets list to show all courses
  $("#clearSearchBtn").on("click", function () {
    $("#courseSearchInput").val("");
    filterCourses();
    $("#courseSearchInput").focus();
  });
});
