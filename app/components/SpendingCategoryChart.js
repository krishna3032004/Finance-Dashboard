'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '@/app/context/FinanceContext';

const COLORS = [
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7',
  '#06b6d4', '#0891b2', '#0e7490', '#0369a1',
  '#10b981', '#059669', '#047857', '#065f46'
];

export default function SpendingCategoryChart() {
  const { getSpendingByCategory } = useFinance();

  const data = getSpendingByCategory();

  if (data.length === 0) {
    return (
      <div className='bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 border border-gray-200 dark:border-gray-700'>
        <div className='animate-pulse'>
          <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">No spending data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl p-4 sm:p-6 transition-all duration-300 border border-gray-200 dark:border-gray-700'>
      <div className='flex items-center space-x-3 mb-6'>
        <div className='w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center'>
          <span className="text-white text-lg font-bold">◔</span>
        </div>
        <h2 className='text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent'>
          Spending by Category
        </h2>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <defs>
              {COLORS.map((color, index) => (
                <radialGradient key={`gradient-${index}`} id={`pieGradient${index}`}>
                  <stop offset="0%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.4} />
                </radialGradient>
              ))}
            </defs>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              animationBegin={0}
              animationDuration={1000}
              className="drop-shadow-lg"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`url(#pieGradient${index % COLORS.length})`}
                  stroke="#fff"
                  strokeWidth={2}
                  className="hover:opacity-80 transition-opacity duration-300"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                fontWeight: '600',
                color: '#374151',
              }}
              formatter={(value, name) => [
                `$${value.toLocaleString()}`,
                `${name} 💰`
              ]}
              labelStyle={{ color: '#374151', fontWeight: 'bold' }}
            />
            <Legend
              wrapperStyle={{
                paddingTop: '20px',
                fontWeight: '500'
              }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Animated background elements */}
        <div className="absolute top-4 right-4 w-16 h-16 bg-linear-to-r from-purple-400/10 to-indigo-400/10 rounded-full blur-lg animate-pulse"></div>
      </div>
    </div>
  );
}
