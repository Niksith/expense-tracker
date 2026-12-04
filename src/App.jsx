
import React, { useState } from "react";

import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import EmptyState from "./components/EmptyState";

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
  const [isFormOpen, setIsFormOpen] = useState(false);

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

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const formatTotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(totalExpenses);

  return (
    <div className={`app ${theme}-theme`}>
      <Navbar
        onAddExpense={() => setIsFormOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <h1>My Dashboard</h1>
            <p>Track your spending and manage your money wisely.</p>
          </div>
        </section>

        <section className="summary-card">
          <div className="summary-icon">💰</div>

          <div>
            <p className="summary-label">Total Expenses</p>
            <h2>{formatTotal}</h2>
            <span>{expenses.length} transactions recorded</span>
          </div>
        </section>

        {expenses.length === 0 ? (
          <EmptyState onAddExpense={() => setIsFormOpen(true)} />
        ) : (
          <ExpenseTable
            expenses={expenses}
            onDeleteExpense={handleDeleteExpense}
          />
        )}
      </main>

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
