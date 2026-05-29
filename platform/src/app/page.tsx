import { generateSignals, generateCurrencyPairs, generatePerformanceStats } from '@/data/mockSignals';
import SignalCard from '@/components/SignalCard';
import CurrencyPairCard from '@/components/CurrencyPairCard';
import StatsCard from '@/components/StatsCard';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function Dashboard() {
  const signals = generateSignals(30);
  const pairs = generateCurrencyPairs();
  const stats = generatePerformanceStats(signals);
  const activeSignals = signals.filter(s => s.status === 'ACTIVE');
  const topPairs = pairs.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Trading Dashboard
        </h1>
        <p className="text-gray-400">
          Real-time forex signals and market analysis
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Win Rate"
          value={`${stats.winRate}%`}
          subtitle={`${stats.wins}W / ${stats.losses}L / ${stats.breakeven}BE`}
          color="green"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatsCard
          title="Total Pips"
          value={stats.totalPips > 0 ? `+${stats.totalPips}` : stats.totalPips.toString()}
          subtitle={`Avg: ${stats.avgPips} pips/signal`}
          color={stats.totalPips >= 0 ? 'green' : 'red'}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <StatsCard
          title="Active Signals"
          value={stats.activeSignals}
          subtitle="Currently open"
          color="blue"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          }
        />
        <StatsCard
          title="Profit Factor"
          value={stats.profitFactor}
          subtitle={`Best pair: ${stats.bestPair}`}
          color="yellow"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Active Signals */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Active Signals</h2>
          <Link
            href="/signals"
            className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {activeSignals.slice(0, 6).map(signal => (
            <SignalCard key={signal.id} signal={signal} />
          ))}
        </div>
      </div>

      {/* Currency Pairs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Market Overview</h2>
          <span className="text-gray-500 text-sm">Top currency pairs</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topPairs.map(pair => (
            <CurrencyPairCard key={pair.symbol} pair={pair} />
          ))}
        </div>
      </div>
    </div>
  );
}
