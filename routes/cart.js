const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
  const cart = req.cookies.cart ? JSON.parse(req.cookies.cart) : [];
  res.json(cart);
});


router.post("/add", (req, res) => {
  let cart = req.cookies.cart ? JSON.parse(req.cookies.cart) : [];

  const item = req.body;

  if (!item || !item.name || item.price === undefined) {
    return res.status(400).json({ message: "Invalid item data" });
  }

  cart.push(item);

  res.cookie("cart", JSON.stringify(cart), { httpOnly: false });
  res.json({ message: "Item added", cart });
});


router.post("/clear", (req, res) => {
  res.clearCookie("cart");
  res.json({ message: "Cart cleared" });
});

module.exports = router;