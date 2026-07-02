const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/auth");

// ADD EXPENSE
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { amount, category, date } = req.body;

    const expense = new Expense({
      userId: req.userId,   // ✅ FIXED
      amount,
      category,
      date,
    });

    await expense.save();
    res.json(expense);

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// GET ALL EXPENSES
router.get("/", authMiddleware, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.userId }).sort({
      date: -1,
    });
    res.json(expenses);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// DELETE EXPENSE
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ msg: "Expense deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// UPDATE EXPENSE
router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    const { amount, category, date } = req.body;

    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      { amount, category, date },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
