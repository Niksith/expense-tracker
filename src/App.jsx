
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Routes, Route } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AnalyticsPage from "./pages/AnalyticsPage";
import BudgetPage from "./pages/BudgetPage";
import CategoriesPage from "./pages/CategoriesPage";
import SettingsPage from "./pages/SettingsPage";
import RecurringExpenses from "./pages/RecurringExpenses";

import ExpenseForm from "./components/ExpenseForm";
import useLocalStorage from "./hooks/useLocalStorage";

import "./App.css";

const DEFAULT_CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Other",
];

// Returns today's date in YYYY-MM-DD format using local time.
const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Parses a YYYY-MM-DD date without introducing UTC timezone shifts.
const parseLocalDate = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
};

// Advances a recurring date according to its frequency.
// Monthly and yearly dates are clamped to the last valid day of the month.
const getNextDueDate = (dateString, frequency) => {
  const date = parseLocalDate(dateString);

  if (frequency === "daily") {
    date.setDate(date.getDate() + 1);
  } else if (frequency === "weekly") {
    date.setDate(date.getDate() + 7);
  } else if (frequency === "monthly") {
    const originalDay = date.getDate();
    const nextMonth = date.getMonth() + 1;

    date.setDate(1);
    date.setMonth(nextMonth);

    const lastDayOfMonth = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();

    date.setDate(Math.min(originalDay, lastDayOfMonth));
  } else if (frequency === "yearly") {
    const originalMonth = date.getMonth();
    const originalDay = date.getDate();

    date.setDate(1);
    date.setFullYear(date.getFullYear() + 1);
    date.setMonth(originalMonth);

    const lastDayOfMonth = new Date(
      date.getFullYear(),
      originalMonth + 1,
      0
    ).getDate();

    date.setDate(Math.min(originalDay, lastDayOfMonth));
  }

  return getLocalDateString(date);
};

