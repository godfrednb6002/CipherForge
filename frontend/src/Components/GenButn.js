import React from "react";

export default function GenButn({ label = "Generate Password", loading = false }) {
  return (
    <button type="submit" className="modern-primary-btn" disabled={loading}>
      <span>{loading ? "Generating..." : label}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-arrow">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    </button>
  );
}
