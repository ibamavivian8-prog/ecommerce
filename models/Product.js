const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  rating: { type: Number, required: true },
  comment: { type: String }
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  reviews: [reviewSchema],
  averageRating: { type: Number, default: 0 }
});

const Product = mongoose.model("Product", ProductSchema);

module.exports = Product;