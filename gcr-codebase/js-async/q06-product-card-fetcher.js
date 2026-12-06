// Q6 - E-Commerce Dashboard: Product Card Fetcher

const API_URL = "https://fakestoreapi.com/products";

async function fetchAndDisplayProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const products = await response.json();

    products.forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}`);
      console.log("--------------------------------------------------");
    });

    // Bonus: Dynamically build and append cards when run in a browser DOM
    if (typeof document !== "undefined") {
      const container = document.getElementById("product-grid");
      if (container) {
        container.innerHTML = "";
        products.forEach((product) => {
          const card = document.createElement("article");
          card.className = "product-card";

          const img = document.createElement("img");
          img.src = product.image;
          img.alt = product.title;

          const title = document.createElement("h3");
          title.textContent = product.title;

          const price = document.createElement("p");
          price.className = "price";
          price.textContent = `$${product.price}`;

          card.append(img, title, price);
          container.appendChild(card);
        });
      }
    }
  } catch (error) {
    console.error("Failed to load products. Please try again.", error.message);
    if (typeof document !== "undefined") {
      const container = document.getElementById("product-grid");
      if (container) {
        container.textContent = "Failed to load products. Please try again.";
      }
    }
  }
}

fetchAndDisplayProducts();
