interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  accentColor?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  accentColor = "accent-blue",
}: StatCardProps) {
  const trendColor =
    trend === "up"
      ? "text-accent-green"
      : trend === "down"
        ? "text-accent-red"
        : "text-text-secondary";

  return (
    <div className="bg-card-bg border border-card-border rounded-xl p-5 hover:border-text-tertiary transition-colors">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
          {title}
        </span>
        <div
          className={`w-9 h-9 rounded-lg bg-${accentColor}-dim flex items-center justify-center text-${accentColor}`}
        >
          {icon}
        </div>
      </div>
      <div className={`text-2xl font-bold ${trendColor}`}>{value}</div>
      {subtitle && (
        <p className="text-xs text-text-tertiary mt-1">{subtitle}</p>
      )}
    </div>
  );
}
