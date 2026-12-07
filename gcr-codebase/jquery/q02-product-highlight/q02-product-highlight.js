// Q2 - Product Highlight
$(document).ready(function () {
  // 4. Attribute selector [data-discount] applies distinct styling to discounted items
  $(".product-card[data-discount]").css({
    "border-left": "5px solid #16a34a",
    "box-shadow": "0 4px 12px rgba(22, 163, 74, 0.14)"
  });

  // 1 & 5. Click on product highlights background and alerts if out of stock
  $(".product-card").on("click", function () {
    $(this).toggleClass("highlighted");

    if ($(this).data("stock") === "out-of-stock") {
      const title = $(this).find("h2").text();
      alert(`Notice: "${title}" is currently out of stock!`);
    }
  });

  // 2. Hover over product reveals additional details
  $(".product-card").hover(
    function () {
      $(this).find(".extra-details").stop(true, true).slideDown(160);
    },
    function () {
      $(this).find(".extra-details").stop(true, true).slideUp(160);
    }
  );

  // 3. Clicking Favorite icon toggles "selected" class without triggering card click alert
  $(".fav-btn").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
    const isFav = $(this).hasClass("selected");
    $(this).html(isFav ? "&#9829; Favorited" : "&#9825; Favorite");
  });
});
