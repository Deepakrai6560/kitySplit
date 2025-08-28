import React, { useState } from "react"
import NavBar from "../../components/Navbar/Navbar"
import { useNavigate } from "react-router-dom"
import "./AddExpense.css"

function AddExpense() {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [paidBy, setPaidBy] = useState("You")
  const [splitType, setSplitType] = useState("equal")
  const [expenses, setExpenses] = useState([])

  const navigate = useNavigate()

  const handleAddExpense = (e) => {
    e.preventDefault()
    const newExpense = { title, amount: Number(amount), paidBy, splitType }
    setExpenses([...expenses, newExpense])
    setTitle("")
    setAmount("")
    setPaidBy("You")
    setSplitType("equal")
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
            <option value="You">You</option>
            <option value="Friend1">Friend1</option>
            <option value="Friend2">Friend2</option>
            {/* yahan participants list aayegi later */}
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
