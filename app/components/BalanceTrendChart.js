'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useFinance } from '@/app/context/FinanceContext';

export default function BalanceTrendChart() {
  const { getMonthlyTrend } = useFinance();

  const data = getMonthlyTrend();

  if (data.length === 0) {
    return (
      <div className='bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 border border-gray-200 dark:border-gray-700'>
        <div className='animate-pulse'>
          <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">No data available for trend chart</p>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl p-4 sm:p-6 transition-all duration-300 border border-gray-200 dark:border-gray-700'>
      <div className='flex items-center space-x-3 mb-8'>
        <div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center'>
          <span className="text-white text-lg font-bold">↗</span>
        </div>
        <h2 className='text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>
          Monthly Trend
        </h2>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 60 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e0e0e0"
              className="dark:stroke-gray-600"
              opacity={0.3}
            />
            <XAxis
              dataKey="month"
              stroke="#666"
              className="dark:stroke-gray-400"
              fontSize={12}
              tick={{ fill: '#666', angle: -45, textAnchor: 'end', height: 80 }}
              interval={0}
            />
            <YAxis
              stroke="#666"
              className="dark:stroke-gray-400"
              fontSize={12}
              tick={{ fill: '#666' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                fontWeight: '600',
              }}
              formatter={(value, name) => [
                `$${value.toLocaleString()}`,
                name === 'income' ? '💰 Income' : '💸 Expense'
              ]}
              labelStyle={{ color: '#374151', fontWeight: 'bold' }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="rect"
            />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#06b6d4"
              strokeWidth={3}
              dot={{ r: 6, fill: '#06b6d4', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 8, fill: '#06b6d4', strokeWidth: 2, stroke: '#fff', className: 'animate-pulse' }}
              name="Income"
              fill="url(#incomeGradient)"
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#f43f5e"
              strokeWidth={3}
              dot={{ r: 6, fill: '#f43f5e', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 8, fill: '#f43f5e', strokeWidth: 2, stroke: '#fff', className: 'animate-pulse' }}
              name="Expense"
              fill="url(#expenseGradient)"
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Animated background elements */}
        <div className="absolute top-4 right-4 w-16 h-16 bg-linear-to-r from-blue-400/10 to-indigo-400/10 rounded-full blur-lg animate-pulse"></div>
      </div>
    </div>
  );
}
