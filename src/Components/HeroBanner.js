// src/Components/HeroBanner.js
import React from "react";
import { motion } from "framer-motion";
import "./HeroBanner.css";

const HeroBanner = () => {
  return (
    <motion.div
      className="hero-banner-full"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/images/model-hero.jpg)`,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="overlay" />

      <motion.div
        className="hero-text-container"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <h1 className="hero-heading">Glow Like Never Before ✨</h1>
        <p className="hero-subtext">
          Discover luxury skincare & makeup crafted to elevate your radiance.
        </p>
        <a href="#products" className="hero-btn">Shop Now</a>
      </motion.div>
    </motion.div>
  );
};

export default HeroBanner;
