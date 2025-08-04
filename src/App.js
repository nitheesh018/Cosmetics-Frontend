// src/App.js
import React, { Suspense, lazy } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./Components/Navbar";
import SearchBar from "./Components/SearchBar";
import ProtectedRoute from "./Components/ProtectedRoute";

// ✅ Lazy-loaded components
const Home = lazy(() => import("./Components/Home"));
const ProductDetail = lazy(() => import("./Components/ProductDetail"));
const Cart = lazy(() => import("./Components/Cart"));
const Checkout = lazy(() => import("./Components/Checkout"));
const AdminDashboard = lazy(() => import("./Components/AdminDashboard"));
const AuthPage = lazy(() => import("./Components/AuthPage"));
const UserManagement = lazy(() => import("./Components/UserManagement"));
const Products = lazy(() => import("./Components/Products"));
const CategoryProducts = lazy(() => import("./Components/CategoryProducts"));
const SearchResults = lazy(() => import("./Components/SearchResults"));
const ManageCategories = lazy(() => import("./Components/ManageCategories"));

// ✅ Wrapper to hide Nav/SearchBar on /auth
const AppWrapper = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === "/auth";

  return (
    <>
      {!isAuthPage && <Navbar />}
      <div style={{ padding: "20px" }}>
        {!isAuthPage && <SearchBar />}

        {/* ✅ Lazy loading fallback */}
        <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />

            {/* User Routes */}
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/product/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
            <Route path="/category/:category" element={<ProtectedRoute><CategoryProducts /></ProtectedRoute>} />
            <Route path="/search" element={<ProtectedRoute><SearchResults /></ProtectedRoute>} />

            {/* Admin-Only Routes */}
            <Route path="/admin" element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute requiredRole="admin">
                <UserManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/categories" element={
              <ProtectedRoute requiredRole="admin">
                <ManageCategories />
              </ProtectedRoute>
            } />
          </Routes>
        </Suspense>
      </div>
    </>
  );
};

// ✅ Main App Component
function App() {
  return (
    <Router>
      <ToastContainer position="top-center" autoClose={3000} />
      <AppWrapper />
    </Router>
  );
}

export default App;
