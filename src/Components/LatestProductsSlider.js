// src/Components/LatestProductsSlider.js

import React, { useEffect, useState } from "react";
import { getAllProducts } from "../Services/api";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import ProductCard from "./ProductCard";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "./LatestProductsSlider.css";

const LatestProductsSlider = () => {
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    getAllProducts()
      .then((response) => {
        if (Array.isArray(response.data)) {
          const recent = [...response.data].reverse().slice(0, 6);
          setLatestProducts(recent);
        } else {
          console.error("Invalid response structure.");
        }
      })
      .catch((err) => console.error("Error fetching latest products", err));
  }, []);

  const shouldLoop = latestProducts.length >= 4; // ✅ safer outside JSX

  return (
    <div className="slider-wrapper modern-slider">
      <h2 className="slider-title">✨ Latest Products ✨</h2>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        centeredSlides={true}
        loop={shouldLoop}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        slidesPerView={1.2}
        breakpoints={{
          640: { slidesPerView: 1.2 },
          768: { slidesPerView: 1.6 },
          1024: { slidesPerView: 2.5 },
          1280: { slidesPerView: 3 },
        }}
        className="hero-swiper"
      >
        {latestProducts.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} large />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LatestProductsSlider;
