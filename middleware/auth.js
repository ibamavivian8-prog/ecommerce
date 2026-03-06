const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  // Handle "Bearer <token>" format
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

  try {
    const verified = jwt.verify(token, "secretkey"); // must match login secret
    req.user = verified; // now req.user.id is available
    next();
  } catch (err) {
    return res.status(400).json({ message: "Invalid token." });
  }
};