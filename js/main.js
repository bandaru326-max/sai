document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeaderScroll();
  initCartDrawer();
  initNewsletter();
  updateCartBadge();
  renderCartDrawerItems();
});

/* ==========================================================================
   Theme Switcher (Dark / Light)
   ========================================================================== */
function initTheme() {
  const themeToggles = document.querySelectorAll(".theme-toggle");
  const currentTheme = localStorage.getItem("theme");

  // Apply saved theme
  if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      let theme = "light";
      if (document.body.classList.contains("dark-theme")) {
        theme = "dark";
      }
      localStorage.setItem("theme", theme);
      showToast(`Switched to ${theme} mode`);
    });
  });
}

/* ==========================================================================
   Header Scroll Effect
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

/* ==========================================================================
   Cart State Management & Side-Drawer
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("threads_cart")) || [];

// Add to cart function
window.addToCart = function(productId, size, quantity = 1) {
  if (!size) {
    showToast("Please select a size first", "warning");
    return;
  }

  // Find product details
  const product = window.products ? window.products.find(p => p.id === productId) : null;
  if (!product) {
    showToast("Product not found", "error");
    return;
  }

  // Check if item with same ID and size exists in cart
  const existingItemIndex = cart.findIndex(item => item.id === productId && item.size === size);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += Number(quantity);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      size: size,
      image: product.image,
      quantity: Number(quantity)
    });
  }

  saveCart();
  updateCartBadge();
  renderCartDrawerItems();
  openCartDrawer();
  showToast(`Added ${product.name} (Size ${size}) to cart`);
};

// Update cart quantity
window.updateCartQty = function(productId, size, change) {
  const itemIndex = cart.findIndex(item => item.id === productId && item.size === size);
  if (itemIndex > -1) {
    cart[itemIndex].quantity += change;
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
    }
    saveCart();
    updateCartBadge();
    renderCartDrawerItems();
    // If we are on the cart page, reload the cart page list
    if (typeof window.renderCartPage === "function") {
      window.renderCartPage();
    }
  }
};

// Remove item from cart
window.removeFromCart = function(productId, size) {
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  saveCart();
  updateCartBadge();
  renderCartDrawerItems();
  showToast("Item removed from cart");
  // If we are on the cart page, reload the cart page list
  if (typeof window.renderCartPage === "function") {
    window.renderCartPage();
  }
};

function saveCart() {
  localStorage.setItem("threads_cart", JSON.stringify(cart));
}

function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-badge");
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  badges.forEach(badge => {
    badge.textContent = totalCount;
    if (totalCount === 0) {
      badge.style.display = "none";
    } else {
      badge.style.display = "flex";
    }
  });
}

function initCartDrawer() {
  const cartButtons = document.querySelectorAll(".cart-toggle-btn");
  const overlay = document.querySelector(".cart-drawer-overlay");
  const closeBtn = document.querySelector(".drawer-close-btn");

  cartButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeCartDrawer();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeCartDrawer);
  }
}

function openCartDrawer() {
  const overlay = document.querySelector(".cart-drawer-overlay");
  if (overlay) overlay.classList.add("active");
}

function closeCartDrawer() {
  const overlay = document.querySelector(".cart-drawer-overlay");
  if (overlay) overlay.classList.remove("active");
}

function renderCartDrawerItems() {
  const itemsWrapper = document.querySelector(".drawer-items-wrapper");
  const subtotalVal = document.querySelector(".drawer-subtotal-val");
  
  if (!itemsWrapper) return;

  if (cart.length === 0) {
    itemsWrapper.innerHTML = `
      <div style="text-align: center; margin-top: 50px; color: var(--text-muted);">
        <p style="font-size: 1.1rem; margin-bottom: 20px;">Your cart is empty</p>
        <a href="mens.html" class="btn btn-secondary" style="padding: 10px 20px; font-size: 0.8rem;">Shop Men's</a>
        <a href="womens.html" class="btn btn-secondary" style="padding: 10px 20px; font-size: 0.8rem; margin-left: 10px;">Shop Women's</a>
      </div>
    `;
    if (subtotalVal) subtotalVal.textContent = "₹0.00";
    return;
  }

  let subtotal = 0;
  itemsWrapper.innerHTML = cart.map(item => {
    const itemSubtotal = item.price * item.quantity;
    subtotal += itemSubtotal;
    return `
      <div class="drawer-item">
        <img class="drawer-item-img" src="${item.image}" alt="${item.name}">
        <div class="drawer-item-info">
          <div>
            <h4 class="drawer-item-name">${item.name}</h4>
            <span class="drawer-item-meta">Size: ${item.size}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 12px; margin-top: 8px;">
            <div class="quantity-picker" style="border-radius: 4px; overflow: hidden; height: 32px; border: 1px solid var(--border-color);">
              <button onclick="window.updateCartQty(${item.id}, '${item.size}', -1)" class="qty-btn" style="width: 28px; height: 100%; font-size: 0.8rem; background-color: var(--bg-offset); cursor: pointer;">-</button>
              <span style="width: 30px; text-align: center; font-weight: 600; font-size: 0.85rem; display: inline-block; line-height: 32px;">${item.quantity}</span>
              <button onclick="window.updateCartQty(${item.id}, '${item.size}', 1)" class="qty-btn" style="width: 28px; height: 100%; font-size: 0.8rem; background-color: var(--bg-offset); cursor: pointer;">+</button>
            </div>
            <span class="drawer-item-price">₹${item.price.toFixed(2)}</span>
          </div>
        </div>
        <button onclick="window.removeFromCart(${item.id}, '${item.size}')" class="drawer-item-remove" aria-label="Remove item" style="cursor: pointer;">
          <svg style="width: 16px; height: 16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
    `;
  }).join("");

  if (subtotalVal) {
    subtotalVal.textContent = `₹${subtotal.toFixed(2)}`;
  }
}

/* ==========================================================================
   Newsletter Signup Simulation
   ========================================================================== */
function initNewsletter() {
  const forms = document.querySelectorAll(".newsletter-form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector(".newsletter-input");
      if (input && input.value.trim()) {
        showToast(`Thank you! Successfully subscribed ${input.value.trim()}`);
        input.value = "";
      }
    });
  });
}

/* ==========================================================================
   Toast Notifications Engine
   ========================================================================== */
window.showToast = function(message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  // Icon based on type
  let icon = `<svg style="width: 18px; height: 18px; color: var(--accent-color);" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
  if (type === "warning") {
    icon = `<svg style="width: 18px; height: 18px; color: #f59e0b;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`;
  } else if (type === "error") {
    icon = `<svg style="width: 18px; height: 18px; color: #ef4444;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
  }

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Fade out and remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s ease reverse forwards";
    setTimeout(() => {
      toast.remove();
      if (container.children.length === 0) {
        container.remove();
      }
    }, 300);
  }, 3000);
};
