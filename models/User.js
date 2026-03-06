const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  address: String,
  phone: String,
  date: {
    type: Date,
    default: Date.now  // automatically sets current date/time
  }
});

module.exports = mongoose.model("User", userSchema);