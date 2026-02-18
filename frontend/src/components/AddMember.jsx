import { useState } from "react";
import API from "../api";

export default function AddMember() {
  const [name, setName] = useState("");

  const addMember = async () => {
    if (!name) return;
    await API.post("/members", { name });
    setName("");
    window.location.reload();
  };

  return (
    <div className="card">
      <h3>Add Member</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={addMember}>Add</button>
    </div>
  );
}
