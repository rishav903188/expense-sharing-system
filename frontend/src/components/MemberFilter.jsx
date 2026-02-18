import { useEffect, useState } from "react";
import API from "../api";

export default function MemberFilter() {
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState("");
  const [debts, setDebts] = useState([]);

  useEffect(() => {
    API.get("/members").then((res) => setMembers(res.data));
    API.get("/debts").then((res) => setDebts(res.data));
  }, []);

  const filtered = debts.filter(
    (d) => d.from === selected || d.to === selected,
  );

  return (
    <div className="card">
      <h3>Member View</h3>
      <select onChange={(e) => setSelected(e.target.value)}>
        <option>Select Member</option>
        {members.map((m, i) => (
          <option key={i}>{m}</option>
        ))}
      </select>

      {filtered.map((d, i) => (
        <p key={i}>
          {d.from} owes {d.to} ₹{d.amount}
        </p>
      ))}
    </div>
  );
}
