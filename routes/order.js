const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/carts");
const auth = require("../middleware/auth");

const router = express.Router();

function getUserId(req) {
  return (
    req.user?.id ||
    req.user?._id ||
    req.user?.userId ||
    req.user?.user?.id ||
    req.user?.user?._id
  );
}

router.post("/", auth, async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const cart = await Cart.findOne({ user: userId }).populate("products.product");

    if (!cart || !Array.isArray(cart.products) || cart.products.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const validProducts = cart.products.filter(
      (p) => p?.product?._id && Number.isFinite(p.product.price) && p.quantity >= 1
    );

    if (validProducts.length === 0) {
      return res.status(400).json({ message: "No valid products in cart" });
    }

    const totalPrice = validProducts.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );

    const orderProducts = validProducts.map((p) => ({
      product: p.product._id,
      quantity: p.quantity,
    }));

    const order = await Order.create({
      user: userId,
      products: orderProducts,
      totalPrice,
      // status: "pending", // optional: use if you update your enum; otherwise omit
    });

    await Cart.findOneAndDelete({ user: userId });

    return res.status(201).json(order);
  } catch (err) {
    console.error("ORDER ERROR:", err);
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;









/*const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/carts");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("products.product");

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const validProducts = cart.products.filter(
      p => p.product && p.quantity
    );

    const totalPrice = validProducts.reduce((acc, item) => {
      return acc + item.product.price * item.quantity;
    }, 0);

    const orderProducts = validProducts.map(p => ({
      product: p.product._id,
      quantity: p.quantity
    }));

    const order = new Order({
      user: req.user.id,
      products: orderProducts,
      totalPrice,
      status: "order successful"
    });

    await order.save();

    await Cart.findOneAndDelete({ user: req.user.id });

    res.json(order);

  } catch (err) {
    console.error("ORDER ERROR:", err);
    res.status(500).json({
      message: err.message,
      stack: err.stack
    });
  }
});

module.exports = router; */