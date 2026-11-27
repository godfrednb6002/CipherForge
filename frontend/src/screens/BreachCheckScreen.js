import React, { useState } from "react";
import GenButn from "../Components/GenButn";
import { LockIcon, ShieldCheckIcon, AlertTriangleIcon } from "../Components/Icons";
import { API_BASE_URL } from "../config";

export default function BreachCheckScreen() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!password) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/breach-check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        throw new Error("Breach check failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Failed to query breach database. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h2>Data Breach Scanner</h2>
        <p>Verify if a credential has been leaked in known data dumps using <strong>Zero-Knowledge k-Anonymity</strong>.</p>
      </div>

      <form className="glass-card" onSubmit={handleCheck}>
        <label className="input-label">Password to verify</label>
        <div className="input-glow-wrapper">
          <input
            type="password"
            className="modern-text-input"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="privacy-badge">
          <div className="privacy-badge-icon">
            <LockIcon size={18} />
          </div>
          <div className="privacy-badge-text">
            <strong>Privacy Protected:</strong> We calculate a SHA-1 hash and send only the first 5 characters. Your raw password never leaves your browser or backend.
          </div>
        </div>

        <GenButn label="Scan Breach Repositories" loading={loading} />

        {error && <div className="error-banner mt-3">{error}</div>}

        {result && (
          <div className={`breach-alert-card ${result.is_compromised ? "danger" : "safe"}`}>
            <div className="breach-card-icon">
              {result.is_compromised ? (
                <AlertTriangleIcon size={28} className="breach-danger-icon" />
              ) : (
                <ShieldCheckIcon size={28} className="breach-safe-icon" />
              )}
            </div>
            <div className="breach-card-content">
              <h3>{result.is_compromised ? "Pwned! Password Leaked" : "Clean! No Breaches Found"}</h3>
              <p>
                {result.is_compromised ? (
                  <>
                    This password appeared in{" "}
                    <strong>{result.breach_count.toLocaleString()}</strong> publicly known data breaches.
                    Never use it for any online account.
                  </>
                ) : (
                  <>
                    This password was not found in known exposed breaches indexed by HaveIBeenPwned.
                  </>
                )}
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
