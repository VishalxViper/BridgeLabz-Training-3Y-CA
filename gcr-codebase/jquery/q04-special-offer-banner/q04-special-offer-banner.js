// Q4 - Special Offer Banner
$(document).ready(function () {
  const $banners = $("#manualBanners .offer-banner");

  // 1. Hide specific/all banners
  $("#hideBtn").on("click", function () {
    $banners.hide();
  });

  // 2. Show hidden banners
  $("#showBtn").on("click", function () {
    $banners.show();
  });

  // 3. Slide Up/Down toggle
  $("#slideToggleBtn").on("click", function () {
    $banners.slideToggle(300);
  });

  // 4. Fade Out and Fade In gradually
  $("#fadeOutBtn").on("click", function () {
    $banners.fadeOut(400);
  });

  $("#fadeInBtn").on("click", function () {
    $banners.fadeIn(400);
  });

  // 5. Automatically rotate through spotlight banners every 5 seconds using .fadeOut() / .fadeIn()
  const $slides = $(".rotator-stage .auto-slide");
  let currentSlide = 0;

  setInterval(function () {
    const $current = $slides.eq(currentSlide);
    currentSlide = (currentSlide + 1) % $slides.length;
    const $next = $slides.eq(currentSlide);

    $current.fadeOut(350, function () {
      $next.fadeIn(350);
    });
  }, 5000);
});
