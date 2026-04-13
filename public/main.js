const products = [
  {
    id: 1,
    name: "Moisture Repair Shampoo",
    price: 14.99,
    shortDescription: "Hydrates dry hair and restores shine.",
    longDescription:
      "A gentle cleansing shampoo that boosts moisture, reduces breakage, and leaves hair soft and refreshed.",
    image: "images/shampoo.jpg",
    rating: 4.6,
    stock: 18
  },
  {
    id: 2,
    name: "Detangling Conditioner",
    price: 12.99,
    shortDescription: "Softens, detangles, and reduces frizz.",
    longDescription:
      "A creamy conditioner that smooths strands, helps with knots, and improves manageability for all hair types.",
    image: "images/conditioner.jpg",
    rating: 4.7,
    stock: 22
  },
  {
    id: 3,
    name: "Growth Scalp Oil",
    price: 10.99,
    shortDescription: "Nourishes scalp and promotes healthy growth.",
    longDescription:
      "A lightweight oil blend designed to soothe dryness and support healthy-looking hair growth when used consistently.",
    image: "images/oil.jpg",
    rating: 4.5,
    stock: 30
  },
  {
    id: 4,
    name: "Leave-In Moisture Spray",
    price: 11.99,
    shortDescription: "Daily hydration and softness.",
    longDescription:
      "A leave-in spray that adds moisture throughout the day, reduces dryness, and helps protect against breakage.",
    image: "images/leavein.jpg",
    rating: 4.4,
    stock: 25
  },
  {
    id: 5,
    name: "Curl Defining Cream",
    price: 13.99,
    shortDescription: "Defines curls and controls frizz.",
    longDescription:
      "A curl cream that enhances definition, reduces frizz, and supports long-lasting style without stiffness.",
    image: "images/curlcream.jpg",
    rating: 4.6,
    stock: 16
  },
  {
    id: 6,
    name: "Strong Hold Edge Control",
    price: 8.99,
    shortDescription: "Smooth edges with long-lasting hold.",
    longDescription:
      "A non-flaking edge control that lays edges cleanly and keeps your look polished for hours.",
    image: "images/edges.jpg",
    rating: 4.3,
    stock: 40
  },
  {
    id: 7,
    name: "Deep Conditioning Mask",
    price: 15.99,
    shortDescription: "Repairs damage and strengthens hair.",
    longDescription:
      "An intensive deep conditioner that helps repair damage, boosts softness, and improves overall hair strength.",
    image: "images/deepconditioner.jpg",
    rating: 4.8,
    stock: 14
  },
  {
    id: 8,
    name: "Scalp Treatment Serum",
    price: 9.99,
    shortDescription: "Helps relieve dryness and itchiness.",
    longDescription:
      "A soothing scalp serum that supports a healthier scalp feel and helps reduce dryness when applied regularly.",
    image: "images/scalp.jpg",
    rating: 4.5,
    stock: 20
  },
  {
    id: 9,
    name: "Heat Protectant Spray",
    price: 11.49,
    shortDescription: "Protects hair from heat styling tools.",
    longDescription:
      "A heat protectant spray that helps shield hair during blow-drying or flat ironing and reduces heat damage risk.",
    image: "images/heat.jpg",
    rating: 4.6,
    stock: 19
  },
  {
    id: 10,
    name: "Repair Hair Mask",
    price: 16.99,
    shortDescription: "Intense repair for weak hair.",
    longDescription:
      "A rich hair mask that targets dryness and weakness, leaving hair softer and stronger with consistent use.",
    image: "images/mask.jpg",
    rating: 4.9,
    stock: 12
  }
];

// -------------------------------
// Helpers (localStorage + auth)
// -------------------------------
function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function setSession(sessionObj) {
  localStorage.setItem("session", JSON.stringify(sessionObj));
}

function getSession() {
  return JSON.parse(localStorage.getItem("session") || "null");
}

function clearSession() {
  localStorage.removeItem("session");
}

function isAdminSession() {
  const s = getSession();
  return s && s.role === "admin";
}

function isUserSession() {
  const s = getSession();
  return s && s.role === "user";
}

// -------------------------------
// Hamburger menu
// -------------------------------
(function setupHamburger() {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
})();

