import Expense from "../models/Expense.js";

// ✅ Get expenses (optionally by kittyId)
export const getExpenses = async (req, res) => {
  try {
    const { kittyId } = req.query; // frontend se ?kittyId=... aayega
    const query = kittyId ? { kittyId } : {};
    const expenses = await Expense.find(query);
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Add new expense
export const addExpense = async (req, res) => {
  try {
    const { title, amount, paidBy, splitType, kittyId } = req.body;

    if (!kittyId) {
      return res.status(400).json({ error: "kittyId is required" });
    }

    const expense = new Expense({ title, amount, paidBy, splitType, kittyId });
    await expense.save();
    res.status(201).json(expense);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
