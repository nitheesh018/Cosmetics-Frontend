// src/Components/ManageCategories.js
import React, { useEffect, useState, useCallback } from "react";
import axiosInstance from "../Services/axiosInstance"; // ✅ Use secure instance with JWT

const CATEGORY_API = "/categories"; // ✅ Relative to baseURL

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);

  const fetchCategories = useCallback(() => {
    axiosInstance
      .get(CATEGORY_API)
      .then((res) => setCategories(res.data))
      .catch(() => showToast("❌ Error fetching categories", "error"));
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (e) => {
    setForm({ ...form, name: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = { name: form.name.trim() };

    const request = editingId
      ? axiosInstance.put(`${CATEGORY_API}/${editingId}`, payload)
      : axiosInstance.post(CATEGORY_API, payload);

    request
      .then(() => {
        fetchCategories();
        setForm({ name: "" });
        setEditingId(null);
        showToast(editingId ? "✅ Category updated" : "✅ Category added");
      })
      .catch(() => showToast("❌ Failed to save category", "error"));
  };

  const handleEdit = (category) => {
    setForm({ name: category.name });
    setEditingId(category.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      axiosInstance
        .delete(`${CATEGORY_API}/${id}`)
        .then(() => {
          fetchCategories();
          showToast("🗑 Category deleted");
        })
        .catch(() => showToast("❌ Failed to delete category", "error"));
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "" });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>📂 Manage Categories</h2>

      {/* Toast */}
      {toast && (
        <div
          style={{
            padding: "10px",
            margin: "15px 0",
            backgroundColor: toast.type === "success" ? "#d4edda" : "#f8d7da",
            color: toast.type === "success" ? "#155724" : "#721c24",
            border: "1px solid",
            borderColor: toast.type === "success" ? "#c3e6cb" : "#f5c6cb",
            borderRadius: "4px",
          }}
        >
          {toast.message}
        </div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{ marginBottom: "20px", display: "flex", gap: "10px" }}
      >
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter category name"
          required
          style={{ padding: "8px", flex: 1 }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          {editingId ? "Update" : "Add"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={cancelEdit}
            style={{ padding: "8px 16px", backgroundColor: "#ccc" }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Table */}
      {categories.length === 0 ? (
        <p>No categories found.</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}</td>
                <td>
                  <button onClick={() => handleEdit(cat)}>✏️ Edit</button>{" "}
                  <button onClick={() => handleDelete(cat.id)}>🗑 Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageCategories;
