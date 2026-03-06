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

const productRouter = require("./routes/productRouter");   // router
app.use("/products", productRouter);

const User = require("./models/User");    // model

/*const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Product = require("./models/Product");

app.use(express.json());

const profileRouter = require("./routes/profile");
app.use("/profiles", profileRouter);
const cartRouter = require("./routes/cart");  
app.use("/carts", cartRouter);

const User = require("./models/User");
const productRouter = require("./routes/productRouter"); */
// Import route files
//const profileRouter = require("./routes/profile");    // user profiles
//const productRouter = require("./routes/products");   // products
// If you add cart/orders later:
// const cartRouter = require("./routes/cart");
// const orderRouter = require("./routes/orders");



const PORT = 5000;

// Connect to MongoDB
mongoose
  .connect("mongodb+srv://ibamavivian3_db_user:1234567890@cluster0.0pi1hnq.mongodb.net/ecommerce")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Home route
app.get("/", (req, res) => {
  res.send("E-commerce backend is running");
});

// Register
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "Email and password required" });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      email,
      password: hashedPassword,
    });

    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "User already exists" });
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

