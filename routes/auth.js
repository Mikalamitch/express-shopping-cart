const express = require("express");
const router = express.Router();


router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.cookie("user", username, { httpOnly: false });
    res.json({ message: "Login successful", user: username });
  } else {
    res.status(401).json({ message: "Invalid username or password" });
  }
});


router.post("/logout", (req, res) => {
  res.clearCookie("user");
  res.json({ message: "Logged out successfully" });
});

module.exports = router;