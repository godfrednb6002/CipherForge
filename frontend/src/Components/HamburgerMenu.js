import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../App.css";
import { SunIcon, MoonIcon } from "./Icons";

export default function HamburgerMenu({
  isOpen,
  onToggle,
  user,
  themeMode,
  onToggleTheme,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      id: "auth",
      path: "/auth",
      label: user ? user.name : "Sign In / Register",
      desc: user ? "Manage secure profile & session" : "Access encrypted features",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="drawer-svg">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      ),
    },
    {
      id: "generator",
      path: "/generator",
      label: "Password Generator",
      desc: "Custom random keys & entropy controls",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="drawer-svg">
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
        </svg>
      ),
    },
    {
      id: "passphrase",
      path: "/passphrase",
      label: "Memorable Passphrase",
      desc: "Diceware-style readable phrases",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="drawer-svg">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      ),
    },
    {
      id: "strength",
      path: "/strength",
      label: "Strength & Entropy Lab",
      desc: "Brute-force crack time audit",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="drawer-svg">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
    },
    {
      id: "breach",
      path: "/breach",
      label: "Breach Scanner",
      desc: "Zero-knowledge k-anonymity lookup",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="drawer-svg">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      ),
    },
    {
      id: "bulk",
      path: "/bulk",
      label: "Bulk Export",
      desc: "Batch generate & CSV download",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="drawer-svg">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
        </svg>
      ),
    },
  ];

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onToggle();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onToggle]);

  return (
    <>
      {/* Top-Right Hamburger Toggle Button */}
      <button
        type="button"
        className={`hamburger-trigger ${isOpen ? "open" : ""}`}
        onClick={onToggle}
        aria-label="Toggle Navigation Menu"
        title="Menu"
      >
        <span className="hamburger-line top"></span>
        <span className="hamburger-line middle"></span>
        <span className="hamburger-line bottom"></span>
      </button>

      {/* Backdrop overlay */}
      <div
        className={`drawer-backdrop ${isOpen ? "visible" : ""}`}
        onClick={onToggle}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel */}
      <aside className={`drawer-panel ${isOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <div className="drawer-brand">
            <img
              src={themeMode === "light" ? "/CipherForgeLogoBlackOutlineCrop.png" : "/CipherForgeLogoWhiteOutlineCrop.png"}
              alt="CipherForge"
              className="drawer-logo-img"
            />
            <h3>CipherForge Tools</h3>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onToggle}
            aria-label="Close Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <nav className="drawer-nav-list">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === "/auth" && location.pathname === "/");
            return (
              <button
                key={item.id}
                className={`drawer-nav-item ${isActive ? "active" : ""}`}
                onClick={() => {
                  navigate(item.path);
                  onToggle();
                }}
              >
                <div className="drawer-icon-box">{item.icon}</div>
                <div className="drawer-item-content">
                  <span className="drawer-item-title">{item.label}</span>
                  <span className="drawer-item-desc">{item.desc}</span>
                </div>
                {isActive && <span className="drawer-active-dot"></span>}
              </button>
            );
          })}
        </nav>

        <div className="drawer-footer">
          {user ? (
            <div className="drawer-user-info">
              <div className="drawer-user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div>
                <span className="drawer-user-name">{user.name}</span>
                <span className="drawer-user-status">Online</span>
              </div>
            </div>
          ) : (
            <span className="drawer-guest-text">Guest Mode (Local Only)</span>
          )}

          {/* Theme Mode Toggle inside Drawer */}
          <button
            type="button"
            className="drawer-theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label="Toggle Color Theme"
            title={`Switch to ${themeMode === "dark" ? "Light" : "Dark"} Mode`}
          >
            <div className="drawer-theme-toggle-left">
              {themeMode === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
              <span className="drawer-theme-toggle-label">
                {themeMode === "dark" ? "Light Mode" : "Dark Mode"}
              </span>
            </div>
            <span className="drawer-theme-pill">Switch</span>
          </button>
        </div>
      </aside>
    </>
  );
}
