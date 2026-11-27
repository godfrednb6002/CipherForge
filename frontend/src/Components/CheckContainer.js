import React from "react";

export default function CheckbtnContainer({
  uppercase,
  setUppercase,
  lowercase,
  setLowercase,
  numbers,
  setNumbers,
  symbols,
  setSymbols,
}) {
  const options = [
    { id: "uppercase", label: "Uppercase Letters", sub: "A-Z", value: uppercase, setter: setUppercase },
    { id: "lowercase", label: "Lowercase Letters", sub: "a-z", value: lowercase, setter: setLowercase },
    { id: "numbers", label: "Numbers", sub: "0-9", value: numbers, setter: setNumbers },
    { id: "symbols", label: "Special Symbols", sub: "!@#$%", value: symbols, setter: setSymbols },
  ];

  return (
    <div className="modern-toggles-grid">
      {options.map((opt) => (
        <label
          key={opt.id}
          className={`toggle-card ${opt.value ? "active" : ""}`}
          htmlFor={opt.id}
        >
          <div className="toggle-text">
            <span className="toggle-label">{opt.label}</span>
            <span className="toggle-sub">{opt.sub}</span>
          </div>
          <div className="switch-wrapper">
            <input
              type="checkbox"
              id={opt.id}
              checked={opt.value}
              onChange={(e) => opt.setter(e.target.checked)}
            />
            <span className="switch-slider"></span>
          </div>
        </label>
      ))}
    </div>
  );
}
