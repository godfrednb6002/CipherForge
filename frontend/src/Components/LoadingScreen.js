import React, { useState, useEffect } from "react";
import "../App.css";

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing entropy pool...");
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const statuses = [
      { at: 20, text: "Gathering hardware noise & seed values..." },
      { at: 50, text: "Connecting to cryptographic core..." },
      { at: 75, text: "Loading HaveIBeenPwned k-anonymity protocol..." },
      { at: 92, text: "CipherForge engine primed and ready..." },
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 4;
        if (next >= 100) {
          clearInterval(timer);
          setStatusText("System ready.");
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => {
              if (onFinish) onFinish();
            }, 600);
          }, 350);
          return 100;
        }

        const match = statuses.filter((s) => s.at <= next).pop();
        if (match) {
          setStatusText(match.text);
        }
        return next;
      });
    }, 70);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className={`loading-screen-backdrop ${fadeOut ? "fade-out" : ""}`}>
      <div className="loading-card">
        <div className="loader-logo-ring">
          <div className="spinning-ring"></div>
          <div className="inner-shield">
            <img
              src="/CipherForgeLogoWhiteOutlineCrop.png"
              alt="CipherForge"
              className="loader-logo-img"
            />
          </div>
        </div>

        <div className="loader-brand">
          <h2>
            Cipher<span className="gradient-text">Forge</span>
          </h2>
          <span className="loader-version">v2.0 Cryptographic Suite</span>
        </div>

        <div className="loader-progress-track">
          <div
            className="loader-progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="loader-meta">
          <span className="loader-status">{statusText}</span>
          <span className="loader-percentage">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
