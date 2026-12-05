
import React, { useState } from "react";
import "./Budget.css";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

function Budget({ budget, setBudget, expenses }) {
  const [newBudget, setNewBudget] = useState("");
  const [error, setError] = useState("");

  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyExpenses = expenses
    .filter((expense) => expense.date?.startsWith(currentMonth))
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const remainingBudget = budget - monthlyExpenses;

  const percentageUsed =
    budget > 0 ? (monthlyExpenses / budget) * 100 : 0;

  const handleBudgetSubmit = (event) => {
    event.preventDefault();

    const amount = Number(newBudget);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid budget greater than zero.");
      return;
    }

    setBudget(amount);
    setNewBudget("");
    setError("");
  };

  const handleRemoveBudget = () => {
    setBudget(0);
    setNewBudget("");
    setError("");
  };

  const progressWidth = Math.min(percentageUsed, 100);

  const progressClass =
    percentageUsed >= 100
      ? "danger"
      : percentageUsed >= 80
        ? "warning"
        : "normal";

  return (
    <section className="budget-section">
      <div className="budget-heading">
        <div>
          <h2>Monthly Budget</h2>
          <p>Manage your monthly spending limit.</p>
        </div>
        <span className="budget-month">
          {new Date().toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>

      {budget <= 0 ? (
        <form className="budget-form" onSubmit={handleBudgetSubmit}>
          <div className="budget-input-group">
            <label htmlFor="monthly-budget">Set Monthly Budget (₹)</label>
            <input
              id="monthly-budget"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Enter your monthly budget"
              value={newBudget}
              onChange={(event) => {
                setNewBudget(event.target.value);
                setError("");
              }}
            />
          </div>

          {error && <p className="budget-error">{error}</p>}

          <button type="submit" className="budget-save-btn">
            Set Budget
          </button>
        </form>
      ) : (
        <div className="budget-content">
          <div className="budget-values">
            <div>
              <span>Monthly Limit</span>
              <h3>{formatCurrency(budget)}</h3>
            </div>

            <div>
              <span>Spent This Month</span>
              <h3>{formatCurrency(monthlyExpenses)}</h3>
            </div>

            <div>
              <span>Remaining Budget</span>
              <h3 className={remainingBudget < 0 ? "over-budget" : ""}>
                {formatCurrency(remainingBudget)}
              </h3>
            </div>
          </div>

          <div className="budget-progress-info">
            <span>Budget Usage</span>
            <strong>{percentageUsed.toFixed(1)}%</strong>
          </div>

          <div
            className="budget-progress-track"
            role="progressbar"
            aria-label="Monthly budget usage"
            aria-valuenow={Math.min(percentageUsed, 100)}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className={`budget-progress-fill ${progressClass}`}
              style={{ width: `${progressWidth}%` }}
            />
          </div>

          {percentageUsed >= 100 ? (
            <p className="budget-warning danger-text">
              ⚠️ You have exceeded your monthly budget!
            </p>
          ) : percentageUsed >= 80 ? (
            <p className="budget-warning">
              ⚠️ You are approaching your monthly budget limit.
            </p>
          ) : (
            <p className="budget-success">
              ✓ You are within your monthly budget.
            </p>
          )}

          <div className="budget-actions">
            <form onSubmit={handleBudgetSubmit} className="budget-update-form">
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter new budget"
                aria-label="New monthly budget"
                value={newBudget}
                onChange={(event) => {
                  setNewBudget(event.target.value);
                  setError("");
                }}
              />

              <button type="submit" className="budget-save-btn">
                Update Budget
              </button>
            </form>

            <button
              type="button"
              className="budget-remove-btn"
              onClick={handleRemoveBudget}
            >
              Remove Budget
            </button>
          </div>

          {error && <p className="budget-error">{error}</p>}
        </div>
      )}
    </section>
  );
}

export default Budget;
