import Link from "next/link";
import { Signal } from "@/lib/types";

function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 1) {
    const diffMins = Math.floor(diffMs / (1000 * 60));
    return `${diffMins}m ago`;
  }
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

export default function SignalCard({ signal }: { signal: Signal }) {
  const isBuy = signal.direction === "BUY";
  const isActive = signal.status === "ACTIVE";
  const isWin = signal.result === "WIN";

  return (
    <Link href={`/signals/${signal.id}`} className="block group">
      <div className="bg-card-bg border border-card-border rounded-xl p-5 hover:border-text-tertiary transition-all hover:shadow-lg hover:shadow-black/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">{signal.pair}</span>
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                isBuy
                  ? "bg-accent-green-dim text-accent-green"
                  : "bg-accent-red-dim text-accent-red"
              }`}
            >
              {signal.direction}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {isActive && (
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse-green" />
                <span className="text-xs font-medium text-accent-green">
                  ACTIVE
                </span>
              </span>
            )}
            {!isActive && signal.result && (
              <span
                className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                  isWin
                    ? "bg-accent-green-dim text-accent-green"
                    : "bg-accent-red-dim text-accent-red"
                }`}
              >
                {signal.result}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-background/50 rounded-lg p-2.5">
            <span className="text-[10px] text-text-tertiary uppercase tracking-wider block">
              Entry
            </span>
            <span className="text-sm font-mono font-semibold">
              {signal.entryPrice}
            </span>
          </div>
          <div className="bg-background/50 rounded-lg p-2.5">
            <span className="text-[10px] text-text-tertiary uppercase tracking-wider block">
              Stop Loss
            </span>
            <span className="text-sm font-mono font-semibold text-accent-red">
              {signal.stopLoss}
            </span>
          </div>
          <div className="bg-background/50 rounded-lg p-2.5">
            <span className="text-[10px] text-text-tertiary uppercase tracking-wider block">
              Take Profit
            </span>
            <span className="text-sm font-mono font-semibold text-accent-green">
              {signal.takeProfit1}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-text-secondary">
          <div className="flex items-center gap-3">
            <span className="bg-hover-bg px-2 py-1 rounded text-text-secondary font-medium">
              {signal.timeframe}
            </span>
            <span>R:R {signal.riskRewardRatio}</span>
          </div>
          <div className="flex items-center gap-3">
            {signal.pipsGain !== null && (
              <span
                className={`font-semibold ${
                  signal.pipsGain >= 0 ? "text-accent-green" : "text-accent-red"
                }`}
              >
                {signal.pipsGain >= 0 ? "+" : ""}
                {signal.pipsGain} pips
              </span>
            )}
            <span>{formatTime(signal.createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
