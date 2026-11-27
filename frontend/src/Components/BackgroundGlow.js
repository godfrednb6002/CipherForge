import React from "react";
import "../App.css";

export default function BackgroundGlow() {
  return (
    <div className="bg-glow-container" aria-hidden="true">
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
      <div className="glow-orb orb-3"></div>
      <div className="cyber-grid-overlay"></div>
    </div>
  );
}
