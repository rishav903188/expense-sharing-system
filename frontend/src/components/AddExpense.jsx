import { useEffect, useState } from "react";
import API from "../api";

export default function AddExpense() {
  const [members, setMembers] = useState([]);
  const [paidBy, setPaidBy] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    API.get("/members").then((res) => setMembers(res.data));
  }, []);

  const addExpense = async () => {
    if (!paidBy || !amount) return;

    await API.post("/expenses", {
      paidBy,
      amount,
      description,
    });

    setAmount("");
    setDescription("");
    window.location.reload();
  };

  return (
    <div className="card">
      <h3>Add Expense</h3>

      <select onChange={(e) => setPaidBy(e.target.value)}>
        <option>Select Member</option>
        {members.map((m, i) => (
          <option key={i} value={m}>
            {m}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>
    </div>
  );
}
