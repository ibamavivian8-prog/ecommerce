// routes/logout.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const BlacklistedToken = require("../models/BlacklistedToken");

router.post("/", auth, async (req, res) => {
  try {
    const token = req.header("Authorization").replace("Bearer ", "");

    const blacklisted = new BlacklistedToken({ token });
    await blacklisted.save();

    res.json({ message: "Logged out successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;