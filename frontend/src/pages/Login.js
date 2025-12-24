import { useState } from "react";
import { api } from "../api";
import { setToken } from "../auth";
import "../Components/Auth.css";

export default function Login({ switchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async e => {
    e.preventDefault();
    const res = await api.post("/auth/login", { email, password });
    setToken(res.data.token);
    window.location.reload();
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back 🍔</h2>
        <p className="auth-subtitle">Login to continue ordering food</p>

        <form onSubmit={submit}>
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
            Login
          </button>
        </form>

        <div className="auth-switch">
          New user? <span onClick={switchToRegister}>Create account</span>
        </div>
      </div>
    </div>
  );
}
