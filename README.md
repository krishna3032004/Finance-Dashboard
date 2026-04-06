# Finance Dashboard UI

A clean and interactive finance dashboard interface built with **Next.js**, **JavaScript**, and **Tailwind CSS**. This project demonstrates a complete financial management system with role-based access, interactive visualizations, and state management.

## 🎯 Project Overview

This Finance Dashboard is designed to help users track and understand their financial activity. It provides a comprehensive overview of income, expenses, spending patterns, and key financial insights in an intuitive, responsive interface.

### Key Features

✅ **Dashboard Overview**
- Summary cards displaying Total Balance, Income, and Expenses
- Time-based visualization (Monthly trend chart)
- Categorical visualization (Spending breakdown pie chart)

✅ **Transactions Section**
- Comprehensive transaction list with detailed information
- Search functionality across description and category
- Filter by transaction type (Income/Expense/All)
- Multiple sorting options (Date, Amount High-to-Low, Amount Low-to-High)
- Responsive table design with proper data formatting

✅ **Role-Based Access Control**
- **Viewer Mode**: View and analyze data only
- **Admin Mode**: Full control to add and delete transactions
- Easy role switching with visual indicators

✅ **Insights Section**
- Highest spending category analysis
- Monthly expense trends
- Savings rate calculation
- Spending category distribution
- Detailed financial analysis and recommendations

✅ **User Experience**
- Dark mode / Light mode toggle
- Fully responsive design (mobile, tablet, desktop)
- Graceful handling of empty data states
- Smooth transitions and hover effects
- Local storage persistence

✅ **State Management**
- Context API implementation for global state
- Transaction management (CRUD operations)
- Filter and search state handling
- User preferences persistence

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Navigate to the project directory:
```bash
cd finance-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
finance-dashboard/
├── app/
│   ├── components/
│   │   ├── Header.js
│   │   ├── SummaryCards.js
│   │   ├── BalanceTrendChart.js
│   │   ├── SpendingCategoryChart.js
│   │   ├── TransactionsTable.js
│   │   ├── Insights.js
│   │   └── AddTransactionForm.js
│   ├── context/
│   │   └── FinanceContext.js
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── public/
├── package.json
└── README.md
```

## 🚀 Run the App

```bash
npm run dev
```

Built as a Frontend Developer Internship Assignment.
