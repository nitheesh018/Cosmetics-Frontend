// src/Services/axiosInstance.js
import axios from "axios";

// ✅ Create instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api",
});

// ✅ Add interceptor to attach token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // 🔥 Fetch token correctly
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
