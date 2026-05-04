
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const authHeader = req.header("Authorization");
  const xAuthToken = req.header("x-auth-token");

  const raw = authHeader || xAuthToken;
  if (!raw) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = raw.startsWith("Bearer ") ? raw.slice(7).trim() : raw.trim();

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    req.user = verified; // { id: ... }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token." });
  }
}; 






