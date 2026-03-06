const express = require("express");
const Order = require("../models/Order");  
const Cart = require("../models/carts");
const auth = require("../middleware/auth");

const router = express.Router();

// Create order
router.post("/", auth, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

  const totalPrice = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const order = new Order({
    user: req.user.id,
    items: cart.items,
    totalPrice
  });

  await order.save();
  await Cart.findOneAndDelete({ user: req.user.id });

  res.json(order);
});

// Get user orders
router.get("/", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("items.product");
  res.json(orders);
});

module.exports = router;


/*const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/carts");
const auth = require("../middleware/auth");


const router = express.Router();

// Create order
router.post("/", auth, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

  const totalPrice = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const order = new Order({
    user: req.user.id,
    items: cart.items,
    totalPrice
  });

  await order.save();
  await Cart.findOneAndDelete({ user: req.user.id });

  res.json(order);
});

// Get user orders
router.get("/", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("items.product");
  res.json(orders);
});

module.exports = router;

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: Number
    }
  ],
  totalPrice: Number,
  status: {
    type: String,
    enum: ["pending", "paid", "shipped", "delivered", "cancelled"],
    default: "pending"
  }
});

module.exports = mongoose.model("Order", orderSchema); */   