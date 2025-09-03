import React, { useState, useEffect } from "react"
import NavBar from "../../components/Navbar/Navbar"
import { useNavigate } from "react-router-dom"
import "./AddExpense.css"
import axios from "axios"

function AddExpense() {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [paidBy, setPaidBy] = useState("You")
  const [splitType, setSplitType] = useState("equal")
  const [expenses, setExpenses] = useState([])
  const [participants, setParticipants] = useState([])

  const navigate = useNavigate()

  // ✅ Load participants from localStorage
  useEffect(() => {
    const storedParticipants = JSON.parse(localStorage.getItem("participants")) || ["You"]
    setParticipants(storedParticipants)
  }, [])

  // ✅ Load expenses for this kitty
  useEffect(() => {
    const kittyId = localStorage.getItem("kittyId")
    if (!kittyId) return

    const fetchExpenses = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/expenses?kittyId=${kittyId}`)
        setExpenses(res.data)
      } catch (err) {
        console.error("Error fetching expenses:", err)
      }
    }
    fetchExpenses()
  }, [])

  // ✅ Add expense
  const handleAddExpense = async (e) => {
    e.preventDefault()
    try {
      const kittyId = localStorage.getItem("kittyId")
      if (!kittyId) {
        alert("Kitty ID not found ❌")
        return
      }

      const newExpense = {
        title,
        amount: Number(amount),
        paidBy,
        splitType,
        kittyId,
      }

      const res = await axios.post("http://localhost:5000/api/expenses", newExpense)

      setExpenses([...expenses, res.data]) // update UI
      setTitle("")
      setAmount("")
      setPaidBy("You")
      setSplitType("equal")
    } catch (err) {
      console.error("Error adding expense:", err)
    }
  }

  return (
    <>
      <NavBar />
      <div className="expense-container">
        <section className="expense-form-section">
          <h1>Add an Expense</h1>
          <form onSubmit={handleAddExpense} className="expense-form">

            <label>Expense Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <label>Paid By</label>
            <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)}>
              {participants.map((p, i) => (
                <option key={i} value={p}>{p}</option>
              ))}
            </select>

            <label>Split Type</label>
            <select value={splitType} onChange={(e) => setSplitType(e.target.value)}>
              <option value="equal">Equal Split</option>
              <option value="custom">Custom Split</option>
            </select>

            <button type="submit" className="add-expense-btn">
              Add Expense
            </button>
          </form>

          {/* Expense List */}
          <div className="expense-list">
            <h2>Added Expenses</h2>
            {expenses.length === 0 ? (
              <p>No expenses added yet.</p>
            ) : (
              <ul>
                {expenses.map((exp, index) => (
                  <li key={index}>
                    {exp.title} - {exp.amount} ({exp.paidBy})
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            className="view-balances-btn"
            onClick={() => navigate("/balances")}
          >
            View Balances
          </button>
        </section>
      </div>
    </>
  )
}

export default AddExpense
