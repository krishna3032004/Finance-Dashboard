'use client';

import { useFinance } from '@/app/context/FinanceContext';

export default function Insights() {
  const { getTotalIncome, getTotalExpenses, getHighestSpendingCategory, getSpendingByCategory, getMonthlyTrend } = useFinance();

  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const highestCategory = getHighestSpendingCategory();
  const avgMonthlyExpense = getMonthlyTrend().length > 0 ? (expenses / getMonthlyTrend().length).toFixed(2) : 0;
  const savingsRate = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0;
  const spendingByCategory = getSpendingByCategory();

  const insights = [
    {
      title: 'Highest Spending Category',
      value: highestCategory ? highestCategory.name : 'N/A',
      description: highestCategory ? `$${highestCategory.value.toLocaleString()}` : 'No expenses yet',
      emoji: '🏆',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20',
      delay: '0s',
    },
    {
      title: 'Average Monthly Expense',
      value: `$${parseFloat(avgMonthlyExpense).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      description: 'Based on available data',
      emoji: '�',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20',
      delay: '0.1s',
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      description: savingsRate > 0 ? 'You are saving money!' : 'Expenses exceed income',
      emoji: '💰',
      color: savingsRate > 0 ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600',
      bgColor: savingsRate > 0 ? 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20' : 'from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20',
      delay: '0.2s',
    },
    {
      title: 'Total Categories',
      value: spendingByCategory.length,
      description: 'Spending categories tracked',
      emoji: '📂',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20',
      delay: '0.3s',
    },
  ];

  return (
    <div className="bg-linear-to-br from-white to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl p-6 transform transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:shadow-indigo-500/20 hover:border-indigo-300 dark:hover:border-indigo-600 hover:ring-1 hover:ring-indigo-200 dark:hover:ring-indigo-800">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-linear-to-r from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white text-lg font-bold">💭</span>
        </div>
        <h2 className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
          Key Insights
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`bg-linear-to-br ${insight.bgColor} rounded-xl p-6 shadow-lg transform transition-all duration-500 hover:scale-110 hover:shadow-2xl border border-gray-200 dark:border-gray-600 animate-fade-in`}
            style={{ animationDelay: insight.delay }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{insight.title}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{insight.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{insight.description}</p>
              </div>
              <div className={`w-12 h-12 bg-linear-to-br ${insight.color} rounded-lg flex items-center justify-center shadow-lg animate-pulse`}>
                <span className="text-xl">{insight.emoji}</span>
              </div>
            </div>

            {/* Progress bar for savings rate */}
            {insight.title === 'Savings Rate' && (
              <div className="mt-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-1000 ${
                      savingsRate > 0 ? 'bg-linear-to-r from-green-400 to-green-600' : 'bg-linear-to-r from-red-400 to-red-600'
                    }`}
                    style={{ width: `${Math.min(Math.abs(savingsRate), 100)}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Additional Insights */}
      <div className="mt-8 pt-6 border-t border-gray-300 dark:border-gray-600">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
          <span className="mr-2">📊</span>
          Financial Analysis
        </h3>
        <div className="space-y-4">
          {income > 0 && (
            <div className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 animate-slide-in-left">
              <span className="text-green-500 mr-3 text-lg">💰</span>
              <div>
                <p className="text-gray-700 dark:text-gray-300">
                  Your total income is <span className="font-bold text-green-600">${income.toLocaleString()}</span>
                </p>
              </div>
            </div>
          )}
          {expenses > 0 && (
            <div className="flex items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800 animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
              <span className="text-red-500 mr-3 text-lg">💸</span>
              <div>
                <p className="text-gray-700 dark:text-gray-300">
                  Your total expenses are <span className="font-bold text-red-600">${expenses.toLocaleString()}</span>
                </p>
              </div>
            </div>
          )}
          {income - expenses > 0 && (
            <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              <span className="text-blue-500 mr-3 text-lg">📈</span>
              <div>
                <p className="text-gray-700 dark:text-gray-300">
                  Net balance: <span className="font-bold text-blue-600">+${(income - expenses).toLocaleString()}</span>
                </p>
              </div>
            </div>
          )}
          {highestCategory && (
            <div className="flex items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
              <span className="text-purple-500 mr-3 text-lg">⭐</span>
              <div>
                <p className="text-gray-700 dark:text-gray-300">
                  Your biggest spending category is <span className="font-bold text-purple-600">{highestCategory.name}</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Animated background elements */}
      <div className="absolute top-4 right-4 w-16 h-16 bg-linear-to-r from-indigo-400/10 to-blue-400/10 rounded-full blur-lg animate-pulse"></div>
    </div>
  );
}
