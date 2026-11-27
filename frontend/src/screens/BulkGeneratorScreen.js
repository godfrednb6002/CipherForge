import React, { useState } from "react";
import GenButn from "../Components/GenButn";
import { API_BASE_URL } from "../config";

export default function BulkGeneratorScreen() {
  const [count, setCount] = useState(10);
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [passwords, setPasswords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/bulk-generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          count: Number(count),
          length: Number(length),
          uppercase,
          lowercase,
          numbers,
          symbols,
        }),
      });

      if (!response.ok) {
        throw new Error("Bulk generation failed");
      }

      const data = await response.json();
      setPasswords(data.passwords);
    } catch (err) {
      setError("Cannot generate bulk passwords. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const copyAll = async () => {
    if (passwords.length === 0) return;
    const text = passwords.map((p) => p.password).join("\n");
    await navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const downloadCSV = () => {
    if (passwords.length === 0) return;
    let csvContent = "data:text/csv;charset=utf-8,Index,Password,Strength\n";
    passwords.forEach((p, idx) => {
      csvContent += `${idx + 1},"${p.password}",${p.label}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `passwords_batch_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h2>Bulk Generation & Export</h2>
        <p>Instantly generate batches of credentials for staging setups, test suites, or team provisioning.</p>
      </div>

      <form className="glass-card" onSubmit={handleGenerate}>
        <div className="dual-slider-grid">
          <div className="control-group">
            <div className="slider-header">
              <span className="slider-title">Quantity</span>
              <span className="slider-badge">{count} keys</span>
            </div>
            <input
              type="range"
              className="modern-range"
              min="5"
              max="50"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </div>

          <div className="control-group">
            <div className="slider-header">
              <span className="slider-title">Length</span>
              <span className="slider-badge">{length} chars</span>
            </div>
            <input
              type="range"
              className="modern-range"
              min="8"
              max="32"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
          </div>
        </div>

        <div className="modern-toggles-grid compact">
          <label className={`toggle-card ${uppercase ? "active" : ""}`}>
            <span className="toggle-label">Uppercase</span>
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="hidden-checkbox"
            />
          </label>
          <label className={`toggle-card ${lowercase ? "active" : ""}`}>
            <span className="toggle-label">Lowercase</span>
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
              className="hidden-checkbox"
            />
          </label>
          <label className={`toggle-card ${numbers ? "active" : ""}`}>
            <span className="toggle-label">Numbers</span>
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
              className="hidden-checkbox"
            />
          </label>
          <label className={`toggle-card ${symbols ? "active" : ""}`}>
            <span className="toggle-label">Symbols</span>
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
              className="hidden-checkbox"
            />
          </label>
        </div>

        <GenButn label={`Generate ${count} Passwords`} loading={loading} />
      </form>

      {error && <div className="error-banner">{error}</div>}

      {passwords.length > 0 && (
        <div className="glass-card bulk-results-card">
          <div className="bulk-card-header">
            <div>
              <h3>Batch Results</h3>
              <span className="sub-count">{passwords.length} items ready</span>
            </div>
            <div className="btn-group">
              <button type="button" className="ghost-btn" onClick={copyAll}>
                {copiedAll ? "✓ Copied All" : "Copy All"}
              </button>
              <button type="button" className="export-btn" onClick={downloadCSV}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download CSV
              </button>
            </div>
          </div>

          <div className="modern-list">
            {passwords.map((item, idx) => (
              <div key={idx} className="modern-list-item">
                <span className="idx">#{idx + 1}</span>
                <span className="pwd-val">{item.password}</span>
                <span className={`status-pill ${item.label.toLowerCase().replace(/[^a-z]/g, "")}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
