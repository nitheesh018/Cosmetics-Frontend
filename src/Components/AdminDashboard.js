import React, { useEffect, useState, useCallback } from "react";
import axiosInstance from "../Services/axiosInstance";
import { useNavigate } from "react-router-dom";
import styles from "./AdminDashboard.css"; // ✅ CSS Module import

const API_BASE = "/products";
const CATEGORY_API = "/categories";
const ITEMS_PER_PAGE = 5;

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    imageUrl: "",
    price: "",
    categoryId: "",
    imageFile: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const fetchProducts = useCallback(() => {
    axiosInstance.get(API_BASE)
      .then((res) => setProducts(res.data))
      .catch(() => showToast("Error fetching products", "error"));
  }, []);

  const fetchCategories = useCallback(() => {
    axiosInstance.get(CATEGORY_API)
      .then((res) => setCategories(res.data))
      .catch(() => showToast("Error fetching categories", "error"));
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  const showToast = (msg, type = "success") => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "imageFile") {
      const file = files[0];
      setForm({
        ...form,
        imageFile: file,
        imageUrl: file ? URL.createObjectURL(file) : "",
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("categoryId", form.categoryId);

    if (form.imageFile) {
      formData.append("imageFile", form.imageFile);
    } else {
      formData.append("imageUrl", form.imageUrl);
    }

    const config = { headers: { "Content-Type": "multipart/form-data" } };
    const endpoint = editingId ? `${API_BASE}/${editingId}` : API_BASE;
    const method = editingId ? axiosInstance.put : axiosInstance.post;

    method(endpoint, formData, config)
      .then(() => {
        fetchProducts();
        resetForm();
        showToast(editingId ? "✅ Product updated!" : "✅ Product added!");
      })
      .catch(() => showToast("❌ Failed to save product", "error"));
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      imageUrl: product.imageUrl,
      price: product.price,
      categoryId: product.category?.id || "",
      imageFile: null,
    });
    setEditingId(product.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axiosInstance.delete(`${API_BASE}/${id}`)
        .then(() => {
          fetchProducts();
          showToast("✅ Product deleted");
        })
        .catch(() => showToast("❌ Delete failed", "error"));
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      imageUrl: "",
      price: "",
      categoryId: "",
      imageFile: null,
    });
    setEditingId(null);
  };

  const filteredProducts = products.filter((prod) =>
    prod.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>🛠 Admin Dashboard</h2>
        <button onClick={() => navigate("/admin/categories")} className={styles.button}>
          ➕ Manage Categories
        </button>
      </div>

      {toast && (
        <div className={`${styles.toast} ${toast.type === "success" ? styles["toast-success"] : styles["toast-error"]}`}>
          {toast.message}
        </div>
      )}

      <input
        type="text"
        placeholder="🔍 Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchInput}
      />

      <form onSubmit={handleSubmit} className={styles.productForm}>
        <input type="text" name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
        <input type="text" name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} required />

        <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <input type="file" name="imageFile" accept="image/*" onChange={handleChange} />
        <input type="text" name="imageUrl" placeholder="Or paste image URL" value={form.imageUrl} onChange={handleChange} />

        {form.imageUrl && (
          <img
            src={form.imageUrl}
            alt=""
            loading="lazy"
            className={styles.imagePreview}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/images/placeholder.jpg";
            }}
          />
        )}

        <div className={styles.flexButtons}>
          <button type="submit" className={styles.button}>
            {editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className={styles.button}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Product Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedProducts.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.name}</td>
              <td>₹{prod.price}</td>
              <td>{prod.category?.name || "N/A"}</td>
              <td className={styles.imageCell}>
                {prod.imageUrl ? (
                  <img
                    src={prod.imageUrl}
                    alt=""
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/images/placeholder.jpg";
                    }}
                  />
                ) : (
                  <div />
                )}
              </td>
              <td>
                <div className={styles.actions}>
                  <button className={styles.button} onClick={() => handleEdit(prod)}>✏️ Edit</button>
                  <button className={styles.button} onClick={() => handleDelete(prod.id)}>🗑 Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className={styles.pagination}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`${styles.pageButton} ${currentPage === page ? styles.pageButtonActive : ""}`}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
