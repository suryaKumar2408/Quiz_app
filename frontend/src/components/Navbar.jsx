import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/authService";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "#222",
        color: "white",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <Link to="/dashboard" style={linkStyle}>Quizzes</Link>
        <Link to="/questions" style={linkStyle}>Questions</Link>
        <Link to="/my-results" style={linkStyle}>My Results</Link>
      </div>

      <div>
        {token ? (
          <>
            <Link to="/profile" style={linkStyle}>Profile</Link>
            <button
              onClick={handleLogout}
              style={{
                marginLeft: "15px",
                background: "#ff5b5b",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "6px 12px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const linkStyle = {
  marginRight: "15px",
  color: "white",
  textDecoration: "none",
};

export default Navbar;
