
import React from "react";
import "./EmptyState.css";

function EmptyState({ onAddExpense }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        <span>📊</span>
      </div>

      <h2>No expenses yet!</h2>

      <p>
        You haven't added any expenses. Start tracking your spending
        by adding your first expense.
      </p>

      <button
        type="button"
        className="empty-state-btn"
        onClick={onAddExpense}
      >
        <span>+</span> Add Your First Expense
      </button>
    </div>
  );
}

export default EmptyState;
