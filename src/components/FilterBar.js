import React from "react";
import "./FilterBar.css";
function FilterBar({ filters, setFilters }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Location"
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      />
      <input
        type="number"
        placeholder="Min Price"
        value={filters.minPrice}
        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
      />
    </div>
  );
}
export default FilterBar;
