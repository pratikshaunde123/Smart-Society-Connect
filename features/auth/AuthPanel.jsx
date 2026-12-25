import { useState } from "react";

export function AuthPanel({ user, onAuthSuccess, onLogout }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    flatNo: "",
    role: "resident",
    email: "",
    password: "",
  });

  if (user) {
    return (
      <section className="card">
        <h2>Signed in as {user.name}</h2>
        <p>Role: {user.role} | Flat: {user.flatNo || "N/A"}</p>
        <button onClick={onLogout}>Sign out</button>
      </section>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) return;
    onAuthSuccess({
      name: mode === "signup" && form.name.trim() ? form.name.trim() : form.email.split("@")[0],
      flatNo: form.flatNo.trim() || "A-101",
      role: form.role,
      email: form.email.trim(),
    });
  }

  return (
    <section className="auth-form">
      <div className="tabs">
        <button type="button" onClick={() => setMode("login")}>Sign In</button>
        <button type="button" onClick={() => setMode("signup")}>Sign Up</button>
      </div>
      <form onSubmit={handleSubmit}>
        {mode === "signup" && (
          <>
            <input
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Wing / Flat No (e.g. B-402)"
              value={form.flatNo}
              onChange={(e) => setForm({ ...form, flatNo: e.target.value })}
            />
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="resident">Resident</option>
              <option value="admin">Committee Admin</option>
              <option value="guard">Security Guard</option>
            </select>
          </>
        )}
        <input
          type="email"
          className="glass-input"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          className="glass-input"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit">{mode === "login" ? "Sign In" : "Create Account"}</button>
      </form>
    </section>
  );
}
