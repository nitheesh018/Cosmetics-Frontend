// src/Components/UserManagement.js

import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:8080/api/users";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // ✅ define fetchUsers inside the effect to avoid dependency warning
    const fetchUsers = () => {
      axios
        .get(API_BASE)
        .then((res) => setUsers(res.data))
        .catch(() => showToast("Error fetching users", "error"));
    };

    fetchUsers();
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .delete(`${API_BASE}/${id}`)
        .then(() => {
          // ✅ re-fetch users after deletion
          axios
            .get(API_BASE)
            .then((res) => setUsers(res.data))
            .catch(() => showToast("Error fetching users", "error"));

          showToast("User deleted successfully");
        })
        .catch(() => showToast("Error deleting user", "error"));
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>👥 User Management</h2>

      {/* ✅ Toast Notification */}
      {toast && (
        <div
          style={{
            padding: "10px",
            marginBottom: "20px",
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

      {/* ✅ User Table */}
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    style={{
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                    }}
                    onClick={() => handleDelete(user.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserManagement;
