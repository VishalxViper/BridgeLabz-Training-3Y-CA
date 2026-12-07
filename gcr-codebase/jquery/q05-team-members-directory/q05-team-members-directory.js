// Q5 - Team Members Directory
$(document).ready(function () {
  // 1. Click a manager -> highlight all direct reports inside that team's list
  $(".manager-header").on("click", function (event) {
    event.stopPropagation();
    const $directReports = $(this).next(".member-list").find(".employee-item");
    $directReports.toggleClass("highlight-report");
  });

  // 2. Hover on an employee -> show contact info using .next()
  $(".employee-item").hover(
    function () {
      $(this).next(".contact-info").stop(true, true).slideDown(150);
    },
    function () {
      $(this).next(".contact-info").stop(true, true).slideUp(150);
    }
  );

  // 3. Click on a department -> change background of direct children using .children()
  $(".department-card").on("click", function () {
    $(this).children("ul.member-list").css("background-color", "#eff6ff");
    $(this).css("background-color", "#f0f9ff");
  });

  // 4. Select a random employee -> highlight sibling employees using .siblings()
  $("#randomSiblingBtn").on("click", function () {
    $(".employee-item").removeClass("highlight-sibling");
    const $allEmployees = $(".employee-item");
    const randomIndex = Math.floor(Math.random() * $allEmployees.length);
    const $chosen = $allEmployees.eq(randomIndex);

    $chosen.siblings(".employee-item").addClass("highlight-sibling");
  });

  // 5. Collapse/expand team using .parent() and .find()
  $(".toggle-team-btn").on("click", function (event) {
    event.stopPropagation();
    $(this).parent().parent().find(".member-list").slideToggle(200);
  });
});
