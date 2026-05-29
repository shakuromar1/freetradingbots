import { generateSignals, generatePerformanceStats } from '@/data/mockSignals';

export const dynamic = 'force-dynamic';

export default function HistoryPage() {
  const signals = generateSignals(30);
  const stats = generatePerformanceStats(signals);
  const closedSignals = signals.filter(s => s.status === 'CLOSED');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Signal History</h1>
        <p className="text-gray-400">Performance tracking and historical signal analysis</p>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-trading-card border border-trading-border rounded-xl p-5">
          <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">Total Signals</h3>
          <p className="text-3xl font-bold text-white">{stats.totalSignals}</p>
        </div>
        <div className="bg-trading-card border border-trading-border rounded-xl p-5">
          <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">Win Rate</h3>
          <p className="text-3xl font-bold text-trading-buy">{stats.winRate}%</p>
          <div className="w-full h-2 bg-gray-700 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-trading-buy rounded-full" style={{ width: `${stats.winRate}%` }} />
          </div>
        </div>
        <div className="bg-trading-card border border-trading-border rounded-xl p-5">
          <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">Total Pips</h3>
          <p className={`text-3xl font-bold ${stats.totalPips >= 0 ? 'text-trading-buy' : 'text-trading-sell'}`}>
            {stats.totalPips > 0 ? '+' : ''}{stats.totalPips}
          </p>
        </div>
        <div className="bg-trading-card border border-trading-border rounded-xl p-5">
          <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">Profit Factor</h3>
          <p className="text-3xl font-bold text-trading-neutral">{stats.profitFactor}</p>
        </div>
      </div>

      {/* Win/Loss Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-trading-buy/10 border border-trading-buy/20 rounded-xl p-5 text-center">
          <p className="text-4xl font-bold text-trading-buy mb-1">{stats.wins}</p>
          <p className="text-trading-buy/70 text-sm font-medium">Winning Trades</p>
        </div>
        <div className="bg-trading-sell/10 border border-trading-sell/20 rounded-xl p-5 text-center">
          <p className="text-4xl font-bold text-trading-sell mb-1">{stats.losses}</p>
          <p className="text-trading-sell/70 text-sm font-medium">Losing Trades</p>
        </div>
        <div className="bg-gray-500/10 border border-gray-500/20 rounded-xl p-5 text-center">
          <p className="text-4xl font-bold text-gray-400 mb-1">{stats.breakeven}</p>
          <p className="text-gray-500 text-sm font-medium">Breakeven</p>
        </div>
      </div>

      {/* Signal History Table */}
      <div className="bg-trading-card border border-trading-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-trading-border">
          <h2 className="text-lg font-bold text-white">Closed Signals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-trading-border">
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Signal</th>
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Pair</th>
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Type</th>
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Entry</th>
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Exit</th>
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Pips</th>
                <th className="text-left text-gray-500 text-xs font-medium uppercase tracking-wider px-5 py-3">Result</th>
              </tr>
            </thead>
            <tbody>
              {closedSignals.map(signal => (
                <tr key={signal.id} className="border-b border-trading-border/50 hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3">
                    <span className="text-gray-400 text-sm font-mono">{signal.id}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-white text-sm font-medium">{signal.pair}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      signal.type === 'BUY'
                        ? 'bg-trading-buy/15 text-trading-buy'
                        : 'bg-trading-sell/15 text-trading-sell'
                    }`}>
                      {signal.type}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-gray-300 text-sm font-mono">{signal.entryPrice}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-gray-300 text-sm font-mono">{signal.currentPrice}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-sm font-bold ${
                      signal.pips > 0 ? 'text-trading-buy' : signal.pips < 0 ? 'text-trading-sell' : 'text-gray-400'
                    }`}>
                      {signal.pips > 0 ? '+' : ''}{signal.pips}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      signal.result === 'WIN'
                        ? 'bg-trading-buy/15 text-trading-buy'
                        : signal.result === 'LOSS'
                        ? 'bg-trading-sell/15 text-trading-sell'
                        : 'bg-gray-500/15 text-gray-400'
                    }`}>
                      {signal.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
