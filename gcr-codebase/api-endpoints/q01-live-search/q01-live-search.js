// Q1. Real-Time Live Search (jQuery AJAX) -> Port 3001
$(document).ready(function () {
  const API_BASE = "http://localhost:3001/products";
  let activeRequest = null;

  function renderProducts(products) {
    const $results = $("#searchResults");
    $results.empty();

    if (!Array.isArray(products) || products.length === 0) {
      $results.html('<p class="status-banner status-warn">No products found</p>');
      return;
    }

    products.forEach((product) => {
      $results.append(`
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <h3>${product.name}</h3>
          <p><strong>&#8377;${product.price}</strong></p>
        </article>
      `);
    });
  }

  function fetchProducts(query) {
    if (activeRequest) {
      activeRequest.abort();
    }

    $("#loadingIndicator").show();

    activeRequest = $.ajax({
      url: API_BASE,
      method: "GET",
      data: query ? { q: query } : {},
      success: function (data) {
        renderProducts(data);
      },
      error: function (_xhr, status) {
        if (status !== "abort") {
          $("#searchResults").html(
            '<p class="status-banner status-error">Failed to fetch products. Ensure JSON Server is running on port 3001.</p>'
          );
        }
      },
      complete: function () {
        $("#loadingIndicator").hide();
      }
    });
  }

  // Load initial catalog on page open
  fetchProducts("");

  // Trigger GET /products?q=value as the user types
  $("#searchBox").on("input", function () {
    const keyword = $(this).val().trim();
    fetchProducts(keyword);
  });
});
