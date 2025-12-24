import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { getToken } from "./auth";

export default function App() {
  const token = getToken();
  const [isLogin, setIsLogin] = useState(true);

  if (token) return <Dashboard />;

  return isLogin ? (
    <Login switchToRegister={() => setIsLogin(false)} />
  ) : (
    <Register switchToLogin={() => setIsLogin(true)} />
  );
}
