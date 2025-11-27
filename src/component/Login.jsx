import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (form.username === "admin" && form.password === "admin") {
      navigate("/home");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ 
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f0f0ff"
    }}>
      <div style={{
        width: "350px",
        background: "white",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center" }}>Login</h2>
        
        <input 
          name="username"
          placeholder="Username"
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <input 
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <button 
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            background: "#7c3aed",
            color: "white",
            borderRadius: "8px",
            border: "none"
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