// -------------------------------
// Products page
// -------------------------------
(function renderProductsPage() {
  const list = document.getElementById("product-list");
  if (!list) return;

  list.innerHTML = "";

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="small">${p.shortDescription}</p>
        <p class="price">$${p.price.toFixed(2)}</p>
        <a class="btn-link" href="product.html?id=${p.id}">View Details</a>
      </div>
    `;

    list.appendChild(card);
  });
})();

// -------------------------------
// Product detail page
// -------------------------------
(function renderProductDetailPage() {
  const detail = document.getElementById("product-detail");
  if (!detail) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"), 10);
  const product = products.find((x) => x.id === id);

  if (!product) {
    detail.innerHTML = `<p class="small">Product not found. Return to the Products page.</p>`;
    return;
  }

  detail.innerHTML = `
    <div class="detail">
      <div class="detail-info">
        <h3>${product.name}</h3>
        <p class="small">${product.longDescription}</p>
        <p class="price">Price: $${product.price.toFixed(2)}</p>
        <p class="small">Rating: ${product.rating} ⭐</p>
        <p class="small">In stock: ${product.stock}</p>

        <div class="actions-row">
          <button id="add-to-cart-btn" type="button">Add to Cart</button>
          <button id="review-btn" type="button">Leave a Comment</button>
        </div>

        <div id="detail-message" class="message"></div>
      </div>
    </div>
  `;

  const addBtn = document.getElementById("add-to-cart-btn");
  const reviewBtn = document.getElementById("review-btn");
  const msg = document.getElementById("detail-message");

  if (addBtn) {
    addBtn.addEventListener("click", async () => {
      try {
        const res = await fetch("/cart/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            id: product.id,
            name: product.name,
            price: product.price
          })
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to add item.");
        }

        msg.textContent = "Added to cart!";
        window.location.href = "cart.html";
      } catch (err) {
        console.error("Add to cart error:", err);
        msg.textContent = "Error adding to cart.";
      }
    });
  }

  if (reviewBtn) {
    reviewBtn.addEventListener("click", () => {
      msg.textContent = "Comment submitted.";
    });
  }
})();

// -------------------------------
// Register page
// -------------------------------
(function setupRegister() {
  const form = document.getElementById("register-form");
  if (!form) return;

  const out = document.getElementById("register-message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("reg-username").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;

    if (password !== confirm) {
      out.textContent = "Passwords do not match.";
      return;
    }

    const users = getUsers();

    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      out.textContent = "Username already exists. Please choose another.";
      return;
    }

    users.push({
      username,
      password,
      createdAt: new Date().toLocaleString(),
      orders: ["Curl Defining Cream"]
    });

    saveUsers(users);

    out.textContent = "Account created! You can now login.";
    form.reset();
  });
})();

// -------------------------------
// Login page
// -------------------------------
(function setupLogin() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const out = document.getElementById("login-message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    if (username.toLowerCase() === "admin" && password === "strator") {
      setSession({
        role: "admin",
        username: "admin",
        loginTime: new Date().toLocaleString()
      });
      out.textContent = "Admin login successful! Redirecting to Admin page...";
      setTimeout(() => {
        window.location.href = "admin.html";
      }, 900);
      return;
    }

    const users = getUsers();
    const user = users.find(
      (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
    );

    if (!user) {
      out.textContent = "Invalid login. Please try again.";
      return;
    }

    setSession({
      role: "user",
      username: user.username,
      loginTime: new Date().toLocaleString()
    });

    out.textContent = "Login successful! Redirecting to Profile...";
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 900);
  });
})();

// -------------------------------
// Profile page
// -------------------------------
(function renderProfile() {
  const container = document.getElementById("profile-content");
  if (!container) return;

  const session = getSession();

  if (!session || session.role !== "user") {
    container.innerHTML = `
      <p class="small">You are not logged in. Please login to view your profile.</p>
      <div class="actions-row">
        <button type="button" onclick="window.location.href='login.html'">Go to Login</button>
      </div>
    `;
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) logoutBtn.style.display = "none";
    return;
  }

  const users = getUsers();
  const user = users.find((u) => u.username === session.username);

  container.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h3>Hello, ${session.username}!</h3>
        <p class="small">Last login: ${session.loginTime}</p>
        <p class="small"><b>Past Orders:</b></p>
        <ul class="list">
          ${(user?.orders || ["No orders yet."]).map((o) => `<li>${o}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      clearSession();
      window.location.href = "home.html";
    });
  }
})();

// -------------------------------
// Admin page
// -------------------------------
(function renderAdmin() {
  const adminContent = document.getElementById("admin-content");
  if (!adminContent) return;

  if (!isAdminSession()) {
    adminContent.innerHTML = `
      <p class="small">Access denied. You must login as admin to view this page.</p>
      <div class="actions-row">
        <button type="button" onclick="window.location.href='login.html'">Go to Login</button>
      </div>
    `;
    return;
  }

  const adminProducts = document.getElementById("admin-products");
  if (adminProducts) {
    adminProducts.innerHTML = "";
    products.forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="small">Price: $${p.price.toFixed(2)}</p>
          <p class="small">Stock: ${p.stock}</p>
          <button type="button" onclick="alert('Edit inventory')">Edit</button>
        </div>
      `;
      adminProducts.appendChild(card);
    });
  }

  const adminUsers = document.getElementById("admin-users");
  if (adminUsers) {
    adminUsers.innerHTML = "";
    const users = getUsers();
    const demoUsers = users.length ? users : [{ username: "user", createdAt: "N/A" }];

    demoUsers.forEach((u) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-body">
          <h3>${u.username}</h3>
          <p class="small">Created: ${u.createdAt || "N/A"}</p>
          <button type="button" onclick="alert('Lock/Unlock account')">Lock/Unlock</button>
        </div>
      `;
      adminUsers.appendChild(card);
    });
  }
})();

// -------------------------------
// Cart functions
// -------------------------------
function getCart() {
  fetch("/cart")
    .then((res) => res.json())
    .then((cart) => {
      console.log(cart);
      alert("Cart: " + JSON.stringify(cart));
    })
    .catch((err) => console.error("Error getting cart:", err));
}

function loadCart() {
  fetch("/cart")
    .then((res) => res.json())
    .then((cart) => {
      const list = document.getElementById("cart-list");
      if (!list) return;

      list.innerHTML = "";

      if (cart.length === 0) {
        list.innerHTML = "<li>Your cart is empty.</li>";
        return;
      }

      cart.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - $${item.price}`;
        list.appendChild(li);
      });
    })
    .catch((err) => console.error("Error loading cart:", err));
}

function clearCart() {
  fetch("/cart/clear", {
    method: "POST"
  })
    .then((res) => res.json())
    .then(() => {
      loadCart();
    })
    .catch((err) => console.error("Error clearing cart:", err));
}


(function renderCartPage() {
  const list = document.getElementById("cart-list");
  if (!list) return;
  loadCart();
})();