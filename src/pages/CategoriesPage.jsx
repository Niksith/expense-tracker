
import React, { useMemo, useState } from "react";

import {
  Utensils,
  Car,
  ShoppingBag,
  Receipt,
  Film,
  HeartPulse,
  GraduationCap,
  CircleEllipsis,
  Tags,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertCircle,
} from "lucide-react";

import "./CategoriesPage.css";

const CATEGORY_ICONS = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Entertainment: Film,
  Health: HeartPulse,
  Education: GraduationCap,
};

function getCategoryIcon(category) {
  return CATEGORY_ICONS[category] || CircleEllipsis;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

function CategoriesPage({
  categories = [],
  setCategories,
  expenses = [],
  onRenameCategory,
  onDeleteCategory,
}) {
  const [newCategory, setNewCategory] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const categoryStats = useMemo(() => {
    return categories.map((category) => {
      const categoryExpenses = expenses.filter(
        (expense) => expense.category === category
      );

      const total = categoryExpenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );

      return {
        name: category,
        total,
        count: categoryExpenses.length,
      };
    });
  }, [categories, expenses]);

  const totalSpending = useMemo(() => {
    return expenses.reduce(
      (sum, expense) => sum + Number(expense.amount || 0),
      0
    );
  }, [expenses]);

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const isDuplicateCategory = (name, currentName = null) => {
    return categories.some(
      (category) =>
        category.toLowerCase() === name.toLowerCase() &&
        category !== currentName
    );
  };

  const handleAddCategory = (event) => {
    event.preventDefault();

    const trimmedName = newCategory.trim();

    if (!trimmedName) {
      showMessage("Please enter a category name.");
      return;
    }

    if (isDuplicateCategory(trimmedName)) {
      showMessage("This category already exists.");
      return;
    }

    setCategories((previousCategories) => [
      ...previousCategories,
      trimmedName,
    ]);

    setNewCategory("");
    showMessage("Category added successfully.", "success");
  };

  const startEditing = (category) => {
    setEditingCategory(category);
    setEditingName(category);
    setMessage("");
  };

  const cancelEditing = () => {
    setEditingCategory(null);
    setEditingName("");
  };

  const handleRenameCategory = (event) => {
    event.preventDefault();

    const trimmedName = editingName.trim();

    if (!trimmedName) {
      showMessage("Category name cannot be empty.");
      return;
    }

    if (isDuplicateCategory(trimmedName, editingCategory)) {
      showMessage("A category with this name already exists.");
      return;
    }

    const oldName = editingCategory;

    if (trimmedName === oldName) {
      cancelEditing();
      return;
    }

    // Update the category list.
    setCategories((previousCategories) =>
      previousCategories.map((category) =>
        category === oldName ? trimmedName : category
      )
    );

    // Update all existing expenses using the old category.
    onRenameCategory?.(oldName, trimmedName);

    cancelEditing();
    showMessage("Category renamed successfully.", "success");
  };

  const handleDeleteCategory = (category) => {
    const categoryExpenseCount = expenses.filter(
      (expense) => expense.category === category
    ).length;

    if (categoryExpenseCount > 0) {
      showMessage(
        `Cannot delete "${category}" because ${categoryExpenseCount} expense(s) use it. Reassign or remove those expenses first.`
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete the "${category}" category?`
    );

    if (!confirmed) return;

    setCategories((previousCategories) =>
      previousCategories.filter((item) => item !== category)
    );

    // Reset the active category filter if necessary.
    onDeleteCategory?.(category);

    if (editingCategory === category) {
      cancelEditing();
    }

    showMessage("Category deleted successfully.", "success");
  };

  return (
    <div className="categories-page">
      <section className="welcome-section">
        <div>
          <h1>Category Management</h1>
          <p>
            Create, organize and manage your expense categories.
          </p>
        </div>
      </section>

      {/* Category summary */}
      <section className="categories-summary-grid">
        <article className="categories-summary-card">
          <div className="categories-summary-icon">
            <Tags size={21} />
          </div>
          <div>
            <span>Total Categories</span>
            <h2>{categories.length}</h2>
          </div>
        </article>

        <article className="categories-summary-card">
          <div className="categories-summary-icon">
            <Receipt size={21} />
          </div>
          <div>
            <span>Total Transactions</span>
            <h2>{expenses.length}</h2>
          </div>
        </article>

        <article className="categories-summary-card">
          <div className="categories-summary-icon">
            <ShoppingBag size={21} />
          </div>
          <div>
            <span>Total Spending</span>
            <h2>{formatCurrency(totalSpending)}</h2>
          </div>
        </article>
      </section>

      {/* Add category */}
      <section className="category-management-section">
        <div className="category-section-heading">
          <div>
            <h2>Add New Category</h2>
            <p>
              Create a category for organizing your expenses.
            </p>
          </div>
        </div>

        <form
          className="category-add-form"
          onSubmit={handleAddCategory}
        >
          <input
            type="text"
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
            placeholder="Enter category name..."
            maxLength={30}
            aria-label="New category name"
          />

          <button type="submit" className="category-primary-btn">
            <Plus size={17} />
            Add Category
          </button>
        </form>

        {message && (
          <div
            className={`category-message ${messageType}`}
            role="status"
          >
            <AlertCircle size={17} />
            <span>{message}</span>
          </div>
        )}
      </section>

      {/* Category list */}
      <section className="category-management-section">
        <div className="category-section-heading">
          <div>
            <h2>Your Categories</h2>
            <p>
              Manage your categories and view their spending.
            </p>
          </div>
        </div>

        {categoryStats.length === 0 ? (
          <div className="categories-empty-state">
            <Tags size={35} />
            <h3>No categories yet</h3>
            <p>Add your first category to get started.</p>
          </div>
        ) : (
          <div className="category-grid">
            {categoryStats.map((category) => {
              const Icon = getCategoryIcon(category.name);

              const percentage =
                totalSpending > 0
                  ? (category.total / totalSpending) * 100
                  : 0;

              const isEditing =
                editingCategory === category.name;

              return (
                <article
                  className="category-card"
                  key={category.name}
                >
                  <div className="category-card-header">
                    <div className="category-icon">
                      <Icon size={21} />
                    </div>

                    <div className="category-card-actions">
                      <button
                        type="button"
                        className="category-icon-btn"
                        onClick={() => startEditing(category.name)}
                        aria-label={`Rename ${category.name}`}
                        title="Rename category"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="category-icon-btn delete"
                        onClick={() =>
                          handleDeleteCategory(category.name)
                        }
                        aria-label={`Delete ${category.name}`}
                        title="Delete category"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {isEditing ? (
                    <form
                      className="category-edit-form"
                      onSubmit={handleRenameCategory}
                    >
                      <input
                        type="text"
                        value={editingName}
                        onChange={(event) =>
                          setEditingName(event.target.value)
                        }
                        maxLength={30}
                        autoFocus
                        aria-label="Rename category"
                      />

                      <div className="category-edit-actions">
                        <button
                          type="submit"
                          aria-label="Save category name"
                          title="Save"
                        >
                          <Check size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={cancelEditing}
                          aria-label="Cancel editing"
                          title="Cancel"
                        >
                          <X size={17} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <h3 className="category-name">
                      {category.name}
                    </h3>
                  )}

                  <div className="category-card-stats">
                    <span>{category.count} transactions</span>
                    <strong>
                      {formatCurrency(category.total)}
                    </strong>
                  </div>

                  <div className="category-progress-track">
                    <div
                      className="category-progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <span className="category-percentage">
                    {percentage.toFixed(1)}% of total spending
                  </span>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default CategoriesPage;
