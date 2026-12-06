# 💸 ExpenseFlow — Personal Expense Tracker

A modern, responsive expense tracking application built with **React and Vite**. ExpenseFlow helps you manage daily expenses, organize spending by category, monitor budgets, and understand your financial habits through interactive analytics.

\<p align="center">
&#x20; \<a href="[https://expense-tracker-wine-one-66.vercel.app/](https://expense-tracker-wine-one-66.vercel.app/)">
&#x20;   \<strong>🚀 View Live Demo\</strong>
&#x20; \</a>
\</p>

---

## ✨ Features

### 📊 Dashboard

- Overview of total expenses and monthly spending.
- Average transaction amount.
- Transaction count and spending summaries.
- Multiple dashboard views: Overview, Spending, Trends, and Insights.

### 💳 Expense Management

- Add new expenses.
- Edit existing transactions.
- Duplicate expenses.
- Delete expenses with confirmation.
- Search expenses by category or note.
- Filter transactions by category and date.
- Sort by date and amount.

### 🗂️ Category Management

- Create custom expense categories.
- Rename existing categories.
- Automatically update expense references when a category is renamed.
- Prevent deletion of categories that are currently being used by expenses.

### 🎯 Budget Management

- Set and update monthly budgets.
- Track spending against your budget.
- View remaining budget.
- Receive warnings when spending approaches or exceeds the budget.

### 📈 Analytics

- Interactive spending charts.
- Monthly expense comparisons.
- Category-wise spending breakdown.
- Spending summaries and insights.

### 🎨 User Experience

- Clean, modern dashboard interface.
- Light and dark themes.
- Responsive layout.
- Collapsible sidebar navigation.
- Data persistence using browser localStorage.

---

## 🛠️ Tech Stack

| Technology   | Purpose                           |
| ------------ | --------------------------------- |
| React        | User interface                    |
| Vite         | Development server and build tool |
| JavaScript   | Application logic                 |
| React Router | Page navigation                   |
| CSS3         | Styling and responsive design     |
| Lucide React | Icons                             |
| Recharts     | Data visualization                |
| localStorage | Browser-based data persistence    |

---

## 🚀 Getting Started

Follow these instructions to run ExpenseFlow locally.

### Prerequisites

- [Node.js](https://nodejs.org/) installed.
- npm package manager.
- Git installed.

### 1. Clone the repository

```bash
git clone https://github.com/Niksith/expense-tracker.git
```

### 2. Navigate to the project folder

```bash
cd expense-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local URL shown in your terminal, usually:

```text
http://localhost:5173
```

---

## 📁 Project Structure

```text
expense-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── expenses/
│   │   ├── analytics/
│   │   ├── budget/
│   │   └── common/
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── BudgetPage.jsx
│   │   ├── CategoriesPage.jsx
│   │   └── SettingsPage.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

---

## 💾 Data Storage

ExpenseFlow currently uses browser **localStorage** to save:

- Expense records
- Custom categories
- Monthly budget
- Theme preference

**Note:** Data is stored locally in the browser. It is not synchronized between different browsers or devices.

---

## 🌐 Live Deployment

The application is deployed using Vercel.

🔗 **Live Application:** [https://expense-tracker-wine-one-66.vercel.app/](https://expense-tracker-wine-one-66.vercel.app/)

📦 **GitHub Repository:** [https://github.com/Niksith/expense-tracker](https://github.com/Niksith/expense-tracker)

---

## 🗺️ Future Improvements

Planned enhancements for upcoming development milestones:

- [ ] Advanced monthly and yearly financial reports
- [ ] CSV export and import
- [ ] Data backup and restore
- [ ] Improved notifications and user feedback
- [ ] More detailed spending insights
- [ ] Further mobile experience improvements
- [ ] Cloud storage and account synchronization

---

## 👨‍💻 Author

**ExpenseFlow** is a personal project developed to explore modern frontend development, React component architecture, state management, data visualization, and responsive UI design.

---

\<p align="center">
&#x20; ⭐ If you find this project useful, consider giving the repository a star!
\</p>
