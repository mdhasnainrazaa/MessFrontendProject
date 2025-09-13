import React from "react";
import "./FilterBar.css";

function FilterBar({ filters, setFilters }) {
  const handleLocationChange = (e) => {
    setFilters({ ...filters, location: e.target.value });
  };

  const handleMinPriceChange = (e) => {
    const value = e.target.value;
    setFilters({ ...filters, minPrice: value === '' ? '' : Number(value) });
  };


  const handleClearFilters = () => {
    setFilters({
      location: '',
      minPrice: ''
    });
  };

  return (
    <div className="filter-container">
      <div className="filter-bar">
        <div className="filter-group">
          <label htmlFor="location" className="filter-label">
            Location
          </label>
          <div className="input-wrapper">
            <svg 
              className="input-icon" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              id="location"
              type="text"
              placeholder="Enter location..."
              value={filters.location || ''}
              onChange={handleLocationChange}
              className="filter-input"
            />
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="minPrice" className="filter-label">
            Min Price
          </label>
          <div className="input-wrapper">
            <span className="input-icon currency-icon">
              ₹
            </span>
            <input
              id="minPrice"
              type="number"
              placeholder="0"
              value={filters.minPrice || ''}
              onChange={handleMinPriceChange}
              className="filter-input"
              min="0"
            />
          </div>
        </div>

        <div className="filter-actions">
          <button 
            type="button" 
            onClick={handleClearFilters}
            className="clear-btn"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;