import { ForexSignal } from '@/lib/types';

interface SignalCardProps {
  signal: ForexSignal;
}

export default function SignalCard({ signal }: SignalCardProps) {
  const isBuy = signal.type === 'BUY';
  const isActive = signal.status === 'ACTIVE';
  const isWin = signal.result === 'WIN';
  const isLoss = signal.result === 'LOSS';

  const timeAgo = getTimeAgo(signal.createdAt);

  return (
    <div className={`bg-trading-card border rounded-xl p-5 transition-all duration-300 hover:shadow-xl animate-fade-in ${
      isActive ? 'border-primary-500/30 shadow-lg shadow-primary-500/5' : 'border-trading-border hover:border-trading-border/80'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider ${
            isBuy
              ? 'bg-trading-buy/15 text-trading-buy border border-trading-buy/20'
              : 'bg-trading-sell/15 text-trading-sell border border-trading-sell/20'
          }`}>
            {signal.type}
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">{signal.pair}</h3>
            <span className="text-gray-500 text-xs">{signal.timeframe}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            isActive
              ? 'bg-primary-500/15 text-primary-400 border border-primary-500/20'
              : isWin
              ? 'bg-trading-buy/15 text-trading-buy border border-trading-buy/20'
              : isLoss
              ? 'bg-trading-sell/15 text-trading-sell border border-trading-sell/20'
              : 'bg-gray-500/15 text-gray-400 border border-gray-500/20'
          }`}>
            {signal.status}
          </span>
          <span className="text-gray-500 text-xs">{timeAgo}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <PriceBlock label="Entry" value={signal.entryPrice} />
        <PriceBlock label="Take Profit" value={signal.takeProfit} color="text-trading-buy" />
        <PriceBlock label="Stop Loss" value={signal.stopLoss} color="text-trading-sell" />
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-trading-border">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 text-xs">Confidence</span>
            <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  signal.confidence >= 80 ? 'bg-trading-buy' : signal.confidence >= 60 ? 'bg-trading-neutral' : 'bg-trading-sell'
                }`}
                style={{ width: `${signal.confidence}%` }}
              />
            </div>
            <span className="text-gray-400 text-xs font-medium">{signal.confidence}%</span>
          </div>
          <RiskBadge level={signal.riskLevel} />
        </div>
        <div className={`text-sm font-bold ${
          signal.pips > 0 ? 'text-trading-buy' : signal.pips < 0 ? 'text-trading-sell' : 'text-gray-400'
        }`}>
          {signal.pips > 0 ? '+' : ''}{signal.pips} pips
        </div>
      </div>
    </div>
  );
}

function PriceBlock({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className="bg-trading-bg/50 rounded-lg p-2.5">
      <span className="text-gray-500 text-xs block mb-1">{label}</span>
      <span className={`text-sm font-mono font-semibold ${color || 'text-white'}`}>
        {value}
      </span>
    </div>
  );
}

function RiskBadge({ level }: { level: string }) {
  const colors = {
    LOW: 'text-trading-buy bg-trading-buy/10',
    MEDIUM: 'text-trading-neutral bg-trading-neutral/10',
    HIGH: 'text-trading-sell bg-trading-sell/10',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[level as keyof typeof colors] || colors.MEDIUM}`}>
      {level}
    </span>
  );
}

function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
