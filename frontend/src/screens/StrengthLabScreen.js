import React, { useState } from "react";
import StrengthTestBox from "../Components/StrengthTestBox";
import { ShieldIcon } from "../Components/Icons";
import { API_BASE_URL } from "../config";

export default function StrengthLabScreen() {
  const [inputPassword, setInputPassword] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  const analyzePassword = async (pwd) => {
    setInputPassword(pwd);
    if (!pwd) {
      setAnalysis(null);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/strength`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pwd }),
      });

      if (!response.ok) return;
      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      setError("Cannot connect to backend to analyze password.");
    }
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h2>Password Strength Lab</h2>
        <p>Interactive real-time audit for entropy analysis, crack resistance, and weakness detection.</p>
      </div>

      <div className="glass-card">
        <label className="input-label">Type or paste any password to audit</label>
        <div className="input-glow-wrapper">
          <input
            type="text"
            className="modern-text-input"
            value={inputPassword}
            placeholder="Type your password here..."
            onChange={(e) => analyzePassword(e.target.value)}
          />
        </div>

        {error && <div className="error-banner">{error}</div>}

        {analysis ? (
          <div className="analysis-results">
            <StrengthTestBox label={analysis.label} score={analysis.score} />

            <div className="metrics-grid">
              <div className="metric-card">
                <span className="metric-title">Length</span>
                <span className="metric-val">{analysis.length} <small>chars</small></span>
              </div>
              <div className="metric-card">
                <span className="metric-title">Shannon Entropy</span>
                <span className="metric-val highlight">{analysis.entropy_bits} <small>bits</small></span>
              </div>
              <div className="metric-card full">
                <span className="metric-title">Estimated Brute-Force Crack Time</span>
                <span className="metric-val highlight-glow">{analysis.crack_time_display}</span>
                <span className="metric-sub">Assuming 10 billion attempts/sec on high-end hardware</span>
              </div>
            </div>

            <div className="checklist-badges">
              <span className={`chip ${analysis.has_uppercase ? "chip-ok" : "chip-bad"}`}>
                {analysis.has_uppercase ? "✓" : "✗"} Uppercase (A-Z)
              </span>
              <span className={`chip ${analysis.has_lowercase ? "chip-ok" : "chip-bad"}`}>
                {analysis.has_lowercase ? "✓" : "✗"} Lowercase (a-z)
              </span>
              <span className={`chip ${analysis.has_numbers ? "chip-ok" : "chip-bad"}`}>
                {analysis.has_numbers ? "✓" : "✗"} Numbers (0-9)
              </span>
              <span className={`chip ${analysis.has_symbols ? "chip-ok" : "chip-bad"}`}>
                {analysis.has_symbols ? "✓" : "✗"} Symbols (!@#$)
              </span>
            </div>

            <div className="recommendations-box">
              <h4>Security Recommendations</h4>
              <ul>
                {analysis.suggestions.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <ShieldIcon size={40} className="empty-svg" />
            </div>
            <p>Start typing above to see live entropy, crack time, and weakness telemetry.</p>
          </div>
        )}
      </div>
    </div>
  );
}
