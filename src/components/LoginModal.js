import React, { useState } from "react";
import { Link } from "react-router-dom";
import { baseURL } from "../api/baseUrl";
import "../styles/loginModal.css";
import axios from "axios";

const LoginModal = ({ isOpen, onClose, setToken, onSuccess }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${baseURL}/api/auth/login`, form);
      const token = res.data.accessToken || res.data.token;
      if(!token) {
        throw new Error("No token received");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("username", res.data.username);
      setToken(token);
      onSuccess && onSuccess();
      onClose && onClose();
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <p style={{ marginTop: "10px" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "blue", textDecoration: "underline" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
