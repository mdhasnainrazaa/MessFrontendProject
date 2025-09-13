import React from "react";
import MessCard from "./MessCard";
import "./MessList.css";

function MessList({ messes, isLoading = false, error = null }) {
  // Loading state
  if (isLoading) {
    return (
      <div className="mess-list-container">
        <div className="mess-list-loading">
          <div className="loading-spinner"></div>
          <p className="loading-text">Finding the best messes for you...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="mess-list-container">
        <div className="mess-list-error">
          <svg 
            className="error-icon" 
            width="48" 
            height="48" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h3 className="error-title">Something went wrong</h3>
          <p className="error-message">{error}</p>
          <button className="retry-btn" onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!messes || messes.length === 0) {
    return (
      <div className="mess-list-container">
        <div className="mess-list-empty">
          <svg 
            className="empty-icon" 
            width="64" 
            height="64" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <h3 className="empty-title">No messes found</h3>
          <p className="empty-message">
            Try adjusting your search filters or check back later for new listings.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mess-list-container">
      <div className="mess-list-header">
        <h2 className="results-title">
          {messes.length} {messes.length === 1 ? 'Mess' : 'Messes'} Found
        </h2>
        <div className="results-meta">
          <span className="results-count">Showing all results</span>
        </div>
      </div>

      <div className="mess-list">
        {messes.map((mess) => (
          <MessCard key={mess.id || mess._id} mess={mess} />
        ))}
      </div>

      {/* Load more section (for future pagination) */}
      {messes.length > 0 && (
        <div className="mess-list-footer">
          <p className="footer-text">
            Showing {messes.length} results
          </p>
        </div>
      )}
    </div>
  );
}

export default MessList;