const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/food_app";
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Order Service connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const orderSchema = new mongoose.Schema({ item: String, price: Number }, { timestamps: true });
const Order = mongoose.model("Order", orderSchema);

app.post("/create", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.json({ message: "Order Created", order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ dbState: mongoose.connection.readyState });
});

app.listen(5002, () => console.log("Order Service 5002"));
