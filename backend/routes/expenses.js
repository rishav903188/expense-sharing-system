const express = require("express");
const fs = require("fs");
const router = express.Router();

router.post("/", (req, res) => {
  const { paidBy, amount, description } = req.body;
  const data = JSON.parse(fs.readFileSync("data.json"));

  const expense = {
    id: Date.now(),
    paidBy,
    amount: Number(amount),
    description,
  };

  data.expenses.push(expense);
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

  res.json({ message: "Expense added" });
});

router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data.json"));
  res.json(data.expenses);
});

module.exports = router;
