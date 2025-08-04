import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../Services/axiosInstance"; // ✅ Corrected path
import "./Navbar.css";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const dropdownRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role?.toLowerCase() === "admin";

  useEffect(() => {
    axiosInstance.get("/categories")
      .then((res) => setCategories(res.data))
      .catch(() => console.error("Error fetching categories"));
  }, []);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    window.location.href = "/auth";
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-left">
        <Link to="/" className="nav-logo">🧴 Cosmetic World</Link>
        <Link to="/products" className="nav-link">All Products</Link>
        <Link to="/cart" className="nav-link">🛒 Cart</Link>

        <div className="nav-dropdown" ref={dropdownRef}>
          <span className="nav-link" onClick={() => setShowDropdown(!showDropdown)}>
            Shop by Category ⬇
          </span>
          {showDropdown && (
            <div className="dropdown-content show">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.name.toLowerCase()}`}
                  onClick={() => setShowDropdown(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {isAdmin && (
          <Link to="/admin" className="nav-link" style={{ color: "#d81b60", fontWeight: "bold" }}>
            ⚙️ Admin Panel
          </Link>
        )}
      </div>

      <div className="navbar-right">
        {user && (
          <>
            <span className="user-info">👤 {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
