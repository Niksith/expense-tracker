
import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  X,
  Eye,
} from "lucide-react";
import "./ExpenseTable.css";

function ExpenseTable({
  expenses,
  onDeleteExpense,
  onEditExpense,
  onDuplicateExpense,
}) {
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const [expenseToView, setExpenseToView] = useState(null);

  const sortedExpenses = [...expenses].sort((a, b) => {
    return b.date.localeCompare(a.date);
  });

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getCategoryClass = (category) => {
    return (category || "other")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
  };

  const handleDelete = (expense) => {
    setExpenseToDelete(expense);
  };

  const handleCancelDelete = () => {
    setExpenseToDelete(null);
  };

  const confirmDelete = () => {
    if (!expenseToDelete) return;

    onDeleteExpense?.(expenseToDelete.id);
    setExpenseToDelete(null);
  };

  const handleDuplicate = (expense) => {
    onDuplicateExpense?.(expense);
  };

  const handleView = (expense) => {
    setExpenseToView(expense);
  };

  const handleCloseView = () => {
    setExpenseToView(null);
  };

  // Close either modal using the Escape key.
  useEffect(() => {
    if (!expenseToDelete && !expenseToView) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setExpenseToDelete(null);
        setExpenseToView(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expenseToDelete, expenseToView]);

  if (expenses.length === 0) {
    return null;
  }

  return (
    <>
      <section className="expense-table-section">
        <div className="expense-table-heading">
          <h2>Recent Expenses</h2>
          <span>{expenses.length} expense(s)</span>
        </div>

        <div className="expense-table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Note</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {sortedExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td className="expense-amount">
                    {formatAmount(expense.amount)}
                  </td>

                  <td>
                    <span
                      className={`category-tag category-${getCategoryClass(
                        expense.category
                      )}`}
                    >
                      {expense.category}
                    </span>
                  </td>

                  <td>{formatDate(expense.date)}</td>

                  <td className="expense-note">
                    {expense.note || "—"}
                  </td>

                  <td>
                    <div className="expense-action-buttons">
                      <button
                        type="button"
                        className="view-expense-btn"
                        onClick={() => handleView(expense)}
                        aria-label={`View ${expense.category} expense`}
                        title="View expense details"
                      >
                        <Eye size={15} />
                        View
                      </button>

                      <button
                        type="button"
                        className="edit-expense-btn"
                        onClick={() => onEditExpense?.(expense)}
                        aria-label={`Edit ${expense.category} expense`}
                        title="Edit expense"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="duplicate-expense-btn"
                        onClick={() => handleDuplicate(expense)}
                        aria-label={`Duplicate ${expense.category} expense`}
                        title="Duplicate expense"
                      >
                        Duplicate
                      </button>

                      <button
                        type="button"
                        className="delete-expense-btn"
                        onClick={() => handleDelete(expense)}
                        aria-label={`Delete ${expense.category} expense`}
                        title="Delete expense"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Expense details modal */}
      {expenseToView && (
        <div
          className="expense-details-overlay"
          onClick={handleCloseView}
        >
          <div
            className="expense-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expense-details-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="expense-details-close"
              onClick={handleCloseView}
              aria-label="Close expense details"
            >
              <X size={20} />
            </button>

            <div className="expense-details-header">
              <div className="expense-details-icon">
                <Eye size={24} />
              </div>

              <div>
                <h2 id="expense-details-title">
                  Expense Details
                </h2>
                <p>Complete information about this transaction</p>
              </div>
            </div>

            <div className="expense-details-amount">
              <span>Amount</span>
              <strong>{formatAmount(expenseToView.amount)}</strong>
            </div>

            <div className="expense-details-info">
              <div className="expense-detail-item">
                <span>Category</span>
                <strong>
                  <span
                    className={`category-tag category-${getCategoryClass(
                      expenseToView.category
                    )}`}
                  >
                    {expenseToView.category || "Other"}
                  </span>
                </strong>
              </div>

              <div className="expense-detail-item">
                <span>Date</span>
                <strong>{formatDate(expenseToView.date)}</strong>
              </div>

              <div className="expense-detail-item expense-detail-note">
                <span>Note</span>
                <strong>
                  {expenseToView.note?.trim() || "No note added"}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="expense-details-done"
              onClick={handleCloseView}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {expenseToDelete && (
        <div
          className="delete-confirm-overlay"
          onClick={handleCancelDelete}
        >
          <div
            className="delete-confirm-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-confirm-title"
            aria-describedby="delete-confirm-description"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="delete-confirm-close"
              onClick={handleCancelDelete}
              aria-label="Close confirmation"
            >
              <X size={20} />
            </button>

            <div className="delete-confirm-icon">
              <AlertTriangle size={28} />
            </div>

            <h2 id="delete-confirm-title">Delete this expense?</h2>

            <p id="delete-confirm-description">
              Are you sure you want to permanently delete this expense?
              This action cannot be undone.
            </p>

            <div className="delete-expense-details">
              <div>
                <span>Category</span>
                <strong>{expenseToDelete.category}</strong>
              </div>

              <div>
                <span>Amount</span>
                <strong>{formatAmount(expenseToDelete.amount)}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{formatDate(expenseToDelete.date)}</strong>
              </div>
            </div>

            <div className="delete-confirm-actions">
              <button
                type="button"
                className="delete-cancel-btn"
                onClick={handleCancelDelete}
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-confirm-btn"
                onClick={confirmDelete}
              >
                Delete Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ExpenseTable;
