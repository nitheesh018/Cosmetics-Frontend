import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchProducts } from "../Services/api";
import { toast } from "react-toastify";

const SearchBar = () => {
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // Handle live search on input
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (keyword.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const res = await searchProducts(keyword);
        setSuggestions(res.data || []);
      } catch (error) {
        console.error("Live search failed:", error);
      }
    };

    const timeout = setTimeout(fetchSuggestions, 300); // Debounce
    return () => clearTimeout(timeout);
  }, [keyword]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search?keyword=${encodeURIComponent(keyword)}`);
      if (suggestions.length === 0) {
        toast.info("No matching products found.");
      }
      setShowDropdown(false);
    }
  };

  const handleSuggestionClick = (name) => {
    setKeyword(name);
    navigate(`/search?keyword=${encodeURIComponent(name)}`);
    setShowDropdown(false);
  };

  return (
    <div style={{ position: "relative", marginBottom: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex" }}>
        <input
          type="text"
          placeholder="🔍 Search for skincare, makeup..."
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
            setShowDropdown(true);
          }}
          onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
          style={{
            flex: 1,
            padding: "10px 14px",
            border: "1px solid #ccc",
            borderRadius: "8px 0 0 8px",
            fontSize: "16px",
            outline: "none"
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 14px",
            backgroundColor: "#e91e63",
            color: "white",
            border: "none",
            borderRadius: "0 8px 8px 0",
            cursor: "pointer"
          }}
        >
          Search
        </button>
      </form>

      {/* Live dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <ul
          style={{
            position: "absolute",
            top: "45px",
            left: 0,
            right: 0,
            backgroundColor: "white",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            listStyle: "none",
            padding: "8px 0",
            margin: 0,
            borderRadius: "8px",
            zIndex: 10,
            maxHeight: "200px",
            overflowY: "auto"
          }}
        >
          {suggestions.map((product) => (
            <li
              key={product.id}
              onClick={() => handleSuggestionClick(product.name)}
              style={{
                padding: "10px 16px",
                cursor: "pointer",
                borderBottom: "1px solid #f1f1f1"
              }}
              onMouseDown={(e) => e.preventDefault()}
            >
              {product.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
