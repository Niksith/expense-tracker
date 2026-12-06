
import React from "react";
import "./ExpenseTable.css";

function ExpenseTable({
  expenses,
  onDeleteExpense,
  onEditExpense,
  onDuplicateExpense,
}) {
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
    return (category || "other").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (confirmed) {
      onDeleteExpense(id);
    }
  };

  const handleDuplicate = (expense) => {
    onDuplicateExpense?.(expense);
  };

  if (expenses.length === 0) {
    return null;
  }

  return (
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
                      onClick={() => handleDelete(expense.id)}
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
  );
}

export default ExpenseTable;
