
import React from "react";

import Budget from "../components/Budget";
import CategoryBudgets from "../components/CategoryBudgets";
import "./BudgetPage.css";

function BudgetPage({
  budget,
  setBudget,
  expenses,
  categories,
  categoryBudgets,
  setCategoryBudgets,
  onShowToast,
}) {
  return (
    <div className="budget-page">
      <section className="welcome-section">
        <div>
          <h1>Monthly Budget</h1>
          <p>
            Plan your spending, monitor your expenses and stay
            within your monthly budget.
          </p>
        </div>
      </section>

      {/* Overall monthly budget */}
      <section className="budget-page-content">
        <div className="budget-page-heading">
          <h2>Overall Budget</h2>
          <p>
            Manage your monthly spending limit and track your
            overall financial progress.
          </p>
        </div>

        <Budget
          budget={Number(budget) || 0}
          setBudget={setBudget}
          expenses={expenses}
        />
      </section>

      {/* Category-wise budgets */}
      <section className="budget-page-content category-budget-section">
        <div className="budget-page-heading">
          <h2>Category-wise Budgets</h2>
          <p>
            Set individual spending limits for categories and
            monitor how much you spend in each one.
          </p>
        </div>

        <CategoryBudgets
          categories={categories}
          expenses={expenses}
          categoryBudgets={categoryBudgets}
          setCategoryBudgets={setCategoryBudgets}
          onShowToast={onShowToast}
        />
      </section>
    </div>
  );
}

export default BudgetPage;
