import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [debts, setDebts] = useState([]);

  useEffect(() => {
    API.get("/debts").then((res) => setDebts(res.data));
  }, []);

  return (
    <div className="card">
      <h3>Debts</h3>
      {debts.length === 0 && <p>No debts 🎉</p>}
      {debts.map((d, i) => (
        <p key={i} className="red">
          {d.from} owes {d.to} ₹{d.amount}
        </p>
      ))}
    </div>
  );
}
