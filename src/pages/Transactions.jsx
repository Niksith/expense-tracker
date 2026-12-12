
import React, { useRef, useState } from "react";
import {
  Download,
  Upload,
  FileSpreadsheet,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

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
  onImportExpenses,
}) {
  const fileInputRef = useRef(null);

  const [previewRows, setPreviewRows] = useState([]);
  const [fileName, setFileName] = useState("");
  const [importError, setImportError] = useState("");
  const [importSummary, setImportSummary] = useState(null);
  const [isImporting, setIsImporting] = useState(false);

  // Escape CSV values for safe spreadsheet export.
  const escapeCSVValue = (value) => {
    let safeValue = String(value ?? "");

    // Prevent spreadsheet formula injection.
    if (/^[\s]*[=+\-@]/.test(safeValue)) {
      safeValue = `'${safeValue}`;
    }

    return `"${safeValue.replace(/"/g, '""')}"`;
  };

  // Export currently filtered transactions.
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

    // BOM helps Excel display UTF-8 characters correctly.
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

  // Parse CSV while supporting quoted values, commas and escaped quotes.
  const parseCSV = (text) => {
    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const nextChar = text[i + 1];

      if (char === '"' && insideQuotes && nextChar === '"') {
        value += '"';
        i++;
      } else if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === "," && !insideQuotes) {
        row.push(value.trim());
        value = "";
      } else if (
        (char === "\n" || char === "\r") &&
        !insideQuotes
      ) {
        if (char === "\r" && nextChar === "\n") i++;

        row.push(value.trim());

        if (row.some((cell) => cell !== "")) {
          rows.push(row);
        }

        row = [];
        value = "";
      } else {
        value += char;
      }
    }

    if (insideQuotes) {
      throw new Error(
        "The CSV file contains an unclosed quotation mark."
      );
    }

    if (value !== "" || row.length > 0) {
      row.push(value.trim());

      if (row.some((cell) => cell !== "")) {
        rows.push(row);
      }
    }

    return rows;
  };

  // Normalize values for case-insensitive matching.
  const normalize = (value) =>
    String(value ?? "").trim().toLowerCase();

  // Validate dates without relying on the computer's local timezone.
  const isValidDate = (date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return false;
    }

    const [year, month, day] = date.split("-").map(Number);

    const parsed = new Date(
      Date.UTC(year, month - 1, day)
    );

    return (
      parsed.getUTCFullYear() === year &&
      parsed.getUTCMonth() === month - 1 &&
      parsed.getUTCDate() === day
    );
  };

  // Create a consistent key for duplicate detection.
  const getExpenseKey = (expense) =>
    [
      Number(expense.amount),
      normalize(expense.category),
      expense.date,
      normalize(expense.note),
    ].join("|");

  // Read and validate the selected CSV file.
  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];

    setImportError("");
    setImportSummary(null);
    setPreviewRows([]);
    setFileName("");

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setImportError("Please select a CSV file.");
      event.target.value = "";
      return;
    }

    setFileName(file.name);

    const reader = new FileReader();

    reader.onload = (loadEvent) => {
      try {
        const content = String(
          loadEvent.target.result || ""
        ).replace(/^\uFEFF/, "");

        const rows = parseCSV(content);

        if (rows.length < 2) {
          throw new Error(
            "The CSV file does not contain any expense records."
          );
        }

        const headers = rows[0].map((header) =>
          normalize(header)
        );

        const amountIndex = headers.indexOf("amount (inr)");
        const categoryIndex = headers.indexOf("category");
        const dateIndex = headers.indexOf("date");
        const noteIndex = headers.indexOf("note");

        if (
          amountIndex === -1 ||
          categoryIndex === -1 ||
          dateIndex === -1
        ) {
          throw new Error(
            "Invalid CSV format. Required columns: Amount (INR), Category, Date. Note is optional."
          );
        }

        const existingKeys = new Set(
          expenses.map(getExpenseKey)
        );

        const fileKeys = new Set();

        const validCategories = categories.map((category) =>
          typeof category === "string"
            ? category
            : category.name
        );

        const parsedRows = rows.slice(1).map((row, index) => {
          const amountText = row[amountIndex]?.trim() || "";
          const amount = Number(amountText);

          const category =
            row[categoryIndex]?.trim() || "";

          const date = row[dateIndex]?.trim() || "";

          const note =
            noteIndex === -1
              ? ""
              : row[noteIndex]?.trim() || "";

          const expense = {
            amount,
            category,
            date,
            note,
          };

          const errors = [];

          if (
            amountText === "" ||
            !Number.isFinite(amount) ||
            amount <= 0
          ) {
            errors.push("Invalid amount");
          }

          if (!category) {
            errors.push("Category is required");
          } else if (
            !validCategories.some(
              (item) =>
                normalize(item) === normalize(category)
            )
          ) {
            errors.push("Unknown category");
          }

          if (!isValidDate(date)) {
            errors.push("Invalid date (use YYYY-MM-DD)");
          }

          const key = getExpenseKey(expense);

          let isDuplicate = false;

          if (errors.length === 0) {
            if (
              existingKeys.has(key) ||
              fileKeys.has(key)
            ) {
              isDuplicate = true;
            } else {
              fileKeys.add(key);
            }
          }

          return {
            ...expense,
            rowNumber: index + 2,
            errors,
            isDuplicate,
            isValid:
              errors.length === 0 && !isDuplicate,
          };
        });

        setPreviewRows(parsedRows);
      } catch (error) {
        setImportError(
          error.message || "Unable to read this CSV file."
        );
      }
    };

    reader.onerror = () => {
      setImportError("Unable to read the selected file.");
    };

    reader.readAsText(file);
  };

  // Import only valid, nonduplicate expenses.
  const handleImport = () => {
    const validExpenses = previewRows
      .filter((row) => row.isValid)
      .map(({ amount, category, date, note }) => ({
        amount,
        category,
        date,
        note,
      }));

    const duplicateCount = previewRows.filter(
      (row) => row.isDuplicate
    ).length;

    const invalidCount = previewRows.filter(
      (row) => row.errors.length > 0
    ).length;

    if (validExpenses.length === 0) {
      setImportSummary({
        imported: 0,
        duplicates: duplicateCount,
        invalid: invalidCount,
      });
      return;
    }

    if (typeof onImportExpenses !== "function") {
      setImportError(
        "Import functionality is not connected."
      );
      return;
    }

    setIsImporting(true);

    try {
      onImportExpenses(validExpenses);

      setImportSummary({
        imported: validExpenses.length,
        duplicates: duplicateCount,
        invalid: invalidCount,
      });

      setPreviewRows([]);
      setFileName("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      setImportError(
        error.message || "Import failed. Please try again."
      );
    } finally {
      setIsImporting(false);
    }
  };

  // Reset the import interface.
  const closeImport = () => {
    setPreviewRows([]);
    setFileName("");
    setImportError("");
    setImportSummary(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validCount = previewRows.filter(
    (row) => row.isValid
  ).length;

  const duplicateCount = previewRows.filter(
    (row) => row.isDuplicate
  ).length;

  const invalidCount = previewRows.filter(
    (row) => row.errors.length > 0
  ).length;

  return (
    <div className="dashboard-page">
      <section className="welcome-section transactions-heading">
        <div>
          <h1>Transactions</h1>
          <p>
            View, search, filter and manage all your expenses.
          </p>
        </div>

        <div className="transaction-actions">
          <button
            type="button"
            className="import-csv-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={17} />
            Import CSV
          </button>

          <button
            type="button"
            className="export-csv-btn"
            onClick={handleExportCSV}
            disabled={filteredExpenses.length === 0}
          >
            <Download size={17} />
            Export CSV
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileUpload}
            hidden
          />
        </div>
      </section>

      {importError && (
        <div
          className="import-message import-error"
          role="alert"
        >
          <AlertCircle size={18} />
          <span>{importError}</span>

          <button
            type="button"
            onClick={() => setImportError("")}
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {importSummary && (
        <div className="import-summary">
          <h3>Import completed</h3>

          <p>
            <CheckCircle size={16} />
            Imported: {importSummary.imported}
          </p>

          <p>
            Duplicates skipped: {importSummary.duplicates}
          </p>

          <p>
            Invalid rows skipped: {importSummary.invalid}
          </p>

          <button
            type="button"
            onClick={() => setImportSummary(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {previewRows.length > 0 && (
        <section className="csv-preview-section">
          <div className="csv-preview-heading">
            <div>
              <h2>
                <FileSpreadsheet size={20} />
                CSV Import Preview
              </h2>

              <p>{fileName}</p>
            </div>

            <button
              type="button"
              onClick={closeImport}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
          </div>

          <div className="csv-import-stats">
            <span>Valid: {validCount}</span>
            <span>Duplicates: {duplicateCount}</span>
            <span>Invalid: {invalidCount}</span>
          </div>

          <div className="csv-preview-table-wrapper">
            <table className="csv-preview-table">
              <thead>
                <tr>
                  <th>Row</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Note</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {previewRows.map((row) => (
                  <tr key={row.rowNumber}>
                    <td>{row.rowNumber}</td>

                    <td>
                      {Number.isFinite(row.amount)
                        ? `₹${row.amount.toLocaleString("en-IN")}`
                        : "—"}
                    </td>

                    <td>{row.category || "—"}</td>
                    <td>{row.date || "—"}</td>
                    <td>{row.note || "—"}</td>

                    <td>
                      {row.isDuplicate ? (
                        <span className="csv-status duplicate">
                          Duplicate
                        </span>
                      ) : row.errors.length > 0 ? (
                        <span className="csv-status invalid">
                          {row.errors.join(", ")}
                        </span>
                      ) : (
                        <span className="csv-status valid">
                          Valid
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="csv-preview-actions">
            <button
              type="button"
              className="cancel-import-btn"
              onClick={closeImport}
            >
              Cancel
            </button>

            <button
              type="button"
              className="confirm-import-btn"
              onClick={handleImport}
              disabled={validCount === 0 || isImporting}
            >
              <Upload size={16} />
              {isImporting
                ? "Importing..."
                : `Import ${validCount} Expenses`}
            </button>
          </div>
        </section>
      )}

      <section className="summary-card">
        <div className="summary-icon">₹</div>

        <div>
          <p className="summary-label">
            Total Transactions
          </p>

          <h2>{expenses.length}</h2>
          <span>Recorded expenses</span>
        </div>
      </section>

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
        Showing {filteredExpenses.length} of {expenses.length} transactions
      </p>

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
          <p>
            Try changing your search or filter settings.
          </p>
        </div>
      )}
    </div>
  );
}

export default Transactions;
