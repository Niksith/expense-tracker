
import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Receipt,
  ChartNoAxesCombined,
  Wallet,
  Tags,
  Settings,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Repeat,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar({
  isCollapsed,
  onToggle,
  isMobileOpen,
  onNavigate,
}) {
  const navigationItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Transactions", path: "/expenses", icon: Receipt },
    { name: "Recurring Expenses", path: "/recurring", icon: Repeat },
    { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    { name: "Budget", path: "/budget", icon: Wallet },
    { name: "Categories", path: "/categories", icon: Tags },
  ];

  return (
    <aside
      className={`sidebar ${
        isCollapsed ? "sidebar-collapsed" : ""
      } ${isMobileOpen ? "sidebar-mobile-open" : ""}`}
    >
      <div className="sidebar-brand">
        <div className="brand-icon">
          <CircleDollarSign size={26} />
        </div>

        {!isCollapsed && (
          <div className="brand-info">
            <h2>TrackExpense</h2>
            <span>PERSONAL FINANCE</span>
          </div>
        )}
      </div>

      <button
        type="button"
        className="sidebar-toggle"
        onClick={onToggle}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <ChevronRight size={18} />
        ) : (
          <ChevronLeft size={18} />
        )}
      </button>

      <div className="sidebar-navigation">
        {!isCollapsed && (
          <p className="sidebar-section-label">MAIN MENU</p>
        )}

        <nav>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
                title={isCollapsed ? item.name : ""}
              >
                <Icon size={20} strokeWidth={1.8} />
                {!isCollapsed && <span>{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
          title={isCollapsed ? "Settings" : ""}
        >
          <Settings size={20} strokeWidth={1.8} />
          {!isCollapsed && <span>Settings</span>}
        </NavLink>

        {!isCollapsed && (
          <div className="sidebar-footer">
            <span>TrackExpense</span>
            <small>Manage your money wisely.</small>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
