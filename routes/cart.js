const express = require("express");
const router = express.Router();
const Cart = require("../models/carts");
const Product = require("../models/Product"); // <-- Added this for /fill
const auth = require("../middleware/auth");

// Add to cart (single product)
router.post("/", auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        products: []
      });
    }

    if (!cart.products) {
      cart.products = [];
    }

    const existingItem = cart.products.find(
       item => item.product && item.product.toString() === productId
      /*item => item.product.toString() === productId*/
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    await cart.save();
    res.json(cart);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* Get cart
router.get("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("products.product"); // Populate product details
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}); */

// GET a cart by ID
router.get("/:id", auth, async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.id);
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// Remove item
router.delete("/:productId", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    cart.products = cart.products.filter(
      item => item.product.toString() !== req.params.productId
    );

    await cart.save();
    res.json(cart);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// **New route: fill cart with all products**
router.post("/fill", auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    
    if (!cart) {
      // Fetch all products from database
      const allProducts = await Product.find();

      cart = new Cart({
        user: req.user.id,
        products: allProducts.map(p => ({ product: p._id, quantity: 1 })) // default quantity = 1
      });

      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;






/*const express = require("express");
const router = express.Router();
const Cart = require("../models/carts");
const auth = require("../middleware/auth");

// Add to cart
router.post("/", auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        products: []
      });
    }

    if (!cart.products) {
      cart.products = [];
    }

    const existingItem = cart.products.find(
      item => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    await cart.save();
    res.json(cart);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get cart
router.get("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("products.product");

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Remove item
router.delete("/:productId", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    cart.products = cart.products.filter(
      item => item.product.toString() !== req.params.productId
    );

    await cart.save();
    res.json(cart);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// **New route: fill cart with all products**
router.post("/fill", auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      const allProducts = await Product.find();
      cart = new Cart({
        user: req.user.id,
        products: allProducts.map(p => ({ product: p._id, quantity: 1 }))
      });
      await cart.save();
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;*/