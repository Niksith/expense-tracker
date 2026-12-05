
import React from "react";

import Budget from "../components/Budget";
import "./BudgetPage.css";

function BudgetPage({ budget, setBudget, expenses }) {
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

      <section className="budget-page-content">
        <div className="budget-page-heading">
          <h2>Budget Management</h2>
          <p>
            Manage your monthly spending limit and track your
            financial progress.
          </p>
        </div>

        <Budget
          budget={Number(budget) || 0}
          setBudget={setBudget}
          expenses={expenses}
        />
      </section>
    </div>
  );
}

export default BudgetPage;