function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);

  const [categories, setCategories] = useLocalStorage(
    "categories",
    DEFAULT_CATEGORIES
  );

  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [budget, setBudget] = useLocalStorage("monthlyBudget", 0);

  const [recurringExpenses, setRecurringExpenses] = useLocalStorage(
    "recurringExpenses",
    []
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Stores notifications waiting to be displayed.
  const [toastQueue, setToastQueue] = useState([]);

  // Generates unique notification IDs.
  const toastIdRef = useRef(0);

  // Prevents the same recurring occurrence from being processed twice.
  const processedRecurringRef = useRef(new Set());

  // Display a notification by adding it to the queue.
  const showToast = (message, type = "success") => {
    const newToast = {
      id: ++toastIdRef.current,
      message,
      type,
    };

    setToastQueue((previousQueue) => [
      ...previousQueue,
      newToast,
    ]);
  };

  // Automatically remove the current notification after 3.5 seconds.
  useEffect(() => {
    if (toastQueue.length === 0) return;

    const timer = setTimeout(() => {
      setToastQueue((previousQueue) => previousQueue.slice(1));
    }, 3500);

    return () => clearTimeout(timer);
  }, [toastQueue]);

  // Automatically generate expenses when recurring schedules are due.
  useEffect(() => {
    const today = getLocalDateString();

    const expensesToGenerate = [];
    const updatedSchedules = [];

    recurringExpenses.forEach((schedule) => {
      if (schedule.status !== "active" || !schedule.nextDueDate) {
        return;
      }

      const processingKey = `${schedule.id}-${schedule.nextDueDate}`;

      // Avoid processing the same schedule occurrence more than once.
      if (processedRecurringRef.current.has(processingKey)) {
        return;
      }

      if (schedule.nextDueDate > today) {
        return;
      }

      processedRecurringRef.current.add(processingKey);

      let occurrenceDate = schedule.nextDueDate;
      let generatedCount = 0;

      // Catch up on missed occurrences, with a safety limit.
      while (occurrenceDate <= today && generatedCount < 1000) {
        const generatedExpenseId = `recurring-${schedule.id}-${occurrenceDate}`;

        expensesToGenerate.push({
          id: generatedExpenseId,
          amount: Number(schedule.amount),
          category: schedule.category,
          note: schedule.note || "",
          date: occurrenceDate,
          recurringId: schedule.id,
          recurringDate: occurrenceDate,
        });

        occurrenceDate = getNextDueDate(
          occurrenceDate,
          schedule.frequency
        );

        generatedCount += 1;
      }

      updatedSchedules.push({
        ...schedule,
        nextDueDate: occurrenceDate,
      });
    });

    if (expensesToGenerate.length === 0) {
      return;
    }

    // Add only expenses that do not already exist.
    setExpenses((previousExpenses) => {
      const existingIds = new Set(
        previousExpenses.map((expense) => expense.id)
      );

      const newExpenses = expensesToGenerate.filter(
        (expense) => !existingIds.has(expense.id)
      );

      if (newExpenses.length === 0) {
        return previousExpenses;
      }

      return [...previousExpenses, ...newExpenses];
    });

    // Advance the next due date for each processed schedule.
    setRecurringExpenses((previousSchedules) =>
      previousSchedules.map((schedule) => {
        const updatedSchedule = updatedSchedules.find(
          (item) => item.id === schedule.id
        );

        return updatedSchedule || schedule;
      })
    );
  }, [recurringExpenses, expenses, setExpenses, setRecurringExpenses]);

  // Dismiss the currently displayed notification.
  const handleDismissToast = () => {
    setToastQueue((previousQueue) => previousQueue.slice(1));
  };

  // Open a blank form for adding a new expense.
  const handleOpenAddForm = () => {
    setExpenseToEdit(null);
    setIsFormOpen(true);
  };

  // Open the form with the selected expense's details.
  const handleEditExpense = (expense) => {
    setExpenseToEdit(expense);
    setIsFormOpen(true);
  };

  // Close the form and clear the selected expense.
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setExpenseToEdit(null);
  };

  const handleAddExpense = (newExpense) => {
    setExpenses((previousExpenses) => [
      ...previousExpenses,
      newExpense,
    ]);

    showToast("Expense added successfully!");
  };

  // Import multiple validated expenses without replacing existing records.
  const handleImportExpenses = (importedExpenses) => {
    if (!Array.isArray(importedExpenses) || importedExpenses.length === 0) {
      showToast("No valid expenses were provided for import.", "error");
      return;
    }

    const expensesWithIds = importedExpenses.map((expense) => ({
      ...expense,
      id:
        expense.id ||
        `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`,
    }));

    setExpenses((previousExpenses) => [
      ...previousExpenses,
      ...expensesWithIds,
    ]);

    showToast(
      `${expensesWithIds.length} expense(s) imported successfully!`
    );
  };

  // Update an existing expense without changing its ID.
  const handleUpdateExpense = (updatedExpense) => {
    setExpenses((previousExpenses) =>
      previousExpenses.map((expense) =>
        expense.id === updatedExpense.id
          ? updatedExpense
          : expense
      )
    );

    showToast("Expense updated successfully!");
  };

  // Create a copy of an expense with a unique ID.
  const handleDuplicateExpense = (expense) => {
    const duplicatedExpense = {
      ...expense,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    };

    setExpenses((previousExpenses) => [
      ...previousExpenses,
      duplicatedExpense,
    ]);

    showToast("Expense duplicated successfully!");
  };

  const handleDeleteExpense = (id) => {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    );

    showToast("Expense deleted successfully!");
  };

  const handleToggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  };

  const handleRenameCategory = (oldName, newName) => {
    setExpenses((previousExpenses) =>
      previousExpenses.map((expense) =>
        expense.category === oldName
          ? { ...expense, category: newName }
          : expense
      )
    );

    if (selectedCategory === oldName) {
      setSelectedCategory(newName);
    }
  };

  const handleDeleteCategory = (categoryName) => {
    if (selectedCategory === categoryName) {
      setSelectedCategory("All");
    }
  };

  const filteredExpenses = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    const result = expenses.filter((expense) => {
      const matchesSearch =
        !search ||
        (expense.category || "").toLowerCase().includes(search) ||
        (expense.note || "").toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        expense.category === selectedCategory;

      const matchesStartDate =
        !startDate || expense.date >= startDate;

      const matchesEndDate =
        !endDate || expense.date <= endDate;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStartDate &&
        matchesEndDate
      );
    });

    switch (sortBy) {
      case "oldest":
        result.sort((a, b) => a.date.localeCompare(b.date));
        break;

      case "highest":
        result.sort(
          (a, b) => Number(b.amount) - Number(a.amount)
        );
        break;

      case "lowest":
        result.sort(
          (a, b) => Number(a.amount) - Number(b.amount)
        );
        break;

      case "newest":
      default:
        result.sort((a, b) => b.date.localeCompare(a.date));
        break;
    }

    return result;
  }, [
    expenses,
    searchTerm,
    selectedCategory,
    startDate,
    endDate,
    sortBy,
  ]);

  const currentToast = toastQueue[0];

  return (
    <div className={`app ${theme}-theme`}>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onAddExpense={handleOpenAddForm}
              theme={theme}
              onToggleTheme={handleToggleTheme}
            />
          }
        >
          <Route
            index
            element={
              <Dashboard
                expenses={expenses}
                categories={categories}
                budget={budget}
                setBudget={setBudget}
                filteredExpenses={filteredExpenses}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onDeleteExpense={handleDeleteExpense}
                onEditExpense={handleEditExpense}
                onDuplicateExpense={handleDuplicateExpense}
                onAddExpense={handleOpenAddForm}
              />
            }
          />

          <Route
            path="expenses"
            element={
              <Transactions
                expenses={expenses}
                categories={categories}
                filteredExpenses={filteredExpenses}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onDeleteExpense={handleDeleteExpense}
                onEditExpense={handleEditExpense}
                onDuplicateExpense={handleDuplicateExpense}
                onAddExpense={handleOpenAddForm}
                onImportExpenses={handleImportExpenses}
              />
            }
          />

          <Route
            path="recurring"
            element={
              <RecurringExpenses
                recurringExpenses={recurringExpenses}
                setRecurringExpenses={setRecurringExpenses}
                categories={categories}
                onShowToast={showToast}
              />
            }
          />

          <Route
            path="analytics"
            element={
              <AnalyticsPage
                expenses={expenses}
                onAddExpense={handleOpenAddForm}
              />
            }
          />

          <Route
            path="budget"
            element={
              <BudgetPage
                budget={budget}
                setBudget={setBudget}
                expenses={expenses}
              />
            }
          />

          <Route
            path="categories"
            element={
              <CategoriesPage
                categories={categories}
                setCategories={setCategories}
                expenses={expenses}
                onRenameCategory={handleRenameCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            }
          />

          <Route
            path="settings"
            element={
              <SettingsPage
                theme={theme}
                onToggleTheme={handleToggleTheme}
                expenses={expenses}
                categories={categories}
              />
            }
          />
        </Route>
      </Routes>

      {/* Global toast notification */}
      {currentToast && (
        <div
          key={currentToast.id}
          className={`toast-notification toast-${currentToast.type}`}
          role="status"
          aria-live="polite"
        >
          <span className="toast-indicator" aria-hidden="true">
            {currentToast.type === "error" ? "!" : "✓"}
          </span>

          <span className="toast-message">
            {currentToast.message}
          </span>

          <button
            type="button"
            className="toast-close"
            onClick={handleDismissToast}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      <ExpenseForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onAddExpense={handleAddExpense}
        onUpdateExpense={handleUpdateExpense}
        expenseToEdit={expenseToEdit}
        categories={categories}
      />
    </div>
  );
}

export default App;
