
import React, { useMemo, useState } from "react";

import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import EmptyState from "./components/EmptyState";
import Analytics from "./components/Analytics";
import ExpenseFilters from "./components/ExpenseFilters";
import Budget from "./components/Budget";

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

  // Save the monthly budget in local storage.
  const [budget, setBudget] = useLocalStorage("monthlyBudget", 0);

  const [isFormOpen, setIsFormOpen] = useState(false);

  // Search and filter states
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

  // Apply search, category and date filters.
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

        {/* Monthly budget management */}
        <Budget
          budget={Number(budget) || 0}
          setBudget={setBudget}
          expenses={expenses}
        />

        {expenses.length > 0 && (
          <>
            <Analytics expenses={expenses} />

            <ExpenseFilters
              categories={categories}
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
            />

            <p className="filtered-expense-count">
              Showing {filteredExpenses.length} of {expenses.length} expenses
            </p>

            {filteredExpenses.length > 0 ? (
              <ExpenseTable
                expenses={filteredExpenses}
                onDeleteExpense={handleDeleteExpense}
              />
            ) : (
              <div className="no-filter-results">
                <h3>No matching expenses found</h3>
                <p>Try changing your search or filter settings.</p>
              </div>
            )}
          </>
        )}

        {expenses.length === 0 && (
          <EmptyState
            onAddExpense={() => setIsFormOpen(true)}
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
