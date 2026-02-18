import { useEffect, useState } from "react";
import API from "../api";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    API.get("/transactions").then((res) => setTransactions(res.data));
  }, []);

  return (
    <div className="card">
      <h3>Transaction History</h3>
      {transactions.map((t, i) => (
        <p key={i}>
          {t.paidBy} paid ₹{t.amount} for {t.description}
        </p>
      ))}
    </div>
  );
}
