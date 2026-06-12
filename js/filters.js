document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.querySelector(".product-grid");
  if (!productGrid) return; // Not a catalog page

  const category = document.body.dataset.category;
  if (!category) return;

  // State
  let activeSizes = [];
  let maxPrice = 5000;
  let currentSort = "featured";

  // Elements
  const sizeBtns = document.querySelectorAll(".size-filter-btn");
  const priceSlider = document.getElementById("price-slider");
  const priceMaxLabel = document.getElementById("price-max-label");
  const sortSelect = document.getElementById("sort-select");
  const resultsCount = document.querySelector(".results-count");

  // Get initial products for this category
  const categoryProducts = window.products.filter(p => p.category === category);

  // Initialize
  initFilters();
  applyFilters();

  function initFilters() {
    // Size Filter Click Handler
    sizeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const size = btn.dataset.size;
        if (btn.classList.contains("active")) {
          btn.classList.remove("active");
          activeSizes = activeSizes.filter(s => s !== size);
        } else {
          btn.classList.add("active");
          activeSizes.push(size);
        }
        applyFilters();
      });
    });

    // Price Slider Input Handler
    if (priceSlider) {
      priceSlider.addEventListener("input", (e) => {
        maxPrice = Number(e.target.value);
        if (priceMaxLabel) {
          priceMaxLabel.textContent = `₹${maxPrice}`;
        }
        applyFilters();
      });
    }

    // Sort Dropdown Change Handler
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        applyFilters();
      });
    }

    // Mobile filter accordion/drawer toggle (if applicable)
    const filterToggleBtn = document.querySelector(".filter-toggle-btn");
    const filtersSidebar = document.querySelector(".filters-sidebar");
    if (filterToggleBtn && filtersSidebar) {
      filterToggleBtn.addEventListener("click", () => {
        filtersSidebar.classList.toggle("active");
        filterToggleBtn.textContent = filtersSidebar.classList.contains("active") ? "Hide Filters" : "Show Filters";
      });
    }
  }

  function applyFilters() {
    let filtered = [...categoryProducts];

    // 1. Filter by active sizes (logical AND or OR? Standard e-commerce does logical OR: show if it has ANY of the selected sizes)
    if (activeSizes.length > 0) {
      filtered = filtered.filter(p => {
        return activeSizes.some(size => p.sizes.includes(size));
      });
    }

    // 2. Filter by price slider
    filtered = filtered.filter(p => p.price <= maxPrice);

    // 3. Sort products
    if (currentSort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      // Default: featured/id sorting
      filtered.sort((a, b) => a.id - b.id);
    }

    renderProducts(filtered);
  }

  function renderProducts(items) {
    if (resultsCount) {
      resultsCount.textContent = `Showing ${items.length} of ${categoryProducts.length} products`;
    }

    if (items.length === 0) {
      productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--text-muted);">
          <svg style="width: 48px; height: 48px; margin-bottom: 15px; opacity: 0.5;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <p style="font-size: 1.15rem;">No products match your selected filters.</p>
          <button id="reset-filters-btn" class="btn btn-secondary" style="margin-top: 15px; padding: 10px 20px; font-size: 0.8rem;">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", resetAllFilters);
      }
      return;
    }

    productGrid.innerHTML = items.map((product, index) => {
      // Create rating stars
      const fullStars = Math.floor(product.rating);
      const halfStar = product.rating % 1 >= 0.5 ? 1 : 0;
      const emptyStars = 5 - fullStars - halfStar;
      let starsHtml = "";
      for (let i = 0; i < fullStars; i++) starsHtml += "★";
      if (halfStar) starsHtml += "☆"; // Let's simplify with characters or use svgs. Character is light and clean
      for (let i = 0; i < emptyStars; i++) starsHtml += "☆";

      const sizesHtml = product.sizes.map(s => `<span>${s}</span>`).join("");

      // Delay animation slightly for each item to create a nice stagger effect
      const delay = index * 0.05;

      return `
        <article class="product-card fade-in-up" style="animation-delay: ${delay}s;" id="product-${product.id}">
          <div class="product-card-img-wrapper">
            <a href="product-details.html?id=${product.id}">
              <img class="product-card-img" src="${product.image}" alt="${product.name}" loading="lazy">
            </a>
            <div class="product-card-actions">
              <a href="product-details.html?id=${product.id}" class="product-card-btn" aria-label="View Product details">
                <svg style="width: 18px; height: 18px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
              </a>
              <button onclick="window.addToCart(${product.id}, '${product.sizes[0]}')" class="product-card-btn" aria-label="Add to cart (Default Size ${product.sizes[0]})">
                <svg style="width: 18px; height: 18px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              </button>
            </div>
          </div>
          <div class="product-card-info">
            <h3 class="product-card-title">
              <a href="product-details.html?id=${product.id}">${product.name}</a>
            </h3>
            <div class="product-card-rating" aria-label="Rated ${product.rating} out of 5 stars">
              <span style="color: var(--accent-color);">${starsHtml}</span>
              <span>(${product.reviewsCount})</span>
            </div>
            <div class="product-card-footer">
              <span class="product-card-price">₹${product.price.toFixed(2)}</span>
              <div class="product-card-sizes" aria-label="Available sizes: ${product.sizes.join(', ')}">
                ${sizesHtml}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function resetAllFilters() {
    activeSizes = [];
    maxPrice = 5000;
    currentSort = "featured";

    sizeBtns.forEach(btn => btn.classList.remove("active"));
    if (priceSlider) {
      priceSlider.value = 5000;
    }
    if (priceMaxLabel) {
      priceMaxLabel.textContent = "₹5000";
    }
    if (sortSelect) {
      sortSelect.value = "featured";
    }

    applyFilters();
  }
});
