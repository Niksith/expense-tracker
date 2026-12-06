
import React, { useEffect, useState } from "react";
import "./ExpenseForm.css";

function ExpenseForm({
  isOpen,
  onClose,
  onAddExpense,
  onUpdateExpense,
  categories = [],
  expenseToEdit = null,
}) {
  const getTodayDate = () => {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    return today.toISOString().split("T")[0];
  };

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(getTodayDate());
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const isEditMode = Boolean(expenseToEdit);

  useEffect(() => {
    if (!isOpen) return;

    if (expenseToEdit) {
      setAmount(String(expenseToEdit.amount ?? ""));
      setCategory(expenseToEdit.category ?? "");
      setDate(expenseToEdit.date ?? getTodayDate());
      setNote(expenseToEdit.note ?? "");
    } else {
      setAmount("");
      setCategory("");
      setDate(getTodayDate());
      setNote("");
    }

    setError("");
  }, [isOpen, expenseToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    if (!date) {
      setError("Please select a date.");
      return;
    }

    const expenseData = {
      amount: numericAmount,
      category,
      date,
      note: note.trim(),
    };

    if (isEditMode) {
      onUpdateExpense?.({
        ...expenseToEdit,
        ...expenseData,
      });
    } else {
      onAddExpense({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        ...expenseData,
      });
    }

    setAmount("");
    setCategory("");
    setDate(getTodayDate());
    setNote("");
    setError("");
    onClose();
  };

  const handleClose = () => {
    setError("");
    onClose();
  };

  return (
    <div className="expense-modal-overlay" onClick={handleClose}>
      <div
        className="expense-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="expense-form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="expense-form-header">
          <h2 id="expense-form-title">
            {isEditMode ? "Edit Expense" : "Add New Expense"}
          </h2>

          <button
            type="button"
            className="expense-close-btn"
            onClick={handleClose}
            aria-label="Close form"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="expense-form">
          <div className="form-group">
            <label htmlFor="expense-amount">Amount</label>
            <input
              id="expense-amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Enter amount"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setError("");
              }}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expense-category">Category</label>
            <select
              id="expense-category"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setError("");
              }}
              required
            >
              <option value="">Select a category</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="expense-date">Date</label>
            <input
              id="expense-date"
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setError("");
              }}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expense-note">Note (Optional)</label>
            <textarea
              id="expense-note"
              placeholder="What was this expense for?"
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
                setError("");
              }}
              rows="3"
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="expense-form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={handleClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-expense-btn">
              {isEditMode ? "Update Expense" : "Save Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ExpenseForm;
