import React, { useEffect, useState } from "react";
import NavBar from "../../components/Navbar/Navbar";
import axios from "axios";
import "./ViewBalanses.css";

function ViewBalances() {
  const [balances, setBalances] = useState({});
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    const kittyId = localStorage.getItem("kittyId");
    const storedParticipants = JSON.parse(localStorage.getItem("participants")) || [];
    setParticipants(storedParticipants);

    if (!kittyId) return;

    const fetchExpenses = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/expenses?kittyId=${kittyId}`);
        const expenses = res.data;

        // ✅ Init all balances = 0
        const bal = {};
        storedParticipants.forEach((p) => (bal[p] = 0));

        // ✅ Calculate balances from expenses
        expenses.forEach((exp) => {
          const amount = exp.amount;
          const payer = exp.paidBy;
          const split = exp.splitType;

          if (split === "equal") {
            const share = amount / storedParticipants.length;
            storedParticipants.forEach((p) => {
              if (p === payer) {
                bal[p] += amount - share; 
              } else {
                bal[p] -= share; 
              }
            });
          }

          // TODO: custom split ka logic alag handle karna padega
        });

        setBalances(bal);
      } catch (err) {
        console.error("Error fetching expenses:", err);
      }
    };

    fetchExpenses();
  }, []);

  return (
    <>
      <NavBar />
      <div className="balances-container">
        <section className="balances-section">
          <h1>Group Balances</h1>
          <div className="balances-list">
            {participants.map((p, i) => (
              <div
                key={i}
                className={`balance-item ${balances[p] < 0 ? "negative" : "positive"}`}
              >
                <span className="name">{p}</span>
                <span className="amount">
                  {balances[p] < 0
                    ? `Owes ₹${Math.abs(balances[p])}`
                    : `Gets ₹${balances[p] || 0}`}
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
