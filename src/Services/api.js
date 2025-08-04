// src/Services/api.js
import axiosInstance from "./axiosInstance";

// ✅ Public and secured API calls

// Get all products (public)
export const getAllProducts = () => axiosInstance.get("/products");

// Get product by ID (public)
export const getProductById = (id) => axiosInstance.get(`/products/${id}`);

// Search by keyword (public)
export const searchProducts = (keyword) => axiosInstance.get(`/products/search/${keyword}`);

// Add a new product (secured for admin)
export const addProduct = (formData) => axiosInstance.post("/products", formData);

// Delete a product (secured)
export const deleteProduct = (id) => axiosInstance.delete(`/products/${id}`);

// Update product (secured)
export const updateProduct = (id, formData) =>
  axiosInstance.put(`/products/${id}`, formData);
