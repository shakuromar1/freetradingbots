interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'green' | 'red' | 'blue' | 'yellow';
}

export default function StatsCard({ title, value, subtitle, icon, color = 'blue' }: StatsCardProps) {
  const colorMap = {
    green: {
      bg: 'bg-trading-buy/10',
      border: 'border-trading-buy/20',
      text: 'text-trading-buy',
      icon: 'bg-trading-buy/15 text-trading-buy',
    },
    red: {
      bg: 'bg-trading-sell/10',
      border: 'border-trading-sell/20',
      text: 'text-trading-sell',
      icon: 'bg-trading-sell/15 text-trading-sell',
    },
    blue: {
      bg: 'bg-primary-500/10',
      border: 'border-primary-500/20',
      text: 'text-primary-400',
      icon: 'bg-primary-500/15 text-primary-400',
    },
    yellow: {
      bg: 'bg-trading-neutral/10',
      border: 'border-trading-neutral/20',
      text: 'text-trading-neutral',
      icon: 'bg-trading-neutral/15 text-trading-neutral',
    },
  };

  const colors = colorMap[color];

  return (
    <div className={`${colors.bg} border ${colors.border} rounded-xl p-5 animate-fade-in`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors.icon}`}>
          {icon}
        </div>
      </div>
      <h3 className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">{title}</h3>
      <p className={`text-2xl font-bold ${colors.text}`}>{value}</p>
      {subtitle && (
        <p className="text-gray-500 text-xs mt-1">{subtitle}</p>
      )}
    </div>
  );
}
