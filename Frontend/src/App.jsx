import { Routes, Route } from "react-router-dom"
import Home from "./screens/Home/Home"
import CreateKitty from "./screens/Create/Create"
import AddExpense from "./screens/Expense/AddExpense"
import ViewBalances from "./screens/ViewExpense/ViewBalances"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<CreateKitty />} />
      <Route path="/expenses" element={<AddExpense />} />
      <Route path="/balances" element={<ViewBalances />} />
    </Routes>
  )
}

export default App
