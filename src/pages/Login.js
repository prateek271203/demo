

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthBg.css";
import Footer from "../components/Footer/Footer";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email && user.password === password) {
      localStorage.setItem("loggedIn", "true");
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-bg">
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="card p-4 shadow-lg" style={{maxWidth: 400, width: '100%', borderRadius: '1rem', background: 'rgba(255,255,255,0.95)'}}>
          <h2 className="mb-4 text-center">Login</h2>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-12">
              <input type="email" className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="col-12">
              <input type="password" className="form-control" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-warning w-100">Login</button>
            </div>
            <div className="col-12 text-center">
              <span>Don't have an account? <a href="/signup" className="text-primary">Sign up</a></span>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
