// Q9 - Multi-JQuery Widgets using jQuery.noConflict()
// jqV1 points to jQuery 2.2.4; jqV2 points to jQuery 3.7.1

// --- Version 1 (jqV1): Carousel Slider Rotation & Active Widget Highlight ---
jqV1(document).ready(function ($) {
  $("#v1Badge").text(`jQuery ${$.fn.jquery}`);

  const $slides = $("#carouselWidget .carousel-slide");
  let activeIndex = 0;

  function showSlide(index) {
    $slides.removeClass("active").eq(index).addClass("active");
  }

  $("#nextSlideBtn").on("click", function () {
    activeIndex = (activeIndex + 1) % $slides.length;
    showSlide(activeIndex);
  });

  // Auto-rotate carousel every 3.5 seconds
  setInterval(function () {
    activeIndex = (activeIndex + 1) % $slides.length;
    showSlide(activeIndex);
  }, 3500);

  // Version 1 highlights whichever widget is clicked as active
  $(".widget-box").on("click", function () {
    $(".widget-box").removeClass("active-widget");
    $(this).addClass("active-widget");
  });
});

// --- Version 2 (jqV2): Notification Modal Popups & Hover Tooltips ---
jqV2(document).ready(function ($) {
  $("#v2Badge").text(`jQuery ${$.fn.jquery}`);

  // 2. Modal popup management
  $("#openModalBtn").on("click", function (event) {
    event.stopPropagation();
    $("#notifModal").css("display", "flex");
  });

  $("#closeModalBtn, #notifModal").on("click", function (event) {
    if (event.target === this) {
      $("#notifModal").hide();
    }
  });

  // 4. Attach dynamic hover tooltips
  const $tooltip = $('<div class="jq-tooltip"></div>').hide().appendTo("body");

  $(".tooltip-target").hover(
    function (event) {
      $tooltip
        .text($(this).data("tip"))
        .css({ left: event.clientX + 12 + "px", top: event.clientY + 12 + "px" })
        .fadeIn(120);
    },
    function () {
      $tooltip.hide();
    }
  );
});
