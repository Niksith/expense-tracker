
import React from "react";

import {
  Sun,
  Moon,
  Palette,
  Database,
  Info,
  ShieldCheck,
} from "lucide-react";

import "./SettingsPage.css";

function SettingsPage({
  theme,
  onToggleTheme,
  expenses,
  categories,
}) {
  return (
    <div className="settings-page">
      <section className="welcome-section">
        <div>
          <h1>Settings</h1>
          <p>
            Customize your TrackExpense experience and manage
            your application preferences.
          </p>
        </div>
      </section>

      {/* Appearance settings */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <Palette size={20} />
          <div>
            <h2>Appearance</h2>
            <p>Customize how your application looks.</p>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-option-info">
            <div className="settings-option-icon">
              {theme === "dark" ? (
                <Moon size={21} />
              ) : (
                <Sun size={21} />
              )}
            </div>

            <div>
              <h3>Display Theme</h3>
              <p>
                Current theme:{" "}
                {theme === "dark" ? "Dark Mode" : "Light Mode"}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="settings-action-btn"
            onClick={onToggleTheme}
          >
            Switch to {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </section>

      {/* Application information */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <Database size={20} />
          <div>
            <h2>Application Data</h2>
            <p>Overview of your locally stored information.</p>
          </div>
        </div>

        <div className="settings-info-grid">
          <article className="settings-info-card">
            <span>Total Transactions</span>
            <h3>{expenses.length}</h3>
          </article>

          <article className="settings-info-card">
            <span>Available Categories</span>
            <h3>{categories.length}</h3>
          </article>
        </div>

        <div className="settings-notice">
          <ShieldCheck size={20} />
          <div>
            <h3>Local Storage</h3>
            <p>
              Your expenses and preferences are stored in your
              browser using localStorage. Clearing browser data
              may remove this information.
            </p>
          </div>
        </div>
      </section>

      {/* About application */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <Info size={20} />
          <div>
            <h2>About TrackExpense</h2>
            <p>Application information.</p>
          </div>
        </div>

        <div className="settings-about-card">
          <div className="settings-about-logo">
            <Database size={26} />
          </div>

          <div>
            <h3>TrackExpense</h3>
            <p>Personal Expense Tracker</p>
            <span>Version 1.0.0</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SettingsPage;
