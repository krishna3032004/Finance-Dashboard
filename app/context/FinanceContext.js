'use client';

import React, { createContext, useState, useContext, useEffect } from 'react';

const FinanceContext = createContext();

export const mockTransactions = [
  // January
  { id: 1, date: '2024-01-05', amount: 3000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 2, date: '2024-01-10', amount: 150, category: 'Groceries', type: 'expense', description: 'Weekly grocery shopping' },
  { id: 3, date: '2024-01-15', amount: 500, category: 'Entertainment', type: 'expense', description: 'Movie tickets and dinner' },
  { id: 4, date: '2024-01-20', amount: 200, category: 'Utilities', type: 'expense', description: 'Electricity bill' },
  { id: 5, date: '2024-01-25', amount: 400, category: 'Shopping', type: 'expense', description: 'Clothing and accessories' },
  
  // February
  { id: 6, date: '2024-02-05', amount: 3000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 7, date: '2024-02-08', amount: 1500, category: 'Salary', type: 'income', description: 'Freelance project' },
  { id: 8, date: '2024-02-10', amount: 200, category: 'Groceries', type: 'expense', description: 'Grocery shopping' },
  { id: 9, date: '2024-02-14', amount: 800, category: 'Utilities', type: 'expense', description: 'Electricity and water bills' },
  { id: 10, date: '2024-02-18', amount: 350, category: 'Entertainment', type: 'expense', description: 'Gaming subscription and movies' },
  { id: 11, date: '2024-02-21', amount: 100, category: 'Dining', type: 'expense', description: 'Café and snacks' },
  
  // March
  { id: 12, date: '2024-03-05', amount: 3000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 13, date: '2024-03-09', amount: 300, category: 'Groceries', type: 'expense', description: 'Grocery shopping' },
  { id: 14, date: '2024-03-12', amount: 600, category: 'Healthcare', type: 'expense', description: 'Doctor visit and medicines' },
  { id: 15, date: '2024-03-16', amount: 250, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: 16, date: '2024-03-22', amount: 350, category: 'Transportation', type: 'expense', description: 'Gas and vehicle maintenance' },
  { id: 17, date: '2024-03-28', amount: 450, category: 'Dining', type: 'expense', description: 'Restaurant meals' },
  
  // April
  { id: 18, date: '2024-04-05', amount: 3000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 19, date: '2024-04-08', amount: 1200, category: 'Salary', type: 'income', description: 'Bonus' },
  { id: 20, date: '2024-04-12', amount: 200, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: 21, date: '2024-04-15', amount: 750, category: 'Utilities', type: 'expense', description: 'Electricity and internet' },
  { id: 22, date: '2024-04-18', amount: 600, category: 'Healthcare', type: 'expense', description: 'Doctor visit and medicines' },
  { id: 23, date: '2024-04-25', amount: 400, category: 'Shopping', type: 'expense', description: 'New shoes and accessories' },
  
  // May
  { id: 24, date: '2024-05-05', amount: 3000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 25, date: '2024-05-06', amount: 250, category: 'Dining', type: 'expense', description: 'Restaurant meals' },
  { id: 26, date: '2024-05-10', amount: 180, category: 'Groceries', type: 'expense', description: 'Café and snacks' },
  { id: 27, date: '2024-05-16', amount: 500, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
  { id: 28, date: '2024-05-20', amount: 320, category: 'Transportation', type: 'expense', description: 'Fuel and parking' },
  { id: 29, date: '2024-05-28', amount: 600, category: 'Shopping', type: 'expense', description: 'Clothing and books' },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [role, setRole] = useState('viewer');
  const [filteredTransactions, setFilteredTransactions] = useState(mockTransactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [darkMode, setDarkMode] = useState(false);

  // Load persisted data from localStorage
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedRole = localStorage.getItem('role');
    const savedDarkMode = localStorage.getItem('darkMode');

    // Only use saved transactions if they have data, otherwise use mockTransactions
    if (savedTransactions) {
      try {
        const parsed = JSON.parse(savedTransactions);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTransactions(parsed);
        }
      } catch (e) {
        console.log('Invalid saved transactions, using defaults');
      }
    }
    if (savedRole) setRole(savedRole);
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Apply filters and search
  useEffect(() => {
    let filtered = transactions;

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }

    // Search query
    if (searchQuery) {
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'date') {
      filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'amount-high') {
      filtered = [...filtered].sort((a, b) => b.amount - a.amount);
    } else if (sortBy === 'amount-low') {
      filtered = [...filtered].sort((a, b) => a.amount - b.amount);
    }

    setFilteredTransactions(filtered);
  }, [transactions, searchQuery, filterType, sortBy]);

  const addTransaction = (transaction) => {
    if (role === 'admin') {
      const newTransaction = {
        id: Math.max(...transactions.map(t => t.id), 0) + 1,
        ...transaction,
      };
      setTransactions([...transactions, newTransaction]);
    }
  };

  const editTransaction = (id, updatedData) => {
    if (role === 'admin') {
      setTransactions(transactions.map(t => (t.id === id ? { ...t, ...updatedData } : t)));
    }
  };

  const deleteTransaction = (id) => {
    if (role === 'admin') {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const getTotalBalance = () => {
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    return income - expenses;
  };

  const getTotalIncome = () => {
    return transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpenses = () => {
    return transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  };

  const getSpendingByCategory = () => {
    const spending = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      });
    return Object.entries(spending).map(([name, value]) => ({ name, value }));
  };

  const getMonthlyTrend = () => {
    // Return hardcoded fake data to test the chart
    return [
      { month: 'Jan', income: 3000, expense: 1250 },
      { month: 'Feb', income: 4500, expense: 1850 },
      { month: 'Mar', income: 3000, expense: 1900 },
      { month: 'Apr', income: 4200, expense: 2050 },
      { month: 'May', income: 3000, expense: 1750 },
    ];
  };

  const getHighestSpendingCategory = () => {
    const spending = getSpendingByCategory();
    return spending.length > 0 ? spending.reduce((max, curr) => (curr.value > max.value ? curr : max)) : null;
  };

  const value = {
    transactions,
    filteredTransactions,
    role,
    setRole,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    darkMode,
    setDarkMode,
    addTransaction,
    editTransaction,
    deleteTransaction,
    getTotalBalance,
    getTotalIncome,
    getTotalExpenses,
    getSpendingByCategory,
    getMonthlyTrend,
    getHighestSpendingCategory,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
