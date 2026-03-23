import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Fill all fields");
      return;
    }

    alert("Register submitted");
  };

  return (
    <form onSubmit={handleRegister} className="bg-white p-6 rounded-lg shadow-md w-80">
      <h2 className="text-xl font-bold mb-4 text-center">Register</h2>

      <label>Name</label>
      <input
        type="text"
        className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <label>Email</label>
      <input
        type="email"
        className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <label>Password</label>
      <input
        type="password"
        className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button className="w-full bg-green-500 text-white p-2 rounded">
        Register
      </button>
    </form>
  );
}