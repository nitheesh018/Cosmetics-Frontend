import React, { useState } from "react";
import axios from "axios";
import "./AuthPage.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AuthPage() {
  const [showLogin, setShowLogin] = useState(true);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({ name: "", email: "", password: "" });

  const handleToggle = () => {
    setShowLogin(!showLogin);
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", loginData);

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("✅ Login successful!");

      // Role-based redirection
      if (user.role?.toLowerCase() === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Login failed:", err);
      toast.error("❌ Invalid email or password.");
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    const trimmedPassword = registerData.password.trim();
    if (!trimmedPassword) {
      toast.error("❌ Password cannot be empty");
      return;
    }

    try {
      const payload = {
        name: registerData.name.trim(),
        email: registerData.email.trim(),
        password: trimmedPassword,
        role: "USER"
      };

      await axios.post("http://localhost:8080/api/auth/register", payload);
      toast.success("✅ Registered successfully! Please log in.");
      setShowLogin(true);
    } catch (err) {
      console.error("Registration failed:", err);
      const msg = err?.response?.data?.error || "❌ Registration failed.";
      toast.error(msg);
    }
  };

  return (
    <div className="auth-page-container">
      {/* ✅ Banner image */}
      <div
        className="auth-banner"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/images/login-banner.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          width: "50%",
          height: "100vh"
        }}
      />

      {/* ✅ Auth Form */}
      <div className="auth-container">
        <div className="auth-toggle">
          <button onClick={handleToggle} className={showLogin ? "active" : ""}>
            Login
          </button>
          <button onClick={handleToggle} className={!showLogin ? "active" : ""}>
            Register
          </button>
        </div>

        {showLogin ? (
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h2>Login</h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={loginData.email}
              onChange={handleLoginChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />
            <button type="submit">Login</button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            <h2>Register</h2>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={registerData.name}
              onChange={handleRegisterChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={registerData.email}
              onChange={handleRegisterChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={registerData.password}
              onChange={handleRegisterChange}
              required
            />
            <button type="submit">Register</button>
          </form>
        )}
      </div>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default AuthPage;
