import { useState } from "react";
import { api } from "../api";
import "../Components/Auth.css";

export default function Register({ switchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async e => {
    e.preventDefault();
    await api.post("/auth/register", { name, email, password });
    alert("Registration successful! Please login.");
    switchToLogin();
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">Create Account 🍕</h2>
        <p className="auth-subtitle">Join us and order your favorite food</p>

        <form onSubmit={submit}>
          <input
            className="auth-input"
            placeholder="Full name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            className="auth-input"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button className="auth-button" type="submit">
            Register
          </button>
        </form>

        <div className="auth-switch">
          Already have an account?{" "}
          <span onClick={switchToLogin}>Login</span>
        </div>
      </div>
    </div>
  );
}
