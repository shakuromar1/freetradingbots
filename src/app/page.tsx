import { getDashboardStats, getSignals, getActiveSignals } from "@/lib/data";
import StatCard from "@/components/StatCard";
import SignalCard from "@/components/SignalCard";
import PerformanceChart from "@/components/PerformanceChart";
import Link from "next/link";

export default function Home() {
  const stats = getDashboardStats();
  const signals = getSignals();
  const activeSignals = getActiveSignals();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
        <p className="text-text-secondary text-sm">
          Overview of your trading signal performance
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Win Rate"
          value={`${stats.winRate}%`}
          subtitle={`${stats.winsCount}W / ${stats.lossesCount}L`}
          trend={stats.winRate >= 60 ? "up" : stats.winRate >= 50 ? "neutral" : "down"}
          accentColor="accent-green"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          }
        />
        <StatCard
          title="Total Pips"
          value={stats.totalPips >= 0 ? `+${stats.totalPips}` : `${stats.totalPips}`}
          subtitle="Accumulated profit"
          trend={stats.totalPips >= 0 ? "up" : "down"}
          accentColor="accent-blue"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          }
        />
        <StatCard
          title="Active Signals"
          value={stats.activeSignals}
          subtitle={`of ${stats.totalSignals} total`}
          trend="neutral"
          accentColor="accent-yellow"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          }
        />
        <StatCard
          title="Avg R:R"
          value={stats.avgRiskReward}
          subtitle={`${stats.streakCurrent} ${stats.streakType.toLowerCase()} streak`}
          trend={stats.avgRiskReward >= 2 ? "up" : "neutral"}
          accentColor="accent-green"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          }
        />
      </div>

      <div className="mb-8">
        <PerformanceChart signals={signals} />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Active Signals</h2>
        <Link
          href="/signals"
          className="text-sm text-accent-blue hover:text-accent-blue/80 transition-colors"
        >
          View all signals &rarr;
        </Link>
      </div>

      {activeSignals.length === 0 ? (
        <div className="bg-card-bg border border-card-border rounded-xl p-12 text-center">
          <p className="text-text-secondary">No active signals at the moment</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {activeSignals.map((signal, i) => (
            <div
              key={signal.id}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <SignalCard signal={signal} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
