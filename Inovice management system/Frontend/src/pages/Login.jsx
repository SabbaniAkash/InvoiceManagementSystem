import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await api.post("/api/auth/login", { email, password });
    localStorage.setItem("userId", res.data.userId);
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2 className="auth-title">Invoice Management System</h2>

        <label>Email</label>
        <input onChange={(e) => setEmail(e.target.value)} />

        <label>Password</label>
        <input type="password" onChange={(e) => setPassword(e.target.value)} />

        <button className="btn-primary" onClick={handleLogin}>
          Login
        </button>

        <p style={{ textAlign: "center", marginTop: 12 }}>
          Don&apos;t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
