import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  amount: number;
  differenceText: string;
  difference: number;
  icon?: React.ReactNode;
}

export default function StatCard({ 
  title, 
  amount, 
  differenceText, 
  difference,
  icon 
}: StatCardProps) {
  const isPositive = difference >= 0;

  const formatAmount = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>
      <div className="mb-2">
        <p className="text-2xl font-bold text-gray-900">
          {title.toLowerCase().includes('sales') || title.toLowerCase().includes('price')
            ? formatAmount(amount)
            : amount.toLocaleString('en-IN')}
        </p>
      </div>
      <div className="flex items-center space-x-1">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-500" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-500" />
        )}
        <span
          className={`text-sm font-medium ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {differenceText}
        </span>
      </div>
    </div>
  );
}

