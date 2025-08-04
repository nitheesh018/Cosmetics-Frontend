// src/Components/ProductDetail.js

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../Services/api";
import axiosInstance from "../Services/axiosInstance";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const user = JSON.parse(localStorage.getItem("user"));
  const isCSUUser = user?.email?.endsWith("@csu.edu");

  useEffect(() => {
    const fetchProductAndReviews = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);

        const reviewRes = await axiosInstance.get(`/reviews/${id}`);
        setReviews(reviewRes.data);
      } catch (err) {
        console.error("Error loading product or reviews", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndReviews();
  }, [id]);

  const fetchReviews = async () => {
    try {
      const res = await axiosInstance.get(`/reviews/${id}`);
      setReviews(res.data);
    } catch (err) {
      console.error("Error loading reviews", err);
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const discountedPrice = isCSUUser
      ? parseFloat((product.price * 0.8).toFixed(2))
      : product.price;

    for (let i = 0; i < quantity; i++) {
      cart.push({
        ...product,
        price: discountedPrice,
        isDiscounted: isCSUUser,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success(`✅ Added ${quantity} item(s) to cart`, {
      position: "top-center",
    });
  };

  const handleReviewSubmit = async () => {
    if (!rating || !comment) {
      toast.error("❌ Please select rating and enter a comment.");
      return;
    }

    try {
      await axiosInstance.post(`/reviews/${id}`, {
        rating,
        comment,
        email: user.email,
      });
      toast.success("✅ Review submitted!");
      setRating(0);
      setComment("");
      fetchReviews(); // Refresh reviews
    } catch (err) {
      console.error("Error submitting review", err);
      toast.error("❌ Failed to submit review.");
    }
  };

  if (loading) return <p>Loading product details...</p>;
  if (!product || !product.id) return <p>❌ Product not found.</p>;

  const imageSrc = product.imageUrl?.startsWith("http")
    ? product.imageUrl
    : `http://localhost:8080${product.imageUrl}`;

  const displayPrice = isCSUUser
    ? (product.price * 0.8).toFixed(2)
    : product.price.toFixed(2);

  const getRatingLabel = (r) => {
    switch (r) {
      case 5: return "Exceptional";
      case 4: return "Great";
      case 3: return "Good";
      case 2: return "Fair";
      case 1: return "Bad";
      default: return "";
    }
  };

  return (
    <div className="product-detail-container">
      <img
        src={imageSrc}
        alt={product.name}
        loading="lazy"
        className="product-detail-image"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/images/placeholder.jpg";
        }}
      />
      <div className="product-detail-info">
        <h2>{product.name}</h2>
        <p className="product-detail-price">
          {isCSUUser ? (
            <>
              <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                ${product.price.toFixed(2)}
              </span>
              <span style={{ color: "green" }}>${displayPrice}</span>
            </>
          ) : (
            <>${product.price.toFixed(2)}</>
          )}
        </p>

        <p className="product-detail-description">{product.description}</p>

        <div style={{ marginTop: "10px", marginBottom: "15px" }}>
          <label><strong>Quantity: </strong></label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
            style={{
              width: "60px",
              padding: "5px",
              marginLeft: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <button className="add-to-cart-button" onClick={handleAddToCart}>
          🛒 Add to Cart
        </button>

        {/* ⭐ Review Section */}
        <div className="product-reviews">
          <h4 style={{ marginTop: "30px" }}>🌟 Customer Reviews</h4>
          {reviews.length === 0 ? (
            <p>No reviews yet.</p>
          ) : (
            <ul>
              {reviews.map((rev, index) => (
                <li key={index}>
                  {"⭐️".repeat(rev.rating)} – {getRatingLabel(rev.rating)}<br />
                  <em>{rev.comment}</em>
                </li>
              ))}
            </ul>
          )}

          {/* Review form */}
          {user && (
            <div style={{ marginTop: "20px" }}>
              <h5>Leave a Review</h5>
              <div>
                <label>Rating: </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(parseInt(e.target.value))}
                  style={{ marginLeft: "10px", padding: "5px" }}
                >
                  <option value="">Select</option>
                  <option value="5">⭐️⭐️⭐️⭐️⭐️</option>
                  <option value="4">⭐️⭐️⭐️⭐️</option>
                  <option value="3">⭐️⭐️⭐️</option>
                  <option value="2">⭐️⭐️</option>
                  <option value="1">⭐️</option>
                </select>
              </div>
              <textarea
                placeholder="Write your comment (e.g., Exceptional, Good)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{
                  marginTop: "10px",
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
              <button
                onClick={handleReviewSubmit}
                style={{
                  marginTop: "10px",
                  padding: "8px 16px",
                  backgroundColor: "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Submit Review
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
