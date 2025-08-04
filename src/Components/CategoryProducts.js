// src/Components/CategoryProducts.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAllProducts } from "../Services/api";
import ProductCard from "./ProductCard";

const CategoryProducts = () => {
  const { category } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    getAllProducts().then((res) => {
      const filtered = res.data.filter(
        (product) =>
          product.category?.name?.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
    });
  }, [category]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>{category.charAt(0).toUpperCase() + category.slice(1)} Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryProducts;
