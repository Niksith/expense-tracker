
import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";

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

function PlaceholderPage({ title }) {
  return (
    <section className="welcome-section">
      <div>
        <h1>{title}</h1>
        <p>This section will be available soon.</p>
      </div>
    </section>
  );
}

function App() {
  // Existing LocalStorage data
  const [expenses, setExpenses] = useLocalStorage("expenses", []);

  const [categories] = useLocalStorage(
    "categories",
    DEFAULT_CATEGORIES
  );

  const [theme, setTheme] = useLocalStorage("theme", "light");

  const [budget, setBudget] = useLocalStorage(
    "monthlyBudget",
    0
  );

  // Expense form
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Add expense
  const handleAddExpense = (newExpense) => {
    setExpenses((previousExpenses) => [
      ...previousExpenses,
      newExpense,
    ]);
  };

  // Delete expense
  const handleDeleteExpense = (id) => {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    );
  };

  // Toggle theme
  const handleToggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  };

  // Filter and sort expenses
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

  return (
    <div className={`app ${theme}-theme`}>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onAddExpense={() => setIsFormOpen(true)}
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
                onAddExpense={() => setIsFormOpen(true)}
              />
            }
          />

          <Route
            path="expenses"
            element={<PlaceholderPage title="Transactions" />}
          />

          <Route
            path="analytics"
            element={<PlaceholderPage title="Analytics" />}
          />

          <Route
            path="budget"
            element={<PlaceholderPage title="Budget" />}
          />

          <Route
            path="categories"
            element={<PlaceholderPage title="Categories" />}
          />

          <Route
            path="settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>
      </Routes>

      <ExpenseForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onAddExpense={handleAddExpense}
        categories={categories}
      />
    </div>
  );
}

export default App;
