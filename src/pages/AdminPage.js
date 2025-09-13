// src/pages/AdminPage.js
import React, { useEffect, useState } from "react";
import api from "../utils/api";
import MessCard from "../components/MessCard";
import Loading from "../components/Loading";
import "./AdminPage.css";

function AdminPage() {
  const [messes, setMesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", location: "", price: "" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  // Fetch all messes
  const fetchMesses = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/messes", { headers: { Authorization: `Bearer ${token}` } });
      setMesses(res.data);
    } catch (err) {
      setError("Failed to fetch messes");
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMesses();
  }, []);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // Add or Edit Mess
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    try {
      if (editId) {
        // Edit
        await api.put(`/messes/${editId}`, formData, { headers: { Authorization: `Bearer ${token}` } });
        setSuccess("Mess updated successfully!");
      } else {
        // Add
        await api.post("/messes", formData, { headers: { Authorization: `Bearer ${token}` } });
        setSuccess("Mess added successfully!");
      }
      setFormData({ name: "", location: "", price: "" });
      setEditId(null);
      setShowForm(false);
      fetchMesses();
    } catch (err) {
      setError(editId ? "Failed to update mess" : "Failed to add mess");
      console.error(err);
    }
  };

  // Delete Mess
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this mess?")) return;
    setError("");
    setSuccess("");
    
    try {
      await api.delete(`/messes/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setSuccess("Mess deleted successfully!");
      fetchMesses();
    } catch (err) {
      setError("Failed to delete mess");
      console.error(err);
    }
  };

  // Edit Mess
  const handleEdit = (mess) => {
    setFormData({ name: mess.name, location: mess.location, price: mess.price });
    setEditId(mess.id);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditId(null);
    setFormData({ name: "", location: "", price: "" });
    setError("");
    setSuccess("");
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-stats">
          <div className="stat-card">
            <h3>{messes.length}</h3>
            <p>Total Messes</p>
          </div>
        </div>
      </div>

      {/* Alert Messages */}
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* Action Button */}
      <div className="action-section">
        <button 
          className="btn-primary" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : editId ? "Edit Mess" : "Add New Mess"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="form-container">
          <div className="form-header">
            <h2>{editId ? "Edit Mess" : "Add New Mess"}</h2>
          </div>
          <form className="mess-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Mess Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter mess name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                placeholder="Enter location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="price">Price (₹)</label>
              <input
                id="price"
                type="number"
                placeholder="Enter price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editId ? "Update Mess" : "Add Mess"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mess List */}
      <div className="mess-section">
        <h2>Manage Messes</h2>
        {loading ? (
          <Loading />
        ) : (
          <div className="mess-grid">
            {messes.length === 0 ? (
              <div className="empty-state">
                <p>No messes found. Add your first mess to get started!</p>
              </div>
            ) : (
              messes.map((mess) => (
                <div key={mess.id} className="admin-mess-card">
                  <div className="mess-card-content">
                    <MessCard mess={mess} />
                  </div>
                  <div className="admin-buttons">
                    <button 
                      className="btn-edit" 
                      onClick={() => handleEdit(mess)}
                      title="Edit mess"
                    >
                      <span>✏️</span>
                      Edit
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(mess.id)}
                      title="Delete mess"
                    >
                      <span>🗑️</span>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;