
import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AnalyticsPage from "./pages/AnalyticsPage";
import BudgetPage from "./pages/BudgetPage";
import CategoriesPage from "./pages/CategoriesPage";
import SettingsPage from "./pages/SettingsPage";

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

function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);

  const [categories] = useLocalStorage(
    "categories",
    DEFAULT_CATEGORIES
  );

  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [budget, setBudget] = useLocalStorage("monthlyBudget", 0);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const handleAddExpense = (newExpense) => {
    setExpenses((previousExpenses) => [
      ...previousExpenses,
      newExpense,
    ]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    );
  };

  const handleToggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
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
                onAddExpense={() => setIsFormOpen(true)}
              />
            }
          />

          <Route
            path="analytics"
            element={
              <AnalyticsPage
                expenses={expenses}
                onAddExpense={() => setIsFormOpen(true)}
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
                expenses={expenses}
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
