
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "./Analytics.css";

const CHART_COLORS = [
  "#6366f1",
  "#14b8a6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function Analytics({ expenses }) {
  const now = new Date();

  // Prepare the last six months for the bar chart.
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - (5 - index),
      1
    );

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;

    const total = expenses
      .filter((expense) => expense.date?.startsWith(monthKey))
      .reduce((sum, expense) => sum + Number(expense.amount), 0);

    return {
      month: date.toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      }),
      total,
    };
  });

  // Calculate spending by category.
  const categoryTotals = expenses.reduce((result, expense) => {
    const category = expense.category || "Other";

    result[category] =
      (result[category] || 0) + Number(expense.amount);

    return result;
  }, {});

  const categoryData = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const highestCategory = [...categoryData].sort(
    (a, b) => b.value - a.value
  )[0];

  const monthlyTotal = monthlyData.reduce(
    (sum, month) => sum + month.total,
    0
  );

  const averageMonthly = monthlyTotal / 6;

  if (expenses.length === 0) {
    return (
      <section className="analytics-section">
        <div className="analytics-heading">
          <h2>Expense Analytics</h2>
          <p>Understand your spending habits.</p>
        </div>

        <div className="analytics-empty">
          <span>📊</span>
          <h3>No analytics available yet</h3>
          <p>Add expenses to see your spending insights and charts.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="analytics-section">
      <div className="analytics-heading">
        <div>
          <h2>Expense Analytics</h2>
          <p>Understand your spending habits.</p>
        </div>
      </div>

      <div className="analytics-stats">
        <article className="analytics-stat-card">
          <span>Total Spending</span>
          <h3>{formatCurrency(totalExpenses)}</h3>
        </article>

        <article className="analytics-stat-card">
          <span>Average Monthly Spending</span>
          <h3>{formatCurrency(averageMonthly)}</h3>
        </article>

        <article className="analytics-stat-card">
          <span>Highest Spending Category</span>
          <h3>
            {highestCategory
              ? highestCategory.name
              : "Not available"}
          </h3>
          {highestCategory && (
            <small>{formatCurrency(highestCategory.value)}</small>
          )}
        </article>
      </div>

      <div className="analytics-charts">
        <div className="analytics-chart-card">
          <h3>Monthly Spending</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#94a3b8"
                opacity={0.3}
              />

              <XAxis dataKey="month" />
              <YAxis
                tickFormatter={(value) =>
                  `₹${value.toLocaleString("en-IN")}`
                }
              />

              <Tooltip
                formatter={(value) => formatCurrency(value)}
              />

              <Bar
                dataKey="total"
                name="Expenses"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-chart-card">
          <h3>Category Breakdown</h3>

          {categoryData.length === 0 ? (
            <p>No category data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={
                        CHART_COLORS[index % CHART_COLORS.length]
                      }
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
}

export default Analytics;
