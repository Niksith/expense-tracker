
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

import "./AppLayout.css";

function AppLayout({
  searchTerm,
  onSearchChange,
  onAddExpense,
  theme,
  onToggleTheme,
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleSidebarToggle = () => {
    setIsCollapsed((previousState) => !previousState);
  };

  const handleMobileToggle = () => {
    setIsMobileOpen((previousState) => !previousState);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <div
      className={`app-layout ${
        isCollapsed ? "layout-collapsed" : ""
      } ${isMobileOpen ? "mobile-menu-open" : ""}`}
    >
      {isMobileOpen && (
        <button
          type="button"
          className="mobile-sidebar-overlay"
          onClick={closeMobileMenu}
          aria-label="Close navigation menu"
        />
      )}

      <Sidebar
        isCollapsed={isCollapsed}
        onToggle={handleSidebarToggle}
        isMobileOpen={isMobileOpen}
        onNavigate={closeMobileMenu}
      />

      <div className="app-main">
        <div className="mobile-menu-bar">
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={handleMobileToggle}
            aria-label={
              isMobileOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
          >
            {isMobileOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

          <span>TrackExpense</span>
        </div>

        <Topbar
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          onAddExpense={onAddExpense}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
