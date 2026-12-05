
import React from "react";
import "./ExpenseFilters.css";

function ExpenseFilters({
  categories,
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
}) {
  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setStartDate("");
    setEndDate("");
    setSortBy("newest");
  };

  return (
    <section className="expense-filters">
      <div className="filters-heading">
        <div>
          <h2>Search & Filter</h2>
          <p>Find and organize your expenses easily.</p>
        </div>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={handleClearFilters}
        >
          Clear Filters
        </button>
      </div>

      <div className="filters-grid">
        <div className="filter-group search-filter">
          <label htmlFor="expense-search">Search</label>
          <input
            id="expense-search"
            type="search"
            placeholder="Search category or note..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="start-date-filter">From Date</label>
          <input
            id="start-date-filter"
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="end-date-filter">To Date</label>
          <input
            id="end-date-filter"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(event) => setEndDate(event.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="sort-expenses">Sort By</label>
          <select
            id="sort-expenses"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default ExpenseFilters;
