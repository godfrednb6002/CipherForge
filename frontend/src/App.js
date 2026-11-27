import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import HamburgerMenu from "./Components/HamburgerMenu";
import { LockIcon, SunIcon, MoonIcon } from "./Components/Icons";
import BackgroundGlow from "./Components/BackgroundGlow";
import LoadingScreen from "./Components/LoadingScreen";
import GeneratorScreen from "./screens/GeneratorScreen";
import PassphraseScreen from "./screens/PassphraseScreen";
import StrengthLabScreen from "./screens/StrengthLabScreen";
import BreachCheckScreen from "./screens/BreachCheckScreen";
import BulkGeneratorScreen from "./screens/BulkGeneratorScreen";
import AuthScreen from "./screens/AuthScreen";

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  const [themeMode, setThemeMode] = useState("dark"); // "dark" | "light"
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Derive active tab from URL path
  const getActiveTab = () => {
    const path = location.pathname.replace("/", "");
    if (!path || path === "auth") return "auth";
    return path;
  };

  const activeTab = getActiveTab();

  // Restore session & theme from localStorage and apply to document.body
  useEffect(() => {
    const savedTheme = localStorage.getItem("cipherforge_theme") || "dark";
    setThemeMode(savedTheme);
    document.body.className = `mode-${savedTheme}`;

    const savedToken = localStorage.getItem("cipherforge_token");
    const savedUser = localStorage.getItem("cipherforge_user");
    if (savedToken && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        localStorage.removeItem("cipherforge_token");
        localStorage.removeItem("cipherforge_user");
      }
    }
  }, []);

  const toggleTheme = () => {
    const next = themeMode === "dark" ? "light" : "dark";
    setThemeMode(next);
    localStorage.setItem("cipherforge_theme", next);
    document.body.className = `mode-${next}`;
  };

  const handleAuthSuccess = ({ user: newUser, token: newToken }) => {
    setUser(newUser);
    localStorage.setItem("cipherforge_token", newToken);
    localStorage.setItem("cipherforge_user", JSON.stringify(newUser));
    navigate("/generator");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("cipherforge_token");
    localStorage.removeItem("cipherforge_user");
    navigate("/auth");
  };

  return (
    <div className={`app-shell theme-${activeTab} mode-${themeMode}`}>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <BackgroundGlow activeTab={activeTab} />

      {/* Top Navigation Bar with Hamburger on Top Right */}
      <header className="top-navigation-bar">
        <div className="brand-pill" onClick={() => navigate("/generator")}>
          <img
            src={themeMode === "light" ? "/CipherForgeLogoBlackOutlineCrop.png" : "/CipherForgeLogoWhiteOutlineCrop.png"}
            alt="CipherForge Logo"
            className="brand-logo-img"
          />
          <span className="brand-pill-title">
            Cipher<span className="gradient-text">Forge</span>
          </span>
        </div>

        <div className="top-nav-right">
          {user && (
            <div className="user-session-indicator" onClick={() => navigate("/auth")}>
              <span className="user-avatar-tiny">{user.name.charAt(0).toUpperCase()}</span>
              <span className="user-name-tiny">{user.name.split(" ")[0]}</span>
            </div>
          )}

          {/* Show Hamburger Menu when user is logged in or on any tool screen; show Theme icon on logged-out Auth screen */}
          {activeTab === "auth" && !user ? (
            <button
              type="button"
              className="theme-mode-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle Color Theme"
              title={`Switch to ${themeMode === "dark" ? "Light" : "Dark"} Mode`}
            >
              {themeMode === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
          ) : (
            <HamburgerMenu
              isOpen={menuOpen}
              onToggle={() => setMenuOpen(!menuOpen)}
              user={user}
              themeMode={themeMode}
              onToggleTheme={toggleTheme}
            />
          )}
        </div>
      </header>

      <main className="content-container">
        <Routes>
          <Route path="/" element={<Navigate to="/auth" replace />} />
          <Route
            path="/auth"
            element={
              user ? (
                <div className="screen-container">
                  <div className="screen-header">
                    <h2>User Profile</h2>
                    <p>Authenticated security session with encrypted local tokens.</p>
                  </div>
                  <div className="glass-card user-profile-card">
                    <div className="profile-avatar">
                      <span>{user.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <h3>{user.name}</h3>
                    <p className="profile-email">{user.email}</p>
                    <div className="profile-badge">
                      <span className="profile-dot"></span>
                      Active Secure Session
                    </div>
                    <button type="button" className="signout-btn mt-3" onClick={handleLogout}>
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <AuthScreen onAuthSuccess={handleAuthSuccess} />
              )
            }
          />
          <Route path="/generator" element={<GeneratorScreen />} />
          <Route path="/passphrase" element={<PassphraseScreen />} />
          <Route path="/strength" element={<StrengthLabScreen />} />
          <Route path="/breach" element={<BreachCheckScreen />} />
          <Route path="/bulk" element={<BulkGeneratorScreen />} />
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <span className="footer-content">
          <LockIcon size={14} className="footer-icon" />
          Client-side zero-trust & cryptographic backend security
        </span>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
