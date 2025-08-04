import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchProducts } from "../Services/api";
import ProductCard from "./ProductCard";

const SearchResults = () => {
  const [params] = useSearchParams();
  const keyword = params.get("keyword");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (keyword && keyword.trim()) {
      setLoading(true);
      searchProducts(keyword)
        .then((res) => {
          setResults(res.data || []);
          setError("");
        })
        .catch((err) => {
          console.error("Search failed:", err);
          setError("Something went wrong while searching.");
        })
        .finally(() => setLoading(false));
    }
  }, [keyword]);

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Search Results for "<span style={{ color: "#e91e63" }}>{keyword}</span>"
      </h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>🔄 Loading...</p>
      ) : error ? (
        <p style={{ textAlign: "center", color: "red" }}>{error}</p>
      ) : results.length === 0 ? (
        <p style={{ textAlign: "center" }}>❌ No products found matching your search.</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
