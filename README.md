# TrackExpense — Personal Expense Tracker

A modern, responsive personal finance application built with React and Vite. TrackExpense helps users manage daily expenses, organize spending categories, monitor monthly budgets, and understand their spending habits through interactive analytics.

## Live Demo

[View TrackExpense](https://expense-tracker-wine-one-66.vercel.app/)

## GitHub Repository

[github.com/Niksith/expense-tracker](https://github.com/Niksith/expense-tracker)

## Features

### Dashboard
- Overview of total expenses, monthly spending, and transactions
- Dashboard tabs for Overview, Spending, Trends, and Insights
- Recent expense summaries

### Expense Management
- Add new expenses
- Edit existing expenses
- Duplicate expenses
- View complete expense details
- Delete expenses with a confirmation dialog
- Input validation and expense notes
- Search, filter, and sort transactions

### Data Import & Export
- Import expenses from CSV files
- Preview CSV data before importing
- Validate amounts, categories, and dates
- Detect duplicate transactions
- Display import summaries showing successful, duplicate, and invalid records
- Export all recorded expenses to CSV
- Export currently filtered transactions to CSV
- Excel-compatible UTF-8 encoding
- Safe CSV formatting to protect against spreadsheet formula injection

### Category Management
- Add custom expense categories
- Rename existing categories
- Delete unused categories
- Prevent deletion of categories currently assigned to expenses

### Budget Management
- Set and update monthly budgets
- Track current-month spending
- View remaining budget
- Monitor budget progress and spending warnings

### Analytics
- Monthly spending charts
- Category-wise spending breakdown
- Total and average spending insights
- Highest spending category

### User Experience
- Responsive layout
- Light and dark themes
- Sidebar navigation
- Toast notifications
- Interactive modals and confirmation dialogs

## Tech Stack

- React
- Vite
- JavaScript
- React Router
- CSS3
- Lucide React
- Recharts
- Browser Local Storage

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Niksith/expense-tracker.git
```

### 2. Open the project folder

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

Open the local URL displayed in your terminal.

## Production Build

To create an optimized production build:

```bash
npm run build
```

## Project Structure

```text
expense-tracker/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── expenses/
│   │   ├── analytics/
│   │   ├── budget/
│   │   └── common/
│   ├── hooks/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Data Storage

TrackExpense currently uses browser Local Storage to save expenses, categories, budgets, and theme preferences.

Data is stored locally in the browser. It does not automatically synchronize between different browsers or devices.

## Future Improvements

- Export expenses to PDF
- Improved data visualization
- Cloud storage and synchronization
- Additional financial insights
- Recurring expense management
- Advanced data backup and restore
- Shared expense tracking and group management

## Deployment

The application is deployed using Vercel and connected to the GitHub repository for automatic deployments.

## Author

Developed as a personal expense tracking project.