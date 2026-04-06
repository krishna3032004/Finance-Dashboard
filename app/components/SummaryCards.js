import { useFinance } from '@/app/context/FinanceContext';

export default function SummaryCards() {
  const { getTotalBalance, getTotalIncome, getTotalExpenses } = useFinance();

  const balance = getTotalBalance();
  const income = getTotalIncome();
  const expenses = getTotalExpenses();

  const cards = [
    {
      title: 'Total Balance',
      value: `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: '⚖',
      bgColor: 'bg-gradient-to-br from-cyan-500 to-blue-600',
      shadowColor: 'shadow-cyan-500/25',
      trend: balance >= 0 ? 'positive' : 'negative',
    },
    {
      title: 'Total Income',
      value: `$${income.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: '↗',
      bgColor: 'bg-gradient-to-br from-emerald-500 to-teal-600',
      shadowColor: 'shadow-emerald-500/25',
      trend: 'positive',
    },
    {
      title: 'Total Expenses',
      value: `$${expenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: '↘',
      bgColor: 'bg-gradient-to-br from-rose-500 to-pink-600',
      shadowColor: 'shadow-rose-500/25',
      trend: 'negative',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.bgColor} ${card.shadowColor} rounded-xl shadow-xl p-4 sm:p-6 text-white transition-all duration-300 cursor-pointer group relative overflow-hidden border border-white/20 hover:border-white/40`}
        >
          {/* Animated background pattern */}
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/15 rounded-full blur-lg animate-pulse"></div>
          </div>

          <div className="relative z-10 flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm opacity-90 mb-2 font-medium tracking-wide">{card.title}</p>
              <p className="text-2xl sm:text-3xl font-bold mb-1 drop-shadow-lg">{card.value}</p>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${card.trend === 'positive' ? 'bg-green-300' : 'bg-red-300'} animate-pulse`}></div>
                <span className="text-xs opacity-75">
                  {card.trend === 'positive' ? 'Growing' : 'Spending'}
                </span>
              </div>
            </div>
            <div className="text-4xl sm:text-5xl opacity-80 drop-shadow-lg">
              {card.icon}
            </div>
          </div>

          {/* Progress bar animation */}
          <div className="absolute bottom-0 left-0 h-1 bg-white/30 rounded-b-xl">
            <div className="h-full bg-white/60 rounded-b-xl animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
