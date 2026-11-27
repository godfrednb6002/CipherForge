import React, { useState, useEffect } from "react";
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

function App() {
  const [activeTab, setActiveTab] = useState("auth");
  const [themeMode, setThemeMode] = useState("dark"); // "dark" | "light"
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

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
    setActiveTab("generator");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("cipherforge_token");
    localStorage.removeItem("cipherforge_user");
    setActiveTab("auth");
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case "generator":
        return <GeneratorScreen />;
      case "passphrase":
        return <PassphraseScreen />;
      case "strength":
        return <StrengthLabScreen />;
      case "breach":
        return <BreachCheckScreen />;
      case "bulk":
        return <BulkGeneratorScreen />;
      case "auth":
        if (user) {
          return (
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
                <button type="button" className="ghost-btn mt-3" onClick={handleLogout}>
                  Sign Out
                </button>
              </div>
            </div>
          );
        }
        return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
      default:
        return <GeneratorScreen />;
    }
  };

  return (
    <div className={`app-shell theme-${activeTab} mode-${themeMode}`}>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <BackgroundGlow activeTab={activeTab} />

      {/* Top Navigation Bar with Hamburger on Top Right */}
      <header className="top-navigation-bar">
        <div className="brand-pill" onClick={() => setActiveTab("generator")}>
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
          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            className="theme-mode-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Color Theme"
            title={`Switch to ${themeMode === "dark" ? "Light" : "Dark"} Mode`}
          >
            {themeMode === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>

          {user && (
            <div className="user-session-indicator" onClick={() => setActiveTab("auth")}>
              <span className="user-avatar-tiny">{user.name.charAt(0).toUpperCase()}</span>
              <span className="user-name-tiny">{user.name.split(" ")[0]}</span>
            </div>
          )}

          <HamburgerMenu
            isOpen={menuOpen}
            onToggle={() => setMenuOpen(!menuOpen)}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            user={user}
            themeMode={themeMode}
          />
        </div>
      </header>

      <main className="content-container">{renderActiveScreen()}</main>

      <footer className="app-footer">
        <span className="footer-content">
          <LockIcon size={14} className="footer-icon" />
          Client-side zero-trust & cryptographic backend security
        </span>
      </footer>
    </div>
  );
}

export default App;
