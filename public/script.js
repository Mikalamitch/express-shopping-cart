function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  fetch("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
    })
    .catch(err => console.error("Login error:", err));
}

function logout() {
  fetch("/auth/logout", {
    method: "POST"
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
    })
    .catch(err => console.error("Logout error:", err));
}

function addToCart(item) {
  fetch("/cart/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(item)
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      displayCart(data.cart);
    })
    .catch(err => console.error("Add to cart error:", err));
}

function getCart() {
  fetch("/cart")
    .then(res => res.json())
    .then(cart => {
      displayCart(cart);
    })
    .catch(err => console.error("Get cart error:", err));
}

function clearCart() {
  fetch("/cart/clear", {
    method: "POST"
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      displayCart([]);
    })
    .catch(err => console.error("Clear cart error:", err));
}

function displayCart(cart) {
  const cartList = document.getElementById("cartList");
  cartList.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
  });
}

