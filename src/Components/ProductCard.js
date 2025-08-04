// src/Components/ProductCard.js

import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ProductCard.css";

const ProductCard = ({ product, large = false }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const isCSUUser = user?.email?.endsWith("@csu.edu");

  const imageSrc = product.imageUrl?.startsWith("http")
    ? product.imageUrl
    : `http://localhost:8080${product.imageUrl}`;

  const discountedPrice = isCSUUser
    ? (product.price * 0.8).toFixed(2)
    : product.price.toFixed(2);

  const handleAddToCart = (e) => {
    e.stopPropagation();

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const itemToAdd = {
      ...product,
      price: parseFloat(discountedPrice),
      isDiscounted: isCSUUser,
    };

    cart.push(itemToAdd);
    localStorage.setItem("cart", JSON.stringify(cart));

    toast.success("✅ Product added to cart!", {
      position: "top-center",
    });
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      className={`product-card ${large ? "large-card" : ""}`}
      onClick={handleCardClick}
    >
      <img
        src={imageSrc}
        alt={product.name}
        loading="lazy"
        className={`product-image ${large ? "full-card-img" : ""}`}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/images/placeholder.jpg";
        }}
      />

      {!large && (
        <>
          <h4 className="product-title">{product.name}</h4>

          <p className="product-price">
            {isCSUUser ? (
              <>
                <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                  ${product.price.toFixed(2)}
                </span>
                <span style={{ color: "green" }}>${discountedPrice}</span>
              </>
            ) : (
              <>${product.price.toFixed(2)}</>
            )}
          </p>

          <div className="product-card-buttons">
            <button className="product-link" onClick={(e) => e.stopPropagation()}>
              View
            </button>
            <button onClick={handleAddToCart} className="add-to-cart-btn">
              🛒 Add
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductCard;
