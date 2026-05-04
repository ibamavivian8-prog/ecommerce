const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

app.use(express.json());

const profileRouter = require("./routes/profile");
app.use("/profiles", profileRouter);

const orderRouter = require("./routes/order");
app.use("/orders", orderRouter);

const cartRouter = require("./routes/cart");  
app.use("/carts", cartRouter);

const productRouter = require("./routes/productRouter");   
app.use("/products", productRouter);

const adminRoutes = require("./routes/admin");
app.use("/api/admin", adminRoutes);

const User = require("./models/User");    

const PORT = 5000;

// Connect to MongoDB
mongoose
  .connect("mongodb://ibamavivian3_db_user:1234567890@ac-jv8gwsr-shard-00-00.0pi1hnq.mongodb.net:27017,ac-jv8gwsr-shard-00-01.0pi1hnq.mongodb.net:27017,ac-jv8gwsr-shard-00-02.0pi1hnq.mongodb.net:27017/?ssl=true&replicaSet=atlas-l3znaf-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Home route
app.get("/", (req, res) => {
  res.send("E-commerce backend is running");
});

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email and password required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
    });

    await user.save();

    res.json({ message: "User registered successfully" });

  } catch (err) {
    console.log("REGISTER ERROR:", err);

    if (err.code === 11000) {
      return res.status(400).json({ error: "User already exists" });
    }

    return res.status(500).json({ error: err.message });
  }
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ error: "Wrong password" });

  const token = jwt.sign({ id: user._id }, "secretkey");
  res.json({ token });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});