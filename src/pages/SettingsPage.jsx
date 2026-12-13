
import React, { useRef, useState } from "react";

import {
  Sun,
  Moon,
  Palette,
  Database,
  Info,
  ShieldCheck,
  Download,
  Upload,
  FileJson,
} from "lucide-react";

import "./SettingsPage.css";

function SettingsPage({
  theme,
  onToggleTheme,
  expenses,
  categories,
  monthlyBudget,
  setMonthlyBudget,
  recurringExpenses,
  categoryBudgets = {},
  setCategoryBudgets,
  setExpenses,
  setCategories,
  setTheme,
  setRecurringExpenses,
  onShowToast,
}) {
  const fileInputRef = useRef(null);
  const [isImporting, setIsImporting] = useState(false);

  const notify = (message, type = "success") => {
    if (onShowToast) {
      onShowToast(message, type);
    } else {
      window.alert(message);
    }
  };

  const handleExportBackup = () => {
    try {
      const backupData = {
        appName: "TrackExpense",
        backupVersion: 1,
        exportedAt: new Date().toISOString(),
        data: {
          expenses,
          categories,
          monthlyBudget,
          categoryBudgets,
          recurringExpenses,
          theme,
        },
      };

      const json = JSON.stringify(backupData, null, 2);
      const blob = new Blob([json], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `trackexpense-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      notify("Backup exported successfully!");
    } catch (error) {
      console.error("Backup export failed:", error);
      notify("Unable to export backup. Please try again.", "error");
    }
  };

  const isValidBackup = (backup) => {
    if (
      !backup ||
      backup.appName !== "TrackExpense" ||
      backup.backupVersion !== 1 ||
      !backup.data ||
      typeof backup.data !== "object"
    ) {
      return false;
    }

    const { data } = backup;

    const validCategoryBudgets =
      data.categoryBudgets === undefined ||
      (
        data.categoryBudgets !== null &&
        typeof data.categoryBudgets === "object" &&
        !Array.isArray(data.categoryBudgets) &&
        Object.values(data.categoryBudgets).every(
          (amount) =>
            typeof amount === "number" &&
            Number.isFinite(amount) &&
            amount > 0
        )
      );

    return (
      Array.isArray(data.expenses) &&
      Array.isArray(data.categories) &&
      Array.isArray(data.recurringExpenses) &&
      typeof data.monthlyBudget === "number" &&
      Number.isFinite(data.monthlyBudget) &&
      data.monthlyBudget >= 0 &&
      ["light", "dark"].includes(data.theme) &&
      validCategoryBudgets
    );
  };

  const handleImportBackup = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setIsImporting(true);

    try {
      if (!file.name.toLowerCase().endsWith(".json")) {
        throw new Error("Please select a valid JSON backup file.");
      }

      const fileContent = await file.text();
      const backup = JSON.parse(fileContent);

      if (!isValidBackup(backup)) {
        throw new Error(
          "Invalid backup file or unsupported backup version."
        );
      }

      const confirmed = window.confirm(
        "Restoring this backup will replace your current expenses, categories, overall budget, category budgets, recurring schedules, and theme. Continue?"
      );

      if (!confirmed) return;

      const { data } = backup;

      setExpenses(data.expenses);
      setCategories(data.categories);
      setMonthlyBudget(data.monthlyBudget);
      setCategoryBudgets?.(data.categoryBudgets || {});
      setRecurringExpenses(data.recurringExpenses);
      setTheme(data.theme);

      notify("Backup restored successfully!");
    } catch (error) {
      console.error("Backup import failed:", error);
      notify(
        error.message || "Unable to restore backup.",
        "error"
      );
    } finally {
      setIsImporting(false);

      // Allow the same file to be selected again.
      event.target.value = "";
    }
  };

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

      {/* Data backup and restore */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <Database size={20} />
          <div>
            <h2>Data Backup & Restore</h2>
            <p>
              Export your application data or restore it from a
              previous backup.
            </p>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-option-info">
            <div className="settings-option-icon">
              <Download size={21} />
            </div>

            <div>
              <h3>Export Backup</h3>
              <p>
                Download your expenses, categories, overall and
                category budgets, recurring schedules, and
                preferences as a JSON file.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="settings-action-btn"
            onClick={handleExportBackup}
          >
            <Download size={16} />
            Export
          </button>
        </div>

        <div className="settings-card">
          <div className="settings-option-info">
            <div className="settings-option-icon">
              <Upload size={21} />
            </div>

            <div>
              <h3>Restore Backup</h3>
              <p>
                Restore your application data using a previously
                exported TrackExpense JSON backup.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="settings-action-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
          >
            <Upload size={16} />
            {isImporting ? "Importing..." : "Import"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportBackup}
            hidden
          />
        </div>

        <div className="settings-notice">
          <FileJson size={20} />
          <div>
            <h3>Backup Information</h3>
            <p>
              Backups are downloaded as JSON files. Restoring a
              backup replaces your current saved application data.
              Keep your backup file somewhere safe.
            </p>
          </div>
        </div>
      </section>

      {/* Application data overview */}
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

          <article className="settings-info-card">
            <span>Recurring Schedules</span>
            <h3>{recurringExpenses.length}</h3>
          </article>

          <article className="settings-info-card">
            <span>Category Budgets</span>
            <h3>{Object.keys(categoryBudgets).length}</h3>
          </article>
        </div>

        <div className="settings-notice">
          <ShieldCheck size={20} />
          <div>
            <h3>Local Storage</h3>
            <p>
              Your expenses and preferences are stored in your
              browser using localStorage. Clearing browser data
              may remove this information. Export regular backups
              to protect your data.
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
