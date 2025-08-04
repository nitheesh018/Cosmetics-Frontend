import React, { useState } from "react";
import axios from "axios";
import "./Register.css"; // ✅ Import the CSS

const Register = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/auth/register", user);
      setMessage("✅ Registered successfully! You can now log in.");
    } catch (err) {
      setMessage("❌ Registration failed. Try another email.");
    }
  };

  return (
    <div className="register-container">
      <h2>Signup</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
      <p className="register-message">{message}</p>
    </div>
  );
};

export default Register;