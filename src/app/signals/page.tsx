import { getSignals } from "@/lib/data";
import SignalFilters from "@/components/SignalFilters";

export default function SignalsPage() {
  const signals = getSignals();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Trading Signals</h1>
        <p className="text-text-secondary text-sm">
          Browse all forex trading signals with entry, stop loss, and take
          profit levels
        </p>
      </div>

      <SignalFilters signals={signals} />
    </div>
  );
}
