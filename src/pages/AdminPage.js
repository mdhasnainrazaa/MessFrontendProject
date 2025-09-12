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

  const token = localStorage.getItem("token");

  // Fetch all messes
  const fetchMesses = async () => {
    setLoading(true);
    try {
      const res = await api.get("/messes", { headers: { Authorization: `Bearer ${token}` } });
      setMesses(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMesses();
  }, []);

  // Add or Edit Mess
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        // Edit
        await api.put(`/messes/${editId}`, formData, { headers: { Authorization: `Bearer ${token}` } });
      } else {
        // Add
        await api.post("/messes", formData, { headers: { Authorization: `Bearer ${token}` } });
      }
      setFormData({ name: "", location: "", price: "" });
      setEditId(null);
      setShowForm(false);
      fetchMesses();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Mess
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this mess?")) return;
    try {
      await api.delete(`/messes/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchMesses();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit Mess
  const handleEdit = (mess) => {
    setFormData({ name: mess.name, location: mess.location, price: mess.price });
    setEditId(mess.id);
    setShowForm(true);
  };

  // Admin Stats

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <div className="admin-stats">
        <p>Total Messes: {messes.length}</p>
      </div>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : editId ? "Edit Mess" : "Add New Mess"}
      </button>

      {showForm && (
        <form className="mess-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
          <button type="submit">{editId ? "Update" : "Add"}</button>
        </form>
      )}

      {loading ? (
        <Loading />
      ) : (
        <div className="mess-list">
          {messes.map((mess) => (
            <div key={mess.id} className="admin-mess-card">
              <MessCard mess={mess} />
              <div className="admin-buttons">
                <button onClick={() => handleEdit(mess)}>Edit</button>
                <button onClick={() => handleDelete(mess.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
