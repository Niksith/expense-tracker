
import React from "react";
import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

import "./DashboardTabs.css";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "spending", label: "Spending", icon: Wallet },
  { id: "trends", label: "Trends", icon: TrendingUp },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

function DashboardTabs({ activeTab, onTabChange }) {
  return (
    <div className="dashboard-tabs">
      {tabs.map((tab) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            type="button"
            className={`dashboard-tab ${
              activeTab === tab.id ? "active" : ""
            }`}
            onClick={() => onTabChange(tab.id)}
            aria-pressed={activeTab === tab.id}
          >
            <Icon size={17} strokeWidth={1.9} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default DashboardTabs;
