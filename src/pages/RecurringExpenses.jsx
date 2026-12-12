
import React, { useState } from "react";
import { Plus, Repeat, Pencil, Trash2, Pause, Play, CalendarDays } from "lucide-react";
import "./RecurringExpenses.css";

const FREQUENCIES = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (dateString) => {
  if (!dateString) return "Not set";

  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

function RecurringExpenses({
  recurringExpenses = [],
  setRecurringExpenses,
  categories = [],
  onShowToast,
}) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    amount: "",
    category: categories[0] || "Other",
    note: "",
    frequency: "monthly",
    startDate: getToday(),
  });

  const notify = (message, type = "success") => {
    if (onShowToast) {
      onShowToast(message, type);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      category: categories[0] || "Other",
      note: "",
      frequency: "monthly",
      startDate: getToday(),
    });
    setEditingId(null);
    setIsFormOpen(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(formData.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      notify("Please enter a valid amount greater than zero.", "error");
      return;
    }

    if (!formData.category) {
      notify("Please select a category.", "error");
      return;
    }

    if (!formData.startDate) {
      notify("Please select a start date.", "error");
      return;
    }

    if (editingId) {
      setRecurringExpenses((previous) =>
        previous.map((schedule) =>
          schedule.id === editingId
            ? {
                ...schedule,
                amount,
                category: formData.category,
                note: formData.note.trim(),
                frequency: formData.frequency,
                startDate: formData.startDate,
                nextDueDate: formData.startDate,
              }
            : schedule
        )
      );

      notify("Recurring expense updated successfully!");
    } else {
      const newSchedule = {
        id: `recurring-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 8)}`,
        amount,
        category: formData.category,
        note: formData.note.trim(),
        frequency: formData.frequency,
        startDate: formData.startDate,
        nextDueDate: formData.startDate,
        status: "active",
        createdAt: new Date().toISOString(),
      };

      setRecurringExpenses((previous) => [
        ...previous,
        newSchedule,
      ]);

      notify("Recurring expense created successfully!");
    }

    resetForm();
  };

  const handleEdit = (schedule) => {
    setFormData({
      amount: String(schedule.amount),
      category: schedule.category,
      note: schedule.note || "",
      frequency: schedule.frequency,
      startDate: schedule.startDate,
    });

    setEditingId(schedule.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recurring expense?"
    );

    if (!confirmed) return;

    setRecurringExpenses((previous) =>
      previous.filter((schedule) => schedule.id !== id)
    );

    notify("Recurring expense deleted.");
  };

  const handleToggleStatus = (id) => {
    setRecurringExpenses((previous) =>
      previous.map((schedule) =>
        schedule.id === id
          ? {
              ...schedule,
              status:
                schedule.status === "paused" ? "active" : "paused",
            }
          : schedule
      )
    );

    notify("Recurring expense status updated.");
  };

  const activeCount = recurringExpenses.filter(
    (schedule) => schedule.status === "active"
  ).length;

  const pausedCount = recurringExpenses.length - activeCount;

  return (
    <div className="recurring-page">
      <div className="recurring-header">
        <div>
          <div className="recurring-title-row">
            <div className="recurring-title-icon">
              <Repeat size={22} />
            </div>
            <div>
              <h1>Recurring Expenses</h1>
              <p>Manage your regular and scheduled expenses.</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="recurring-add-button"
          onClick={() => {
            setEditingId(null);
            setFormData({
              amount: "",
              category: categories[0] || "Other",
              note: "",
              frequency: "monthly",
              startDate: getToday(),
            });
            setIsFormOpen(true);
          }}
        >
          <Plus size={18} />
          Add Recurring Expense
        </button>
      </div>

      <div className="recurring-summary">
        <div className="recurring-summary-card">
          <span className="summary-label">Total schedules</span>
          <strong>{recurringExpenses.length}</strong>
          <span className="summary-description">All recurring expenses</span>
        </div>

        <div className="recurring-summary-card">
          <span className="summary-label">Active schedules</span>
          <strong>{activeCount}</strong>
          <span className="summary-description">Currently running</span>
        </div>

        <div className="recurring-summary-card">
          <span className="summary-label">Paused schedules</span>
          <strong>{pausedCount}</strong>
          <span className="summary-description">Temporarily stopped</span>
        </div>
      </div>

      {isFormOpen && (
        <div className="recurring-form-card">
          <div className="recurring-form-heading">
            <div>
              <h2>
                {editingId ? "Edit recurring expense" : "New recurring expense"}
              </h2>
              <p>Set up the amount and schedule for this expense.</p>
            </div>

            <button
              type="button"
              className="recurring-cancel-button"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>

          <form onSubmit={handleSubmit} className="recurring-form">
            <div className="recurring-form-grid">
              <label>
                Amount (₹)
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="0.01"
                  step="0.01"
                  placeholder="Enter amount"
                  required
                />
              </label>

              <label>
                Category
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Frequency
                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                >
                  {FREQUENCIES.map((frequency) => (
                    <option
                      key={frequency.value}
                      value={frequency.value}
                    >
                      {frequency.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Start date
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="recurring-note-field">
                Note (optional)
                <input
                  type="text"
                  name="note"
                  value={formData.note}
                  onChange={handleChange}
                  placeholder="e.g. Monthly rent"
                  maxLength={100}
                />
              </label>
            </div>

            <div className="recurring-form-actions">
              <button
                type="button"
                className="recurring-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button type="submit" className="recurring-save-button">
                {editingId ? "Save Changes" : "Create Schedule"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="recurring-list-section">
        <div className="recurring-list-heading">
          <div>
            <h2>Your schedules</h2>
            <p>View and manage your recurring payments.</p>
          </div>
          <span className="recurring-count">
            {recurringExpenses.length} schedules
          </span>
        </div>

        {recurringExpenses.length === 0 ? (
          <div className="recurring-empty-state">
            <div className="recurring-empty-icon">
              <CalendarDays size={30} />
            </div>
            <h3>No recurring expenses yet</h3>
            <p>
              Add expenses like rent, subscriptions, or bills to keep
              track of them automatically.
            </p>
            <button
              type="button"
              className="recurring-add-button"
              onClick={() => setIsFormOpen(true)}
            >
              <Plus size={18} />
              Create your first schedule
            </button>
          </div>
        ) : (
          <div className="recurring-list">
            {recurringExpenses.map((schedule) => (
              <article className="recurring-item" key={schedule.id}>
                <div className="recurring-item-main">
                  <div className="recurring-item-icon">
                    <Repeat size={20} />
                  </div>

                  <div className="recurring-item-details">
                    <h3>{schedule.category}</h3>
                    <p>{schedule.note || "No additional note"}</p>
                    <span className="recurring-frequency">
                      {schedule.frequency}
                    </span>
                  </div>
                </div>

                <div className="recurring-item-amount">
                  <strong>{formatCurrency(schedule.amount)}</strong>
                  <span>per {schedule.frequency.replace("ly", "")}</span>
                </div>

                <div className="recurring-item-date">
                  <span>Next due date</span>
                  <strong>{formatDate(schedule.nextDueDate)}</strong>
                </div>

                <div className="recurring-item-status">
                  <span
                    className={`recurring-status ${
                      schedule.status === "paused" ? "paused" : "active"
                    }`}
                  >
                    {schedule.status === "paused" ? "Paused" : "Active"}
                  </span>
                </div>

                <div className="recurring-item-actions">
                  <button
                    type="button"
                    title={
                      schedule.status === "paused"
                        ? "Resume schedule"
                        : "Pause schedule"
                    }
                    aria-label={
                      schedule.status === "paused"
                        ? "Resume schedule"
                        : "Pause schedule"
                    }
                    onClick={() => handleToggleStatus(schedule.id)}
                  >
                    {schedule.status === "paused" ? (
                      <Play size={17} />
                    ) : (
                      <Pause size={17} />
                    )}
                  </button>

                  <button
                    type="button"
                    title="Edit schedule"
                    aria-label="Edit schedule"
                    onClick={() => handleEdit(schedule)}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    title="Delete schedule"
                    aria-label="Delete schedule"
                    className="recurring-delete-action"
                    onClick={() => handleDelete(schedule.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecurringExpenses;
