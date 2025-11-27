import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#eef2ff"
    }}>
      <div style={{ textAlign: "center" }}>
        <h1>Welcome to Employee Management System</h1>

        <button
          onClick={() => navigate("/employees")}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#7c3aed",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Home;
