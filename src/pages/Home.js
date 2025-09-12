// src/pages/Home.js
import React, { useEffect, useState } from "react";
import api from "../utils/api";
import MessList from "../components/MessList";
import FilterBar from "../components/FilterBar";
import Loading from "../components/Loading";
import "./Home.css";

function Home() {
  const [messes, setMesses] = useState([]);
  const [filters, setFilters] = useState({ location: "", minPrice: "" });
  const [loading, setLoading] = useState(false);

  const fetchMesses = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      const res = await api.get("/messes", { params });
      setMesses(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMesses();
  }, [filters]);

  return (
    <div className="home-page">
      <h1>All Messes</h1>
      <FilterBar filters={filters} setFilters={setFilters} />
      {loading ? <Loading /> : <MessList messes={messes} />}
    </div>
  );
}

export default Home;
