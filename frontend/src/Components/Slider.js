import React, { useState } from "react";
import CheckbtnContainer from "./CheckContainer";
import GenButn from "./GenButn";
import StrengthTestBox from "./StrengthTestBox";

export default function Slider({ onGenerate, strengthLabel, strengthScore }) {
  const [charLength, setCharLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [isOptionsExpanded, setIsOptionsExpanded] = useState(false);

  const handleSliderChange = (event) => {
    setCharLength(Number(event.target.value));
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    onGenerate({
      length: charLength,
      uppercase,
      lowercase,
      numbers,
      symbols,
    });
  };

  // Generate a concise summary badge string (e.g. "A-Z, a-z, 0-9, !@#")
  const getSelectedSummary = () => {
    const list = [];
    if (uppercase) list.push("A-Z");
    if (lowercase) list.push("a-z");
    if (numbers) list.push("0-9");
    if (symbols) list.push("!@#");
    return list.length > 0 ? list.join(" • ") : "None selected";
  };

  return (
    <form className="glass-card" onSubmit={handleSubmit}>
      <div className="control-group">
        <div className="slider-header">
          <span className="slider-title">Password Length</span>
          <span className="slider-badge">{charLength} chars</span>
        </div>
        <input
          type="range"
          className="modern-range"
          value={charLength}
          min="4"
          max="32"
          onChange={handleSliderChange}
        />
      </div>

      {/* Collapsible Character Attributes Accordion */}
      <div className="collapsible-section">
        <button
          type="button"
          className={`accordion-trigger ${isOptionsExpanded ? "expanded" : ""}`}
          onClick={() => setIsOptionsExpanded(!isOptionsExpanded)}
          aria-expanded={isOptionsExpanded}
        >
          <div className="accordion-title-box">
            <span className="accordion-label">Character Types</span>
            <span className="accordion-summary">{getSelectedSummary()}</span>
          </div>

          <div className="accordion-indicator">
            <span className="accordion-action-text">
              {isOptionsExpanded ? "Hide" : "Customize"}
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="accordion-chevron"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </button>

        <div className={`accordion-content ${isOptionsExpanded ? "open" : ""}`}>
          <div className="accordion-inner">
            <CheckbtnContainer
              uppercase={uppercase}
              setUppercase={setUppercase}
              lowercase={lowercase}
              setLowercase={setLowercase}
              numbers={numbers}
              setNumbers={setNumbers}
              symbols={symbols}
              setSymbols={setSymbols}
            />
          </div>
        </div>
      </div>

      <StrengthTestBox label={strengthLabel} score={strengthScore} />
      <GenButn label="Generate Password" />
    </form>
  );
}
