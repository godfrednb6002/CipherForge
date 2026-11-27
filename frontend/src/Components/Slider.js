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

      <div className="control-group">
        <span className="input-label">Character Attributes</span>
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

      <StrengthTestBox label={strengthLabel} score={strengthScore} />
      <GenButn label="Generate Password" />
    </form>
  );
}
