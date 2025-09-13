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
  const [error, setError] = useState("");

  const fetchMesses = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      const res = await api.get("/messes", { params });
      setMesses(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch messes. Please try again.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMesses();
  }, [filters]);

  const clearFilters = () => {
    setFilters({ location: "", minPrice: "" });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Find Your Perfect <span className="highlight">Mess</span>
          </h1>
          <p className="hero-subtitle">
            Discover delicious, affordable meals from trusted mess providers near you
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">{messes.length}+</span>
              <span className="stat-label">Available Messes</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.8★</span>
              <span className="stat-label">Average Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Service</span>
            </div>
          </div>
        </div>
        <div className="hero-illustration">
          <div className="floating-card">
            <span className="food-icon">🍛</span>
            <span className="food-text">Homestyle Meals</span>
          </div>
          <div className="floating-card delay-1">
            <span className="food-icon">🥗</span>
            <span className="food-text">Fresh & Healthy</span>
          </div>
          <div className="floating-card delay-2">
            <span className="food-icon">💰</span>
            <span className="food-text">Budget Friendly</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-header">
          <div className="header-text">
            <h2 className="section-title">Explore Messes</h2>
            <p className="section-subtitle">
              Filter and find the perfect mess that suits your taste and budget
            </p>
          </div>
          {(filters.location || filters.minPrice) && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              <span className="clear-icon">✕</span>
              Clear Filters
            </button>
          )}
        </div>

        <FilterBar filters={filters} setFilters={setFilters} />

        {/* Results Section */}
        <div className="results-section">
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
              <button onClick={fetchMesses} className="retry-btn">
                Try Again
              </button>
            </div>
          )}

          {loading ? (
            <Loading />
          ) : (
            <div className="results-container">
              {messes.length > 0 ? (
                <>
                  <div className="results-header">
                   
                  </div>
                  <MessList messes={messes} />
                </>
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">🔍</div>
                  <h3>No messes found</h3>
                  <p>Try adjusting your filters to find more options</p>
                  <button onClick={clearFilters} className="reset-btn">
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="features-title">Why Choose FoodBuddy?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Home-style Cooking</h3>
              <p>Enjoy authentic, home-cooked meals prepared with love and care</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💸</div>
              <h3>Affordable Prices</h3>
              <p>Quality meals at student-friendly prices that fit your budget</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Trusted Reviews</h3>
              <p>Make informed decisions with genuine reviews from our community</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Easy Booking</h3>
              <p>Simple and quick booking process with instant confirmation</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;