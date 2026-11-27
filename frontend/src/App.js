import React, { useState } from "react";
import "./App.css";
import Navigation from "./Components/Navigation";
import { LockIcon } from "./Components/Icons";
import BackgroundGlow from "./Components/BackgroundGlow";
import LoadingScreen from "./Components/LoadingScreen";
import GeneratorScreen from "./screens/GeneratorScreen";
import PassphraseScreen from "./screens/PassphraseScreen";
import StrengthLabScreen from "./screens/StrengthLabScreen";
import BreachCheckScreen from "./screens/BreachCheckScreen";
import BulkGeneratorScreen from "./screens/BulkGeneratorScreen";

function App() {
  const [activeTab, setActiveTab] = useState("generator");
  const [loading, setLoading] = useState(true);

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
      default:
        return <GeneratorScreen />;
    }
  };

  return (
    <div className="app-shell">
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <BackgroundGlow />
      <header className="brand-header">
        <div className="brand-badge">
          <span className="brand-pulse"></span>
          <span>v2.0 Cryptographic Engine</span>
        </div>
        <h1 className="brand-title">
          Cipher<span className="gradient-text">Forge</span>
        </h1>
        <p className="brand-subtitle">
          Next-generation credential generation, entropy testing, and zero-knowledge breach diagnostics.
        </p>
      </header>

      <Navigation activeTab={activeTab} onSelectTab={setActiveTab} />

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
