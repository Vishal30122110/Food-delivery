const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/auth/register", async (req, res) => {
  const r = await axios.post("http://localhost:5001/register", req.body);
  res.json(r.data);
});

router.post("/auth/login", async (req, res) => {
  const r = await axios.post("http://localhost:5001/login", req.body);
  res.json(r.data);
});

router.post("/orders", async (req, res) => {
  const r = await axios.post("http://localhost:5002/create", req.body);
  res.json(r.data);
});

router.post("/payments", async (req, res) => {
  const r = await axios.post("http://localhost:5003/pay", req.body);
  res.json(r.data);
});

module.exports = router;
