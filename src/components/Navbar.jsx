
import React from "react";
import "./Navbar.css";

function Navbar({ onAddExpense, theme, onToggleTheme }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">💰</span>
        <h2>Expense Tracker</h2>
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button
          type="button"
          className="navbar-add-btn"
          onClick={onAddExpense}
        >
          <span>+</span> Add Expense
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
