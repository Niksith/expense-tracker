
import React from "react";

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
  return (
    <div className="dashboard-page">
      {/* Page heading */}
      <section className="welcome-section">
        <div>
          <h1>Transactions</h1>
          <p>
            View, search, filter and manage all your expenses.
          </p>
        </div>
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
