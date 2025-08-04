// src/Components/Home.js

import React, { useEffect, useState } from "react";
import { getAllProducts } from "../Services/api";
import { Link } from "react-router-dom";
import LatestProductsSlider from "./LatestProductsSlider";
import HeroBanner from "./HeroBanner";
import { motion } from "framer-motion";
import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllProducts()
      .then((response) => {
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        } else {
          setError("Unexpected response format.");
        }
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setError("Failed to load products.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-container">
      <HeroBanner />
      <LatestProductsSlider />

      <motion.h2
        id="products"
        className="home-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        All Products
      </motion.h2>

      {loading ? (
        <p className="status-msg">Loading products...</p>
      ) : error ? (
        <p className="status-msg error">{error}</p>
      ) : products.length === 0 ? (
        <p className="status-msg">No products available.</p>
      ) : (
        <motion.div
          className="product-grid animated-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div
              className="product-card"
              key={product.id}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={
                  product.imageUrl?.startsWith("http")
                    ? product.imageUrl
                    : `http://localhost:8080${product.imageUrl}`
                }
                alt={product.name}
                className="product-image"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/images/placeholder.jpg";
                }}
              />
              <h4 className="product-name">{product.name}</h4>
              <p className="price">${product.price}</p>
              <Link to={`/product/${product.id}`} className="product-link">
                View Details
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      <footer className="home-footer">
        <div className="footer-top">
          <div>
            <h4>  Cosmetic World</h4>
            <p>
              Redefining beauty with premium, cruelty-free, and eco-conscious
              products. Be bold. Be you.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/terms">Terms & Privacy</a></li>
              <li><a href="/faq">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4>Connect With Us</h4>
            <ul className="social-icons">
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          Made with Love @ 2025 | ©  Cosmetic World. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
