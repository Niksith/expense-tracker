
import React from "react";

import {
  Search,
  Plus,
  Sun,
  Moon,
  X,
} from "lucide-react";

import "./Topbar.css";

function Topbar({
  searchTerm,
  onSearchChange,
  onAddExpense,
  theme,
  onToggleTheme,
}) {
  const clearSearch = () => {
    onSearchChange("");
  };

  return (
    <header className="topbar">
      {/* Global Search */}
      <div className="topbar-search">
        <Search size={19} className="search-icon" />

        <input
          type="text"
          placeholder="Search expenses, categories..."
          value={searchTerm}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          aria-label="Search expenses and categories"
        />

        {searchTerm && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}

        <span className="search-shortcut">Search</span>
      </div>

      {/* Topbar Actions */}
      <div className="topbar-actions">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark"
              ? "Switch to light theme"
              : "Switch to dark theme"
          }
          title="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        <button
          type="button"
          className="topbar-add-btn"
          onClick={onAddExpense}
        >
          <Plus size={19} />
          <span>Add Expense</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
