"use client";
import React, { useState } from 'react';

export default function ExpandableText({ children, maxLines = 3, className = "" }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`expandable-text-container ${className}`}>
      <div 
        style={{
          display: expanded ? 'block' : '-webkit-box',
          WebkitLineClamp: expanded ? 'unset' : maxLines,
          WebkitBoxOrient: 'vertical',
          overflow: expanded ? 'visible' : 'hidden',
          textOverflow: 'ellipsis',
          position: 'relative'
        }}
        className="expandable-text-content"
      >
        {children}
        
        {/* Subtle fade effect when collapsed on mobile */}
        {!expanded && (
          <div className="mobile-text-fade-overlay" />
        )}
      </div>
      
      <button 
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="expand-text-toggle-btn btn-more"
        style={{
          padding: '6px 14px',
          fontSize: '0.8rem',
          marginTop: '10px',
          cursor: 'pointer',
          borderRadius: '16px',
          fontWeight: '600'
        }}
      >
        {expanded ? 'Show Less' : 'Read More'}
      </button>
    </div>
  );
}
