import React from "react";

export default function StrengthTestBox({ label, score }) {
  const getLabelInfo = () => {
    switch (score) {
      case 1:
        return { text: "Too Weak", color: "var(--red)" };
      case 2:
        return { text: "Weak", color: "var(--orange)" };
      case 3:
        return { text: "Medium", color: "var(--yellow)" };
      case 4:
        return { text: "Strong", color: "var(--primary)" };
      default:
        return { text: label || "None", color: "var(--text-muted)" };
    }
  };

  const info = getLabelInfo();

  return (
    <div className="strength-card">
      <div className="strength-header">
        <span className="strength-title">SECURITY LEVEL</span>
        <span className="strength-badge" style={{ color: info.color }}>
          {info.text}
        </span>
      </div>

      <div className="strength-meters">
        {[1, 2, 3, 4].map((step) => {
          const isFilled = score >= step;
          let barClass = "bar-empty";
          if (isFilled) {
            if (score === 1) barClass = "bar-too-weak";
            else if (score === 2) barClass = "bar-weak";
            else if (score === 3) barClass = "bar-medium";
            else if (score >= 4) barClass = "bar-strong";
          }

          return <div key={step} className={`meter-segment ${barClass}`}></div>;
        })}
      </div>
    </div>
  );
}
