import React from "react";
import NavBar from "../../components/Navbar/Navbar";
import "./ViewBalanses.css"

function ViewBalances() {
  // Dummy data abhi ke liye (baad me backend/data se aayega)
  const balances = [
    { name: "You", balance: -200 },
    { name: "Aman", balance: 150 },
    { name: "Ravi", balance: 50 },
  ];

  return (
    <>
    <NavBar />
    <div className="balances-container">
      <section className="balances-section">
        <h1>Group Balances</h1>
        <div className="balances-list">
          {balances.map((p, i) => (
            <div
              key={i}
              className={`balance-item ${p.balance < 0 ? "negative" : "positive"}`}
            >
              <span className="name">{p.name}</span>
              <span className="amount">
                {p.balance < 0 ? `Owes ₹${Math.abs(p.balance)}` : `Gets ₹${p.balance}`}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}

export default ViewBalances;
