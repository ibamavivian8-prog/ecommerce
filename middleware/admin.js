const User = require("../models/User");

function getUserId(req) {
  return (
    req.user?.id ||
    req.user?._id ||
    req.user?.userId ||
    req.user?.user?.id ||
    req.user?.user?._id
  );
}

async function admin(req, res, next) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const user = await User.findById(userId).select("isAdmin role email");
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    const isAdmin = user.isAdmin === true || user.role === "admin";
    if (!isAdmin) {
      return res.status(403).json({ message: "Admin access required" });
    }

    req.adminUser = user; // optional, handy for audits/logs
    next();
  } catch (err) {
    console.error("ADMIN MIDDLEWARE ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = admin;






/*function admin(req, res, next) {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
}

module.exports = admin; */