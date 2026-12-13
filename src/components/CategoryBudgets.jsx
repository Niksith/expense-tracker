
import React, { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  Wallet,
  AlertTriangle,
  TrendingUp,
  CircleCheck,
} from "lucide-react";

import "./CategoryBudgets.css";

function CategoryBudgets({
  categories = [],
  expenses = [],
  categoryBudgets = {},
  setCategoryBudgets,
  onShowToast,
}) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [amount, setAmount] = useState("");

  const currentMonth = new Date().toISOString().slice(0, 7);

  const notify = (message, type = "success") => {
    if (onShowToast) {
      onShowToast(message, type);
    }
  };

  const monthlySpending = useMemo(() => {
    const spending = {};

    expenses.forEach((expense) => {
      if (!expense.date || !expense.category) return;

      if (expense.date.slice(0, 7) !== currentMonth) return;

      const expenseAmount = Number(expense.amount);

      if (!Number.isFinite(expenseAmount)) return;

      spending[expense.category] =
        (spending[expense.category] || 0) + expenseAmount;
    });

    return spending;
  }, [expenses, currentMonth]);

  const budgetItems = useMemo(() => {
    return categories
      .filter((category) => Number(categoryBudgets[category]) > 0)
      .map((category) => {
        const limit = Number(categoryBudgets[category]);
        const spent = monthlySpending[category] || 0;
        const remaining = limit - spent;
        const percentage = (spent / limit) * 100;

        return {
          category,
          limit,
          spent,
          remaining,
          percentage,
          status:
            percentage >= 100
              ? "exceeded"
              : percentage >= 80
                ? "warning"
                : "safe",
        };
      });
  }, [categories, categoryBudgets, monthlySpending]);

  const availableCategories = categories.filter(
    (category) =>
      category !== editingCategory &&
      !Object.prototype.hasOwnProperty.call(
        categoryBudgets,
        category
      )
  );

  const openAddForm = () => {
    setEditingCategory(null);
    setSelectedCategory(availableCategories[0] || "");
    setAmount("");
    setIsFormOpen(true);
  };

  const openEditForm = (category) => {
    setEditingCategory(category);
    setSelectedCategory(category);
    setAmount(String(categoryBudgets[category]));
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingCategory(null);
    setSelectedCategory("");
    setAmount("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!selectedCategory) {
      notify("Please select a category.", "error");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      notify("Please enter a valid budget amount.", "error");
      return;
    }

    setCategoryBudgets((previousBudgets) => {
      const updatedBudgets = { ...previousBudgets };

      if (
        editingCategory &&
        editingCategory !== selectedCategory
      ) {
        delete updatedBudgets[editingCategory];
      }

      updatedBudgets[selectedCategory] = numericAmount;

      return updatedBudgets;
    });

    notify(
      editingCategory
        ? "Category budget updated successfully!"
        : "Category budget added successfully!"
    );

    closeForm();
  };

  const handleDelete = (category) => {
    const confirmed = window.confirm(
      `Remove the budget for ${category}?`
    );

    if (!confirmed) return;

    setCategoryBudgets((previousBudgets) => {
      const updatedBudgets = { ...previousBudgets };
      delete updatedBudgets[category];
      return updatedBudgets;
    });

    notify("Category budget removed successfully!");
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const totalBudget = budgetItems.reduce(
    (total, item) => total + item.limit,
    0
  );

  const totalSpent = budgetItems.reduce(
    (total, item) => total + item.spent,
    0
  );

  return (
    <div className="category-budgets">
      <div className="category-budget-summary">
        <article className="category-summary-card">
          <div className="category-summary-icon">
            <Wallet size={20} />
          </div>
          <span>Total Category Budget</span>
          <h3>{formatCurrency(totalBudget)}</h3>
        </article>

        <article className="category-summary-card">
          <div className="category-summary-icon">
            <TrendingUp size={20} />
          </div>
          <span>Total Category Spending</span>
          <h3>{formatCurrency(totalSpent)}</h3>
        </article>

        <article className="category-summary-card">
          <div className="category-summary-icon">
            <CircleCheck size={20} />
          </div>
          <span>Budget Remaining</span>
          <h3>{formatCurrency(totalBudget - totalSpent)}</h3>
        </article>
      </div>

      <div className="category-budget-list-header">
        <div>
          <h3>Your Category Budgets</h3>
          <p>
            Track your spending limits for{" "}
            {new Date().toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
            .
          </p>
        </div>

        <button
          type="button"
          className="category-budget-add-btn"
          onClick={openAddForm}
          disabled={availableCategories.length === 0}
        >
          <Plus size={17} />
          Add Budget
        </button>
      </div>

      {isFormOpen && (
        <form
          className="category-budget-form"
          onSubmit={handleSubmit}
        >
          <div className="category-budget-form-header">
            <h3>
              {editingCategory
                ? "Edit Category Budget"
                : "Create Category Budget"}
            </h3>

            <button
              type="button"
              className="category-budget-close-btn"
              onClick={closeForm}
              aria-label="Close form"
            >
              <X size={19} />
            </button>
          </div>

          <div className="category-budget-form-fields">
            <div className="category-budget-field">
              <label htmlFor="category-budget-category">
                Category
              </label>

              <select
                id="category-budget-category"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
                disabled={Boolean(editingCategory)}
                required
              >
                <option value="" disabled>
                  Select category
                </option>

                {(editingCategory
                  ? [editingCategory]
                  : availableCategories
                ).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="category-budget-field">
              <label htmlFor="category-budget-amount">
                Monthly Budget Amount (₹)
              </label>

              <input
                id="category-budget-amount"
                type="number"
                min="1"
                step="0.01"
                placeholder="Enter budget amount"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="category-budget-form-actions">
            <button
              type="button"
              className="category-budget-cancel-btn"
              onClick={closeForm}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="category-budget-save-btn"
            >
              <Check size={16} />
              {editingCategory ? "Update Budget" : "Save Budget"}
            </button>
          </div>
        </form>
      )}

      {budgetItems.length === 0 ? (
        <div className="category-budget-empty">
          <div className="category-budget-empty-icon">
            <Wallet size={30} />
          </div>

          <h3>No Category Budgets Yet</h3>

          <p>
            Create individual monthly spending limits to manage
            your expenses more effectively.
          </p>

          <button
            type="button"
            className="category-budget-add-btn"
            onClick={openAddForm}
            disabled={availableCategories.length === 0}
          >
            <Plus size={17} />
            Create Your First Budget
          </button>
        </div>
      ) : (
        <div className="category-budget-grid">
          {budgetItems.map((item) => (
            <article
              className={`category-budget-card status-${item.status}`}
              key={item.category}
            >
              <div className="category-budget-card-header">
                <div>
                  <h3>{item.category}</h3>
                  <span>
                    Limit: {formatCurrency(item.limit)}
                  </span>
                </div>

                <div className="category-budget-card-actions">
                  <button
                    type="button"
                    onClick={() => openEditForm(item.category)}
                    aria-label={`Edit ${item.category} budget`}
                    title="Edit budget"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.category)}
                    aria-label={`Delete ${item.category} budget`}
                    title="Delete budget"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="category-budget-amounts">
                <div>
                  <span>Spent</span>
                  <strong>{formatCurrency(item.spent)}</strong>
                </div>

                <div>
                  <span>
                    {item.remaining >= 0 ? "Remaining" : "Over Budget"}
                  </span>
                  <strong>
                    {formatCurrency(Math.abs(item.remaining))}
                  </strong>
                </div>
              </div>

              <div className="category-budget-progress-track">
                <div
                  className="category-budget-progress-fill"
                  style={{
                    width: `${Math.min(item.percentage, 100)}%`,
                  }}
                />
              </div>

              <div className="category-budget-card-footer">
                <span>
                  {Math.round(item.percentage)}% used
                </span>

                {item.status === "exceeded" ? (
                  <span className="category-budget-status exceeded">
                    <AlertTriangle size={14} />
                    Budget exceeded
                  </span>
                ) : item.status === "warning" ? (
                  <span className="category-budget-status warning">
                    <AlertTriangle size={14} />
                    Approaching limit
                  </span>
                ) : (
                  <span className="category-budget-status safe">
                    <CircleCheck size={14} />
                    Within budget
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryBudgets;
