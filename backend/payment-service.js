const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/food_app";
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Payment Service connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const paymentSchema = new mongoose.Schema({ amount: Number, status: { type: String, default: "paid" } }, { timestamps: true });
const Payment = mongoose.model("Payment", paymentSchema);

app.post("/pay", async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.json({ message: "Payment Successful", payment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ dbState: mongoose.connection.readyState });
});

app.listen(5003, () => console.log("Payment Service 5003"));
