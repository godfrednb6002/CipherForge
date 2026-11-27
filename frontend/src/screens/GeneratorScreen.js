import React, { useState } from "react";
import PasswordBox from "../Components/PasswordBox";
import Slider from "../Components/Slider";
import { API_BASE_URL } from "../config";

export default function GeneratorScreen() {
  const [password, setPassword] = useState("");
  const [strengthLabel, setStrengthLabel] = useState("");
  const [strengthScore, setStrengthScore] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleGenerate = async ({ length, uppercase, lowercase, numbers, symbols }) => {
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ length, uppercase, lowercase, numbers, symbols }),
      });

      if (!response.ok) {
        const errData = await response.json();
        setError(errData.detail?.[0]?.msg || errData.detail || "Generation failed");
        return;
      }

      const data = await response.json();
      setPassword(data.password);
      setStrengthScore(data.score);
      setStrengthLabel(data.label);
    } catch (err) {
      console.error(err);
      setError("Cannot connect to backend server on port 8000.");
    }
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h2>Password Generator</h2>
        <p>Craft custom cryptographically secure passwords with granular entropy controls.</p>
      </div>

      <PasswordBox password={password} onCopy={handleCopy} copied={copied} />
      {error && <div className="error-banner">{error}</div>}
      <Slider onGenerate={handleGenerate} strengthLabel={strengthLabel} strengthScore={strengthScore} />
    </div>
  );
}
