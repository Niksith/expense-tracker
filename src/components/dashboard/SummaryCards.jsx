
import React from "react";

import {
  Wallet,
  CalendarDays,
  Receipt,
  ChartNoAxesCombined,
} from "lucide-react";

import "./SummaryCards.css";

function SummaryCards({ expenses }) {
  const currentMonth = new Date().toISOString().slice(0, 7);

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  const monthlyExpenses = expenses
    .filter((expense) => expense.date?.startsWith(currentMonth))
    .reduce(
      (total, expense) => total + Number(expense.amount || 0),
      0
    );

  const averageExpense =
    expenses.length > 0 ? totalExpenses / expenses.length : 0;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const cards = [
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpenses),
      description: "All recorded spending",
      icon: Wallet,
      color: "blue",
    },
    {
      title: "This Month",
      value: formatCurrency(monthlyExpenses),
      description: "Current month spending",
      icon: CalendarDays,
      color: "green",
    },
    {
      title: "Transactions",
      value: expenses.length.toLocaleString("en-IN"),
      description: "Total recorded transactions",
      icon: Receipt,
      color: "purple",
    },
    {
      title: "Average Transaction",
      value: formatCurrency(averageExpense),
      description: "Average spending per transaction",
      icon: ChartNoAxesCombined,
      color: "blue",
    },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article
            className={`summary-stat-card ${card.color}`}
            key={card.title}
          >
            <div className="summary-stat-top">
              <span className="summary-stat-title">
                {card.title}
              </span>

              <div className="summary-stat-icon">
                <Icon size={21} strokeWidth={1.9} />
              </div>
            </div>

            <h2 className="summary-stat-value">
              {card.value}
            </h2>

            <p className="summary-stat-description">
              {card.description}
            </p>
          </article>
        );
      })}
    </section>
  );
}

export default SummaryCards;
