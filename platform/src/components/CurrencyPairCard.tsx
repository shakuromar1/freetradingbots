import { CurrencyPair } from '@/lib/types';

interface CurrencyPairCardProps {
  pair: CurrencyPair;
}

export default function CurrencyPairCard({ pair }: CurrencyPairCardProps) {
  const isPositive = pair.changePercent > 0;
  const isNeutral = Math.abs(pair.changePercent) < 0.05;

  return (
    <div className="bg-trading-card border border-trading-border rounded-xl p-4 hover:border-primary-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-primary-500/5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-white font-bold">{pair.symbol}</h3>
          <p className="text-gray-500 text-xs">{pair.name}</p>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
          isNeutral
            ? 'bg-gray-500/10 text-gray-400'
            : isPositive
            ? 'bg-trading-buy/10 text-trading-buy'
            : 'bg-trading-sell/10 text-trading-sell'
        }`}>
          {!isNeutral && (
            <svg className={`w-3 h-3 ${isPositive ? '' : 'rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          )}
          {isPositive ? '+' : ''}{pair.changePercent}%
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-2xl font-mono font-bold text-white">{pair.price}</span>
          <span className={`block text-xs mt-1 ${
            isPositive ? 'text-trading-buy' : isNeutral ? 'text-gray-400' : 'text-trading-sell'
          }`}>
            {isPositive ? '+' : ''}{pair.change24h}
          </span>
        </div>
        <div className="text-right">
          <div className="text-gray-500 text-xs">
            <span className="text-trading-buy">{pair.high24h}</span>
            {' / '}
            <span className="text-trading-sell">{pair.low24h}</span>
          </div>
          <div className="text-gray-500 text-xs mt-1">Vol: {pair.volume}</div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-trading-border">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${
            pair.trend === 'bullish' ? 'bg-trading-buy' : pair.trend === 'bearish' ? 'bg-trading-sell' : 'bg-gray-400'
          }`} />
          <span className={`text-xs font-medium capitalize ${
            pair.trend === 'bullish' ? 'text-trading-buy' : pair.trend === 'bearish' ? 'text-trading-sell' : 'text-gray-400'
          }`}>
            {pair.trend}
          </span>
        </div>
      </div>
    </div>
  );
}
