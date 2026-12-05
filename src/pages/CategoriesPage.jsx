
import React, { useMemo } from "react";

import {
  Utensils,
  Car,
  ShoppingBag,
  Receipt,
  Film,
  HeartPulse,
  GraduationCap,
  CircleEllipsis,
  Tags,
} from "lucide-react";

import "./CategoriesPage.css";

const categoryIcons = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Entertainment: Film,
  Health: HeartPulse,
  Education: GraduationCap,
  Other: CircleEllipsis,
};

function CategoriesPage({ categories, expenses }) {
  const categoryData = useMemo(() => {
    return categories.map((category) => {
      const categoryExpenses = expenses.filter(
        (expense) => expense.category === category
      );

      const total = categoryExpenses.reduce(
        (sum, expense) =>
          sum + Number(expense.amount || 0),
        0
      );

      return {
        name: category,
        total,
        count: categoryExpenses.length,
      };
    });
  }, [categories, expenses]);

  const totalSpending = categoryData.reduce(
    (sum, category) => sum + category.total,
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="categories-page">
      <section className="welcome-section">
        <div>
          <h1>Categories</h1>
          <p>
            Explore how your expenses are distributed across
            different categories.
          </p>
        </div>
      </section>

      <section className="categories-summary">
        <div className="category-summary-card">
          <div className="category-summary-icon">
            <Tags size={22} />
          </div>

          <div>
            <span>Total Categories</span>
            <h2>{categories.length}</h2>
          </div>
        </div>

        <div className="category-summary-card">
          <div className="category-summary-icon">
            <Receipt size={22} />
          </div>

          <div>
            <span>Total Spending</span>
            <h2>{formatCurrency(totalSpending)}</h2>
          </div>
        </div>
      </section>

      <section className="category-list-section">
        <div className="category-section-heading">
          <div>
            <h2>Your Expense Categories</h2>
            <p>Spending breakdown by category</p>
          </div>
        </div>

        {categoryData.length > 0 ? (
          <div className="category-grid">
            {categoryData.map((category) => {
              const Icon =
                categoryIcons[category.name] || CircleEllipsis;

              const percentage =
                totalSpending > 0
                  ? (category.total / totalSpending) * 100
                  : 0;

              return (
                <article
                  className="category-card"
                  key={category.name}
                >
                  <div className="category-card-top">
                    <div className="category-icon">
                      <Icon size={22} />
                    </div>

                    <span className="category-percentage">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>

                  <h3>{category.name}</h3>

                  <strong>
                    {formatCurrency(category.total)}
                  </strong>

                  <p>
                    {category.count}{" "}
                    {category.count === 1
                      ? "transaction"
                      : "transactions"}
                  </p>

                  <div className="category-progress">
                    <div
                      className="category-progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="no-filter-results">
            <h3>No categories available</h3>
            <p>Your expense categories will appear here.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default CategoriesPage;
