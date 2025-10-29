import React, { useEffect, useState } from "react";
import axios from "axios";

// PENTING: karena request dari browser, pakai localhost (bukan 'backend')
const API = "http://localhost:5000";

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });

  const load = async () => {
    const res = await axios.get(`${API}/users`);
    setUsers(res.data);
  };

  const add = async () => {
    if (!form.name || !form.email) return;
    await axios.post(`${API}/users`, form);
    setForm({ name: "", email: "" });
    load();
  };

  const del = async (id) => {
    await axios.delete(`${API}/users/${id}`);
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>🚀 React + Express + SQLite CRUD</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button onClick={add}>Add</button>
      </div>

      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} ({u.email}) <button onClick={() => del(u.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
