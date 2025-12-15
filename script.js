// ================= CONFIG =================
const API_URL = "http://localhost:5000/api/products";

// ================= GLOBAL STATE =================
let cart = [];
const placeholderTexts = ["Clothes", "Electronics", "Home Decor", "Other"];
let placeholderIndex = 0;

// ================= LOAD PRODUCTS FROM API =================
async function loadProducts(search = "", category = "") {
  try {
    let url = API_URL;
    if (search || category) {
      url += `?keyword=${search}&category=${category}`;
    }

    const res = await fetch(url);
    const products = await res.json();

    renderProducts(products);
  } catch (error) {
    console.error("API failed, loading fallback products", error);
    renderProducts(getFallbackProducts());
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");

  if (!searchInput) {
    console.warn("❌ searchInput not found");
    return;
  }

  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.trim().toLowerCase();

    if (value === "deals" || value.includes("deal")) {
      const dealsSection = document.getElementById("deals");
      if (dealsSection) {
        dealsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (value === "price" || value.includes("price")) {
      const priceSection = document.getElementById("price");
      if (priceSection) {
        priceSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ Search scroll JS loaded");

  const input = document.getElementById("searchInput");

  if (!input) {
    console.error("❌ searchInput not found");
    return;
  }

  input.addEventListener("keyup", () => {
    const value = input.value.toLowerCase().trim();
    console.log("Typing:", value);

    if (value.includes("deal")) {
      const deals = document.getElementById("deals");
      deals?.scrollIntoView({ behavior: "smooth" });
    }

    if (value.includes("price")) {
      const price = document.getElementById("price");
      price?.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// ================= RENDER PRODUCTS =================
function renderProducts(products) {
  const grid = document.querySelector(".product-grid");
  if (!grid) return;

  grid.innerHTML = "";

  if (!products.length) {
    grid.innerHTML = "<p>No products found</p>";
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image || product.img || 'https://via.placeholder.com/200'}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button class="add-to-cart">Add to Cart</button>
    `;

    card.querySelector(".add-to-cart")
      .addEventListener("click", () => addToCart(product));

    grid.appendChild(card);
  });
}
    generateProductCards();

function generateProductCards() {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;

    const count = parseInt(productGrid.getAttribute('data-count')) || 64;

    const descriptions = [
        'ZEBRONICS Bro 3.5mm Wired in Ear Earphones',
        'Electronic Space 5 USB 1A Mobile Power Bank',
        'Source Earphone Case Cover Compatible with PT',
        'Stealideal Square Boat Leather Zipper Earphone Pouch',
        'Wireless Bluetooth Headphones with Noise Cancellation',
        'Portable Power Bank 10000mAh Fast Charging',
        'Smartphone Case with Screen Protector',
        'Leather Earphone Pouch with Zipper',
        'Gaming Mouse with RGB Lighting',
        'USB C Hub with Multiple Ports',
        'Wireless Charging Pad for Smartphones',
        'Bluetooth Speaker Waterproof',
        'Fitness Tracker Smartwatch',
        'Laptop Cooling Pad with Fans',
        'HDMI Cable 4K Ultra High Speed',
        'Memory Card 128GB Class 10',
        'Phone Stand Adjustable Aluminum'
    ];

    for (let i = 0; i < count; i++) {
        const description = descriptions[i % descriptions.length];
        const maxPrice = count === 199 ? 199 : 99;
        const currentPrice = Math.floor(Math.random() * maxPrice) + 1;
        const usualPrice = currentPrice + Math.floor(Math.random() * 50) + 10;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <span class="lowest-ever-tag">Lowest Ever</span>
            </div>
            <div class="product-info">
                <i class="fab fa-amazon amazon-icon"></i>
                <p class="product-description">${description}</p>
                <div class="price-details">
                    <span class="current-price">₹${currentPrice}</span>
                    <span class="usual-price">Usually ₹${usualPrice}</span>
                    <span class="user-score">₹${currentPrice} <span>USER STORE</span></span>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    }
}
const products = [
  { title: "ZEBRONICS Bro 3.5mm Wired Earphones", price: 62 },
  { title: "boAt Bassheads 100 Wired Earphones", price: 99 },
  { title: "MI 10000mAh Power Bank", price: 899 },
  { title: "Portronics Konnect USB Cable", price: 179 },
  { title: "Noise Twist Smartwatch", price: 1799 },
  { title: "Realme Buds 2 Wired Earphones", price: 499 },
  { title: "HP Wireless Mouse", price: 699 },
  { title: "Dell Keyboard USB", price: 549 },
  { title: "Sandisk 64GB Pendrive", price: 649 },
  { title: "Samsung 25W Fast Charger", price: 1299 },
  { title: "JBL Go Bluetooth Speaker", price: 2199 },
  { title: "Logitech C270 Webcam", price: 2499 },
  { title: "Boat Airdopes 131", price: 999 },
  { title: "MI 20W Charger", price: 699 },
  { title: "Amazon Basics HDMI Cable", price: 399 },
  { title: "Canon Ink Cartridge", price: 849 },
  { title: "TP-Link WiFi Router", price: 1999 },
  { title: "Syska LED Bulb 9W", price: 199 },
  { title: "Sony Wired Headphones", price: 1299 },
  { title: "Redmi Power Strip", price: 899 },
  { title: "Portronics Bluetooth Receiver", price: 799 },
  { title: "Lapcare Laptop Cooling Pad", price: 1199 },
  { title: "Amazon Basics Backpack", price: 1499 },
  { title: "OnePlus Type-C Cable", price: 499 },
  { title: "Realme Mobile Cover", price: 249 },
  { title: "Spigen Screen Protector", price: 299 },
  { title: "Cosmic Byte Gaming Mouse", price: 999 },
  { title: "HP Laptop Stand", price: 1299 },
  { title: "Zebronics Mechanical Keyboard", price: 2499 },
  { title: "MI Smart Plug", price: 699 }
];

const grid = document.getElementById("cardsGrid");

products.forEach(p => {
  const originalPrice = Math.round(p.price / 0.9); // 10% discount logic

  grid.innerHTML += `
    <div class="deal-card">
      <div class="badge">Lowest Ever</div>

      <div class="store-icon">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg">
      </div>

      <h3 class="product-title">${p.title}</h3>

      <div class="price-row">
        <span class="price">₹${p.price}</span>
        <span class="mrp">Usually ₹${originalPrice}</span>
      </div>

      <div class="store-price">
        ₹${p.price} <span>USER STORE</span>
      </div>
    </div>
  `;
});
document.addEventListener("DOMContentLoaded", () => {

const products = [
  "USB LED Light",
  "Mobile Ring Holder",
  "Screen Cleaning Kit",
  "Type-C OTG Adapter",
  "Phone Stand",
  "Earphone Pouch",
  "Cable Protector",
  "SIM Card Tray Pin",
  "Laptop Camera Cover",
  "Keyboard Cleaning Gel",
  "Car Mobile Holder",
  "Microfiber Cloth",
  "Phone Grip",
  "Charging Cable 1m",
  "Travel Toothbrush",
  "Mini Torch",
  "Earbud Cleaning Pen",
  "Phone Cooling Patch",
  "Sticky Notes Pack",
  "Mini Notebook"
];

const grid = document.getElementById("product-grid");

products.forEach(name => {
  const price = Math.floor(Math.random() * 89) + 10;
  const mrp = price + Math.floor(Math.random() * 20) + 10;

  grid.innerHTML += `
    <div class="product-card">
      <span class="lowest-ever-tag">Lowest Ever</span>

      <h3 class="product-title">${name}</h3>

      <div class="price-details">
        <span class="current-price">₹${price}</span>
        <span class="usual-price">₹${mrp}</span>
      </div>
    </div>
  `;
});

});
const headers = document.querySelectorAll('.accordion-header');

headers.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;

        // Toggle active class
        header.classList.toggle('active');

        // Toggle content height
        if (content.style.maxHeight) {
            content.style.maxHeight = null; // Collapse
            content.style.paddingTop = '0';
            content.style.paddingBottom = '0';
        } else {
            content.style.maxHeight = content.scrollHeight + "px"; // Expand
            content.style.paddingTop = '15px';
            content.style.paddingBottom = '15px';
        }
    });
});


// ================= CART FUNCTIONS =================
function addToCart(product) {
  cart.push(product);
  updateCartUI();
  alert(`${product.name} added to cart 🛒`);
}

function updateCartUI() {
  const cartCountEl = document.getElementById("cartCount");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");

  if (!cartItemsEl || !cartTotalEl) return;

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += Number(item.price) || 0;
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItemsEl.appendChild(li);
  });

  cartTotalEl.textContent = total.toFixed(2);
  if (cartCountEl) cartCountEl.textContent = cart.length;
}

// ================= NAV BUTTONS =================
document.getElementById("home-btn")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("cart-btn")?.addEventListener("click", () => {
  alert(`Cart Items: ${cart.length}`);
});

document.getElementById("login-btn")?.addEventListener("click", () => {
  alert("Login feature coming soon 🚀");
});

document.getElementById("profile-btn")?.addEventListener("click", () => {
  alert("Profile feature coming soon 👤");
});

// ================= CART PANEL TOGGLE =================
document.getElementById("cartBtn")?.addEventListener("click", () => {
  document.getElementById("cartPanel")?.classList.toggle("open");
});

// ================= SEARCH PLACEHOLDER ANIMATION =================
setInterval(() => {
  placeholderIndex = (placeholderIndex + 1) % placeholderTexts.length;
  const searchBox = document.getElementById("searchbox");
  if (searchBox) searchBox.placeholder = placeholderTexts[placeholderIndex];
}, 2000);

// ================= FAQ ACCORDION =================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
      const content = header.nextElementSibling;
      const expanded = header.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".accordion-header").forEach(h => {
        h.setAttribute("aria-expanded", "false");
        h.nextElementSibling.style.maxHeight = "0";
      });

      if (!expanded) {
        header.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
});

// ================= RANDOM DEAL CARDS (DEALS PAGE) =================
function generateDealCards() {
  const productGrid = document.getElementById("product-grid");
  if (!productGrid) return;

  const count = parseInt(productGrid.dataset.count) || 64;

  const descriptions = [
    "ZEBRONICS Wired Earphones",
    "10000mAh Fast Charging Power Bank",
    "Bluetooth Speaker Waterproof",
    "Wireless Headphones",
    "Gaming Mouse RGB",
    "Smartwatch Fitness Tracker"
  ];

  for (let i = 0; i < count; i++) {
    const price = Math.floor(Math.random() * 99) + 1;
    const usual = price + Math.floor(Math.random() * 50) + 10;

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image-container">
        <span class="lowest-ever-tag">Lowest Ever</span>
      </div>
      <div class="product-info">
        <i class="fab fa-amazon amazon-icon"></i>
        <p class="product-description">${descriptions[i % descriptions.length]}</p>
        <div class="price-details">
          <span class="current-price">₹${price}</span>
          <span class="usual-price">₹${usual}</span>
          <span class="user-score">₹${price}<span>USER STORE</span></span>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  }
}

// ================= ENABLE SAVINGS =================
function enableSavings() {
  const btn = document.querySelector(".enable-savings-btn");
  if (!btn) return;

  btn.textContent = "Savings Enabled ✔";
  btn.style.background = "#22c55e";
  btn.style.color = "#fff";
  alert("Savings feature enabled!");
}

// ================= FALLBACK PRODUCTS =================
function getFallbackProducts() {
  return [
    { name: "Stellar Gadget", price: 99, img: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
    { name: "Cosmic Device", price: 149, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
    { name: "Nebula Accessory", price: 79, img: "https://images.unsplash.com/photo-1503602642458-232111445657" },
    { name: "Galactic Tool", price: 199, img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e" }
  ];
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  generateDealCards();
  document.querySelector(".enable-savings-btn")
    ?.addEventListener("click", enableSavings);

  console.log("✅ Clean JS Loaded Successfully");
});
