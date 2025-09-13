import React from 'react';
import './MessCard.css';

function MessCard({ mess }) {
  return (
    <div className="mess-card">
      <div className="mess-card-header">
        <div className="mess-card-image">
          <div className="mess-image-placeholder">
            <svg 
              className="placeholder-icon" 
              width="32" 
              height="32" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9,22 9,12 15,12 15,22" />
            </svg>
          </div>
        </div>
        <div className="mess-card-badge">
          <span className="badge-text">Available</span>
        </div>
      </div>

      <div className="mess-card-content">
        <h3 className="mess-card-title">{mess.name}</h3>
        
        <div className="mess-card-location">
          <svg 
            className="location-icon" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{mess.location}</span>
        </div>

        <div className="mess-card-details">
          <div className="detail-item">
            <svg 
              className="detail-icon" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>{mess.capacity || 'N/A'} people</span>
          </div>
          
          <div className="detail-item">
            <svg 
              className="detail-icon" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span>{mess.type || 'Mixed'}</span>
          </div>
        </div>

        <div className="mess-card-footer">
          <div className="mess-card-price">
            <span className="price-label">From</span>
            <span className="price-amount">₹{mess.price}</span>
            <span className="price-period">/month</span>
          </div>
          
          <div className="mess-card-actions">
           
          </div>
        </div>
      </div>
    </div>
  );
}

export default MessCard;