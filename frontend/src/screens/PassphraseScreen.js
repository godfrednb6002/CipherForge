import React, { useState } from "react";
import PasswordBox from "../Components/PasswordBox";
import GenButn from "../Components/GenButn";
import { ZapIcon } from "../Components/Icons";
import { API_BASE_URL } from "../config";

export default function PassphraseScreen() {
  const [passphrase, setPassphrase] = useState("");
  const [entropy, setEntropy] = useState(null);
  const [numWords, setNumWords] = useState(4);
  const [separator, setSeparator] = useState("-");
  const [capitalize, setCapitalize] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCopy = async () => {
    if (!passphrase) return;
    try {
      await navigator.clipboard.writeText(passphrase);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/passphrase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          num_words: Number(numWords),
          separator,
          capitalize,
          include_number: includeNumber,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate passphrase");
      }

      const data = await response.json();
      setPassphrase(data.passphrase);
      setEntropy(data.entropy_bits);
    } catch (err) {
      setError("Could not generate passphrase. Ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h2>Memorable Passphrase</h2>
        <p>Diceware-style passphrases that are easy to remember and type, but exceptionally resilient.</p>
      </div>

      <PasswordBox password={passphrase} onCopy={handleCopy} copied={copied} />
      {error && <div className="error-banner">{error}</div>}

      <form className="glass-card" onSubmit={handleGenerate}>
        <div className="control-group">
          <div className="slider-header">
            <span className="slider-title">Word Count</span>
            <span className="slider-badge">{numWords} words</span>
          </div>
          <input
            type="range"
            className="modern-range"
            min="3"
            max="8"
            value={numWords}
            onChange={(e) => setNumWords(e.target.value)}
          />
        </div>

        <div className="control-group">
          <label className="input-label">Word Separator</label>
          <div className="pill-group">
            {[
              { id: "-", label: "Hyphen (-)" },
              { id: "_", label: "Underscore (_)" },
              { id: ".", label: "Period (.)" },
              { id: " ", label: "Space" },
              { id: "#", label: "Hash (#)" },
            ].map((sep) => (
              <button
                type="button"
                key={sep.id}
                className={`pill-btn ${separator === sep.id ? "active" : ""}`}
                onClick={() => setSeparator(sep.id)}
              >
                {sep.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modern-toggles-grid">
          <label className={`toggle-card ${capitalize ? "active" : ""}`}>
            <div className="toggle-text">
              <span className="toggle-label">Capitalize Words</span>
              <span className="toggle-sub">e.g. Amber-Anchor</span>
            </div>
            <div className="switch-wrapper">
              <input
                type="checkbox"
                checked={capitalize}
                onChange={(e) => setCapitalize(e.target.checked)}
              />
              <span className="switch-slider"></span>
            </div>
          </label>

          <label className={`toggle-card ${includeNumber ? "active" : ""}`}>
            <div className="toggle-text">
              <span className="toggle-label">Append 2-Digit Number</span>
              <span className="toggle-sub">Boosts entropy bits</span>
            </div>
            <div className="switch-wrapper">
              <input
                type="checkbox"
                checked={includeNumber}
                onChange={(e) => setIncludeNumber(e.target.checked)}
              />
              <span className="switch-slider"></span>
            </div>
          </label>
        </div>

        {entropy && (
          <div className="entropy-pill">
            <ZapIcon size={16} className="entropy-icon-svg" />
            <span>Estimated Entropy: <strong>~{entropy} bits</strong></span>
          </div>
        )}

        <GenButn label="Generate Passphrase" loading={loading} />
      </form>
    </div>
  );
}
