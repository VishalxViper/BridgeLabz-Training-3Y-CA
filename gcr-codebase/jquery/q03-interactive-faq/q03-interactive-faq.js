// Q3 - Interactive FAQ
$(document).ready(function () {
  // 1. Click question to toggle its answer visibility
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").slideToggle(180);
  });

  // 2. Hover changes question text color
  $(".faq-question").hover(
    function () {
      $(this).css("color", "#2563eb");
    },
    function () {
      $(this).css("color", "#0f172a");
    }
  );

  // 3. Double-click any question to collapse all open answers
  $(".faq-question").on("dblclick", function () {
    $(".faq-answer").slideUp(180);
  });

  // 4 & 5. Focus on input inside answer highlights parent question; blur resets background
  $(".answer-input")
    .on("focus", function () {
      $(this).closest(".faq-item").find(".faq-question").addClass("question-focused");
    })
    .on("blur", function () {
      $(this).closest(".faq-item").find(".faq-question").removeClass("question-focused");
    });
});
