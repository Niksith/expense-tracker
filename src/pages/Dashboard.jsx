
import React, { useMemo, useState } from "react";
import "../components/dashboard/Dashboard.css";

import DashboardTabs from "../components/dashboard/DashboardTabs";
import SummaryCards from "../components/dashboard/SummaryCards";

import ExpenseTable from "../components/ExpenseTable";
import EmptyState from "../components/EmptyState";
import Analytics from "../components/Analytics";
import ExpenseFilters from "../components/ExpenseFilters";
import Budget from "../components/Budget";

function Dashboard({
  expenses,
  categories,
  budget,
  setBudget,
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
  const [activeTab, setActiveTab] = useState("overview");

  const categoryInsights = useMemo(() => {
    const totals = {};

    expenses.forEach((expense) => {
      const category = expense.category || "Other";
      totals[category] =
        (totals[category] || 0) + Number(expense.amount || 0);
    });

    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [expenses]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const renderTransactions = () => (
    <>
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
          onDeleteExpense={onDeleteExpense}
          onEditExpense={onEditExpense}
          onDuplicateExpense={onDuplicateExpense}
        />
      ) : (
        <div className="no-filter-results">
          <h3>No matching expenses found</h3>
          <p>Try changing your search or filter settings.</p>
        </div>
      )}
    </>
  );

  return (
    <div className="dashboard-page">
      <section className="welcome-section">
        <div>
          <h1>Welcome back!</h1>
          <p>Track your spending and manage your money wisely.</p>
        </div>
      </section>

      <DashboardTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === "overview" && (
        <>
          <SummaryCards expenses={expenses} />

          <Budget
            budget={Number(budget) || 0}
            setBudget={setBudget}
            expenses={expenses}
          />

          {expenses.length > 0 ? (
            <>
              <Analytics expenses={expenses} />
              {renderTransactions()}
            </>
          ) : (
            <EmptyState onAddExpense={onAddExpense} />
          )}
        </>
      )}

      {activeTab === "spending" && (
        <>
          <SummaryCards expenses={expenses} />
          <h2 className="dashboard-section-title">
            Spending Transactions
          </h2>

          {expenses.length > 0 ? (
            renderTransactions()
          ) : (
            <EmptyState onAddExpense={onAddExpense} />
          )}
        </>
      )}

      {activeTab === "trends" && (
        <>
          <h2 className="dashboard-section-title">
            Spending Trends
          </h2>

          {expenses.length > 0 ? (
            <Analytics expenses={expenses} />
          ) : (
            <EmptyState onAddExpense={onAddExpense} />
          )}
        </>
      )}

      {activeTab === "insights" && (
        <>
          <h2 className="dashboard-section-title">
            Your Spending Insights
          </h2>

          {expenses.length > 0 ? (
            <section className="insights-list">
              {categoryInsights.map(([category, amount]) => (
                <article className="insight-card" key={category}>
                  <div>
                    <h3>{category}</h3>
                    <p>Total spending in this category</p>
                  </div>

                  <strong>{formatCurrency(amount)}</strong>
                </article>
              ))}
            </section>
          ) : (
            <EmptyState onAddExpense={onAddExpense} />
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;
