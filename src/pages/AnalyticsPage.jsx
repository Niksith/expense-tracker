
import React from "react";

import Analytics from "../components/Analytics";
import EmptyState from "../components/EmptyState";

import "./AnalyticsPage.css";

function AnalyticsPage({ expenses, onAddExpense }) {
  const totalExpenses = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="analytics-page">
      <section className="welcome-section">
        <div>
          <h1>Analytics</h1>
          <p>
            Understand your spending patterns and financial habits.
          </p>
        </div>
      </section>

      <section className="analytics-overview">
        <article className="analytics-overview-card">
          <span>Total Expenses</span>
          <h2>{formatCurrency(totalExpenses)}</h2>
          <p>All recorded spending</p>
        </article>

        <article className="analytics-overview-card">
          <span>Total Transactions</span>
          <h2>{expenses.length.toLocaleString("en-IN")}</h2>
          <p>Recorded transactions</p>
        </article>
      </section>

      <section className="analytics-content">
        <h2>Spending Analysis</h2>
        <p className="analytics-description">
          Explore your monthly and category-wise spending.
        </p>

        {expenses.length > 0 ? (
          <Analytics expenses={expenses} />
        ) : (
          <EmptyState onAddExpense={onAddExpense} />
        )}
      </section>
    </div>
  );
}

export default AnalyticsPage;
