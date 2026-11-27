import React from "react";

export default function PasswordBox({ password, onCopy, copied }) {
  return (
    <div className="password-display-card">
      <div className="password-content">
        <span className={`password-text ${!password ? "placeholder" : ""}`}>
          {password || "Click Generate below"}
        </span>
      </div>

      <button
        type="button"
        className={`copy-btn ${copied ? "copied" : ""}`}
        onClick={onCopy}
        title="Copy to clipboard"
        disabled={!password}
      >
        {copied ? (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-icon">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>Copied!</span>
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
