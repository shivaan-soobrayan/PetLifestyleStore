
const products = [
  // DOG COLLECTION
  {
    id: 1,
    name: "Premium Leather Dog Collar",
    price: 349,
    category: "dog",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Luxury Dog Bed",
    price: 899,
    category: "dog",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Everyday Dog Harness",
    price: 429,
    category: "dog",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    name: "Premium Dog Walking Lead",
    price: 299,
    category: "dog",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    name: "Soft Plush Dog Cushion",
    price: 549,
    category: "dog",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Adjustable Dog Collar",
    price: 229,
    category: "dog",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=700&q=80"
  },

  // CAT COLLECTION
  {
    id: 3,
    name: "Interactive Cat Toy",
    price: 199,
    category: "cat",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Elegant Cat Scratching Post",
    price: 599,
    category: "cat",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Premium Cat Feeding Bowl",
    price: 249,
    category: "cat",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    name: "Luxury Cat Bed",
    price: 499,
    category: "cat",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 13,
    name: "Cat Grooming Brush",
    price: 179,
    category: "cat",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 14,
    name: "Modern Cat Play Tunnel",
    price: 329,
    category: "cat",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80"
  },

  // TRAVEL COLLECTION
  {
    id: 4,
    name: "Modern Pet Travel Carrier",
    price: 749,
    category: "travel",
    petType: "both",
    image: "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Adventure Pet Travel Bag",
    price: 999,
    category: "travel",
    petType: "both",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=80"
  },

  // TOYS COLLECTION
  {
    id: 15,
    name: "Interactive Dog Play Toy",
    price: 189,
    category: "toy",
    petType: "dog",
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 16,
    name: "Premium Cat Play Toy",
    price: 159,
    category: "toy",
    petType: "cat",
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=700&q=80"
  }
];

let cart = JSON.parse(localStorage.getItem("pawora-cart")) || [];

const productGrid = document.getElementById("product-grid");
const categoryFilter = document.getElementById("category-filter");
const sortProducts = document.getElementById("sort-products");
const productSearch = document.getElementById("product-search");

function formatPrice(price) {
  return "R" + price.toFixed(2);
}

// PRODUCT DISPLAY AND FILTERING

function renderProducts() {
  if (!productGrid) return;

  let filtered = [...products];

  const category = categoryFilter?.value || "all";
  const search = productSearch?.value.toLowerCase().trim() || "";
  const sort = sortProducts?.value || "featured";

  if (category === "dog" || category === "cat") {
    filtered = filtered.filter(product =>
      product.petType === category || product.petType === "both"
    );
  } else if (category !== "all") {
    filtered = filtered.filter(product =>
      product.category === category
    );
  }

  if (search) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(search)
    );
  }

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  productGrid.innerHTML = "";

  if (filtered.length === 0) {
    productGrid.innerHTML = "<p>No products found. Try another search.</p>";
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)}</p>
        <button type="button" data-add="${product.id}">
          Add to basket
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

productGrid?.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  addToCart(Number(button.dataset.add));
});

categoryFilter?.addEventListener("change", renderProducts);
sortProducts?.addEventListener("change", renderProducts);
productSearch?.addEventListener("input", renderProducts);

// DOG AND CAT COLLECTION LINKS

document.querySelectorAll('a[href="#dogs"], a[href="#cats"]').forEach(link => {
  link.addEventListener("click", () => {
    const collection = link.getAttribute("href") === "#dogs" ? "dog" : "cat";

    if (categoryFilter) {
      categoryFilter.value = collection;
      renderProducts();
    }
  });
});

// SHOPPING CART

function saveCart() {
  localStorage.setItem("pawora-cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();
  openCart();
}

function changeQuantity(productId, amount) {
  const item = cart.find(product => product.id === productId);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  saveCart();
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  if (cartCount) cartCount.textContent = totalQuantity;
  if (cartTotal) cartTotal.textContent = formatPrice(totalPrice);

  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your basket is empty.</p>";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <h3>${item.name}</h3>
      <p>${formatPrice(item.price)} each</p>
      <div>
        <button type="button" data-minus="${item.id}">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-plus="${item.id}">+</button>
      </div>
      <strong>${formatPrice(item.price * item.quantity)}</strong>
    </div>
  `).join("");
}

document.getElementById("cart-items")?.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");

  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
});

// OPEN AND CLOSE CART

const cartDrawer = document.getElementById("cart-drawer");
const backdrop = document.getElementById("drawer-backdrop");

function openCart() {
  cartDrawer?.classList.add("open");
  backdrop?.classList.add("show");
}

function closeCart() {
  cartDrawer?.classList.remove("open");
  backdrop?.classList.remove("show");
}

document.getElementById("cart-button")?.addEventListener("click", openCart);
document.getElementById("close-cart")?.addEventListener("click", closeCart);
backdrop?.addEventListener("click", closeCart);

// DEMO CHECKOUT

document.getElementById("checkout-button")?.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your basket is empty.");
    return;
  }

  const confirmed = confirm(
    "This is a demonstration checkout. No real payment will be taken. Continue?"
  );

  if (confirmed) {
    alert("Thank you for trying PAWORA! This is a demo order only.");
    cart = [];
    saveCart();
    closeCart();
  }
});

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle?.addEventListener("click", () => {
  navigation?.classList.toggle("open");
});

navigation?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// ACCOUNT POPUP

const accountModal = document.getElementById("account-modal");

document.getElementById("account-button")?.addEventListener("click", () => {
  accountModal?.classList.add("open");
});

document.getElementById("close-account")?.addEventListener("click", () => {
  accountModal?.classList.remove("open");
});

document.getElementById("login-button")?.addEventListener("click", () => {
  alert("Customer accounts are a demonstration feature and are not connected to a real account system.");
});

// SEARCH PANEL

const searchPanel = document.getElementById("search-panel");

document.getElementById("search-toggle")?.addEventListener("click", () => {
  searchPanel?.classList.toggle("open");
});

document.getElementById("search-button")?.addEventListener("click", () => {
  const searchInput = document.getElementById("search-input");

  if (searchInput && productSearch) {
    productSearch.value = searchInput.value;
    renderProducts();
    searchPanel?.classList.remove("open");

    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth"
    });
  }
});

// NEWSLETTER DEMO

document.getElementById("newsletter-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const email = document.getElementById("newsletter-email");

  if (!email?.value.trim()) return;

  alert("Thank you for joining the PAWORA community!");
  event.target.reset();
});

// INITIAL PAGE SETUP

renderProducts();
renderCart();

console.log("PAWORA Store Demo Loaded Successfully");
