import React, { useState, useEffect } from "react";
import "../App.css";
import { LockIcon, ShieldCheckIcon, EyeIcon, EyeOffIcon } from "../Components/Icons";
import { API_BASE_URL } from "../config";

// Hook to type out and delete dynamic placeholders
function useTypewriter(words, typingSpeed = 80, deletingSpeed = 40, pause = 1400) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    if (subIndex === words[index].length + 1 && !isDeleting) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), pause);
      return () => clearTimeout(pauseTimer);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timer = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [subIndex, index, isDeleting, words, typingSpeed, deletingSpeed, pause]);

  const currentWord = words[index] || "";
  return currentWord.substring(0, subIndex);
}

export default function AuthScreen({ onAuthSuccess }) {
  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  // Dynamic Typewriter suggestions
  const emailPlaceholder = useTypewriter([
    "alex.morgan@company.com",
    "cyber.sec@domain.org",
    "admin.vault@cloud.io",
    "developer@github.com",
  ]);

  const namePlaceholder = useTypewriter([
    "Alex Morgan",
    "Sarah Connor",
    "Elliot Alderson",
    "Ada Lovelace",
  ]);

  const passwordPlaceholder = useTypewriter([
    "k9#mP$2vL!xQ",
    "Tr0ub4dor&3",
    "Cipher#Vault99",
    "V3ry$ecureP@ss",
    "Minimum 8+ chars...",
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (mode === "signup") {
      if (!name.trim()) {
        setError("Please provide your name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setLoading(true);
    const endpoint = mode === "signup" ? "/api/auth/register" : "/api/auth/login";
    const payload = mode === "signup" ? { name, email, password } : { email, password };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.detail || "Authentication failed.");
        return;
      }

      setSuccessMsg(mode === "signup" ? "Account created successfully!" : "Signed in successfully!");
      if (onAuthSuccess) {
        setTimeout(() => {
          onAuthSuccess(data);
        }, 500);
      }
    } catch (err) {
      setError("Cannot reach authentication backend on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h2>{mode === "signin" ? "Account Sign In" : "Create Security Profile"}</h2>
        <p>
          {mode === "signin"
            ? "Sign in to access encrypted vaults and synchronized security diagnostics."
            : "Register your profile with end-to-end client cryptographic salting."}
        </p>
      </div>

      <div className="glass-card auth-card">
        <div className="auth-mode-switch">
          <button
            type="button"
            className={`auth-mode-btn ${mode === "signin" ? "active" : ""}`}
            onClick={() => {
              setMode("signin");
              setError("");
              setSuccessMsg("");
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-mode-btn ${mode === "signup" ? "active" : ""}`}
            onClick={() => {
              setMode("signup");
              setError("");
              setSuccessMsg("");
            }}
          >
            Create Account
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}
        {successMsg && (
          <div className="success-banner">
            <ShieldCheckIcon size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Animated Expandable Field: Full Name */}
          <div className={`auth-field-accordion ${mode === "signup" ? "expanded" : "collapsed"}`}>
            <div className="auth-field-inner">
              <div className="control-group">
                <label className="input-label">Full Name</label>
                <input
                  type="text"
                  className="modern-text-input"
                  placeholder={namePlaceholder ? `${namePlaceholder}|` : "Your full name"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={mode === "signup"}
                />
              </div>
            </div>
          </div>

          <div className="control-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="modern-text-input"
              placeholder={emailPlaceholder ? `${emailPlaceholder}|` : "your.email@example.com"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="control-group">
            <label className="input-label">Master Password</label>
            <div className="password-input-wrap">
              <input
                type={showPassword ? "text" : "password"}
                className="modern-text-input pr-icon"
                placeholder={passwordPlaceholder || "••••••••••••"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
              </button>
            </div>
          </div>

          {/* Animated Expandable Field: Confirm Master Password */}
          <div className={`auth-field-accordion ${mode === "signup" ? "expanded" : "collapsed"}`}>
            <div className="auth-field-inner">
              <div className="control-group">
                <label className="input-label">Confirm Master Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  className="modern-text-input"
                  placeholder="Confirm password..."
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required={mode === "signup"}
                />
              </div>
            </div>
          </div>

          <button type="submit" className="modern-primary-btn mt-2" disabled={loading}>
            <span>{loading ? "AUTHENTICATING..." : mode === "signin" ? "SIGN IN" : "CREATE ACCOUNT"}</span>
            <LockIcon size={16} />
          </button>
        </form>

        <div className="auth-footer-prompt">
          {mode === "signin" ? (
            <p>
              Don't have an account yet?{" "}
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setMode("signup")}
              >
                Sign up here
              </button>
            </p>
          ) : (
            <p>
              Already registered?{" "}
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setMode("signin")}
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
