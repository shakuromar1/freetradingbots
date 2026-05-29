"use client";

import { useState } from "react";
import { Signal } from "@/lib/types";
import SignalCard from "./SignalCard";

export default function SignalFilters({ signals }: { signals: Signal[] }) {
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "CLOSED">("ALL");
  const [directionFilter, setDirectionFilter] = useState<"ALL" | "BUY" | "SELL">("ALL");

  const filtered = signals.filter((s) => {
    if (filter !== "ALL" && s.status !== filter) return false;
    if (directionFilter !== "ALL" && s.direction !== directionFilter) return false;
    return true;
  });

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(["ALL", "ACTIVE", "CLOSED"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f
                ? "bg-accent-blue text-white"
                : "bg-card-bg border border-card-border text-text-secondary hover:text-foreground hover:border-text-tertiary"
            }`}
          >
            {f}
          </button>
        ))}
        <div className="w-px h-6 bg-card-border mx-1" />
        {(["ALL", "BUY", "SELL"] as const).map((d) => (
          <button
            key={d}
            onClick={() => setDirectionFilter(d)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              directionFilter === d
                ? d === "BUY"
                  ? "bg-accent-green text-background"
                  : d === "SELL"
                    ? "bg-accent-red text-white"
                    : "bg-accent-blue text-white"
                : "bg-card-bg border border-card-border text-text-secondary hover:text-foreground hover:border-text-tertiary"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-text-secondary">
          <p className="text-lg">No signals found</p>
          <p className="text-sm text-text-tertiary mt-1">
            Try adjusting your filters
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((signal, i) => (
            <div
              key={signal.id}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <SignalCard signal={signal} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
