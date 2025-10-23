// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const User = require("./models/User");

const app = express();
app.use(bodyParser.json());

// -------------------------
// 1️⃣ MongoDB Connection
// -------------------------
mongoose.connect("mongodb://127.0.0.1:27017/bankDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once("open", () =>
  console.log("✅ Connected to MongoDB: bankDB")
);

// -------------------------
// 2️⃣ Create sample users (if not exist)
// -------------------------
app.post("/createUser", async (req, res) => {
  const { name, balance } = req.body;
  try {
    const user = new User({ name, balance });
    await user.save();
    res.json({ message: "User created successfully", user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// -------------------------
// 3️⃣ View all users
// -------------------------
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// -------------------------
// 4️⃣ Transfer Endpoint
// -------------------------
app.post("/transfer", async (req, res) => {
  const { sender, receiver, amount } = req.body;

  if (!sender || !receiver || !amount || amount <= 0) {
    return res.status(400).json({ error: "Invalid input data" });
  }

  try {
    // Fetch both accounts
    const senderUser = await User.findOne({ name: sender });
    const receiverUser = await User.findOne({ name: receiver });

    // Check if both exist
    if (!senderUser || !receiverUser) {
      return res
        .status(404)
        .json({ error: "Sender or receiver account not found" });
    }

    // Check balance
    if (senderUser.balance < amount) {
      return res.status(400).json({ error: "Insufficient balance" });
    }

    // Logical update sequence
    senderUser.balance -= amount;
    receiverUser.balance += amount;

    // Save sequentially
    await senderUser.save();
    await receiverUser.save();

    res.json({
      message: `₹${amount} transferred from ${sender} to ${receiver}`,
      senderNewBalance: senderUser.balance,
      receiverNewBalance: receiverUser.balance,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// -------------------------
// 5️⃣ Start Server
// -------------------------
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port http://localhost:${PORT}`));
