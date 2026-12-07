
import React from "react";
import { Download } from "lucide-react";

import ExpenseTable from "../components/ExpenseTable";
import EmptyState from "../components/EmptyState";
import ExpenseFilters from "../components/ExpenseFilters";

function Transactions({
  expenses,
  categories,
  filteredExpenses,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  sortBy,
  setSortBy,
  onDeleteExpense,
  onEditExpense,
  onDuplicateExpense,
  onAddExpense,
}) {
  // Escape CSV values so commas, quotes, and line breaks are handled correctly.
  const escapeCSVValue = (value) => {
    let safeValue = String(value ?? "");

    // Prevent spreadsheet formula injection.
    if (/^[\s]*[=+\-@]/.test(safeValue)) {
      safeValue = `'${safeValue}`;
    }

    return `"${safeValue.replace(/"/g, '""')}"`;
  };

  // Export the currently filtered transactions as a CSV file.
  const handleExportCSV = () => {
    if (filteredExpenses.length === 0) return;

    const headers = ["Amount (INR)", "Category", "Date", "Note"];

    const rows = filteredExpenses.map((expense) => [
      expense.amount,
      expense.category,
      expense.date,
      expense.note || "",
    ]);

    const csvContent = [
      headers.map(escapeCSVValue).join(","),
      ...rows.map((row) => row.map(escapeCSVValue).join(",")),
    ].join("\r\n");

    // BOM helps Excel display UTF-8 characters, including ₹, correctly.
    const blob = new Blob(["\uFEFF", csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const date = new Date().toISOString().slice(0, 10);

    link.href = url;
    link.download = `expense-report-${date}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-page">
      {/* Page heading */}
      <section className="welcome-section transactions-heading">
        <div>
          <h1>Transactions</h1>
          <p>
            View, search, filter and manage all your expenses.
          </p>
        </div>

        <button
          type="button"
          className="export-csv-btn"
          onClick={handleExportCSV}
          disabled={filteredExpenses.length === 0}
        >
          <Download size={17} />
          Export CSV
        </button>
      </section>

      {/* Expense summary */}
      <section className="summary-card">
        <div className="summary-icon">₹</div>

        <div>
          <p className="summary-label">Total Transactions</p>
          <h2>{expenses.length}</h2>
          <span>Recorded expenses</span>
        </div>
      </section>

      {/* Filters */}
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

      {/* Results count */}
      <p className="filtered-expense-count">
        Showing {filteredExpenses.length} of {expenses.length} transactions
      </p>

      {/* Transaction table */}
      {filteredExpenses.length > 0 ? (
        <ExpenseTable
          expenses={filteredExpenses}
          onDeleteExpense={onDeleteExpense}
          onEditExpense={onEditExpense}
          onDuplicateExpense={onDuplicateExpense}
        />
      ) : expenses.length === 0 ? (
        <EmptyState onAddExpense={onAddExpense} />
      ) : (
        <div className="no-filter-results">
          <h3>No matching transactions found</h3>
          <p>Try changing your search or filter settings.</p>
        </div>
      )}
    </div>
  );
}

export default Transactions;
