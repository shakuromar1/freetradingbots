import { getSignalById, getSignals } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return getSignals().map((s) => ({ id: s.id }));
}

export default async function SignalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const signal = getSignalById(id);

  if (!signal) {
    notFound();
  }

  const isBuy = signal.direction === "BUY";
  const isActive = signal.status === "ACTIVE";

  const slPips = Math.abs(signal.entryPrice - signal.stopLoss);
  const tp1Pips = Math.abs(signal.takeProfit1 - signal.entryPrice);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/signals"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-foreground mb-6 transition-colors"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to Signals
      </Link>

      <div className="bg-card-bg border border-card-border rounded-xl overflow-hidden">
        <div className="p-6 border-b border-card-border">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold">{signal.pair}</h1>
            <span
              className={`px-3 py-1 rounded-lg text-sm font-bold ${
                isBuy
                  ? "bg-accent-green-dim text-accent-green"
                  : "bg-accent-red-dim text-accent-red"
              }`}
            >
              {signal.direction}
            </span>
            {isActive ? (
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse-green" />
                <span className="text-sm font-medium text-accent-green">
                  ACTIVE
                </span>
              </span>
            ) : (
              <span
                className={`px-3 py-1 rounded-lg text-sm font-bold ${
                  signal.result === "WIN"
                    ? "bg-accent-green-dim text-accent-green"
                    : signal.result === "LOSS"
                      ? "bg-accent-red-dim text-accent-red"
                      : "bg-accent-yellow-dim text-accent-yellow"
                }`}
              >
                {signal.result ?? "PENDING"}
              </span>
            )}
            <span className="bg-hover-bg px-3 py-1 rounded-lg text-sm text-text-secondary font-medium">
              {signal.timeframe}
            </span>
          </div>
          <p className="text-sm text-text-secondary">
            Opened{" "}
            {new Date(signal.createdAt).toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
            {signal.closedAt &&
              ` \u2022 Closed ${new Date(signal.closedAt).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}`}
          </p>
        </div>

        <div className="p-6 border-b border-card-border">
          <h2 className="text-sm font-medium text-text-secondary mb-4 uppercase tracking-wider">
            Price Levels
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <PriceLevel label="Entry Price" value={signal.entryPrice} />
            <PriceLevel
              label="Stop Loss"
              value={signal.stopLoss}
              color="text-accent-red"
              subtext={`${(slPips * (signal.pair.includes("JPY") ? 100 : 10000)).toFixed(1)} pips`}
            />
            <PriceLevel
              label="Take Profit 1"
              value={signal.takeProfit1}
              color="text-accent-green"
              subtext={`${(tp1Pips * (signal.pair.includes("JPY") ? 100 : 10000)).toFixed(1)} pips`}
            />
            {signal.takeProfit2 && (
              <PriceLevel
                label="Take Profit 2"
                value={signal.takeProfit2}
                color="text-accent-green"
              />
            )}
            {signal.takeProfit3 && (
              <PriceLevel
                label="Take Profit 3"
                value={signal.takeProfit3}
                color="text-accent-green"
              />
            )}
            {signal.currentPrice && (
              <PriceLevel
                label="Current Price"
                value={signal.currentPrice}
                color="text-accent-blue"
              />
            )}
          </div>
        </div>

        <div className="p-6 border-b border-card-border">
          <h2 className="text-sm font-medium text-text-secondary mb-4 uppercase tracking-wider">
            Trade Metrics
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <MetricCard label="Risk/Reward" value={`${signal.riskRewardRatio}:1`} />
            {signal.pipsGain !== null && (
              <MetricCard
                label="P&L (Pips)"
                value={`${signal.pipsGain >= 0 ? "+" : ""}${signal.pipsGain}`}
                color={signal.pipsGain >= 0 ? "text-accent-green" : "text-accent-red"}
              />
            )}
            <MetricCard label="Timeframe" value={signal.timeframe} />
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-sm font-medium text-text-secondary mb-3 uppercase tracking-wider">
            Analysis
          </h2>
          <p className="text-sm leading-relaxed text-foreground/90">
            {signal.analysis}
          </p>
        </div>

        {isActive && (
          <div className="mx-6 mb-6 p-4 rounded-lg border border-accent-green/20 bg-accent-green-dim">
            <div className="flex items-center gap-2 mb-1">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-accent-green"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span className="text-sm font-medium text-accent-green">
                Signal is currently active
              </span>
            </div>
            <p className="text-xs text-text-secondary">
              Monitor this trade and manage your risk accordingly. Always use
              proper position sizing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function PriceLevel({
  label,
  value,
  color,
  subtext,
}: {
  label: string;
  value: number;
  color?: string;
  subtext?: string;
}) {
  return (
    <div className="bg-background/50 rounded-lg p-3">
      <span className="text-[10px] text-text-tertiary uppercase tracking-wider block mb-1">
        {label}
      </span>
      <span className={`text-base font-mono font-bold ${color ?? ""}`}>
        {value}
      </span>
      {subtext && (
        <span className="text-[10px] text-text-tertiary block mt-0.5">
          {subtext}
        </span>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="bg-background/50 rounded-lg p-3">
      <span className="text-[10px] text-text-tertiary uppercase tracking-wider block mb-1">
        {label}
      </span>
      <span className={`text-lg font-bold ${color ?? ""}`}>{value}</span>
    </div>
  );
}
