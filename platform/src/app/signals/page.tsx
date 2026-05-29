'use client';

import { useState, useEffect } from 'react';
import SignalCard from '@/components/SignalCard';
import { ForexSignal } from '@/lib/types';
import { generateSignals } from '@/data/mockSignals';

type FilterStatus = 'ALL' | 'ACTIVE' | 'CLOSED' | 'PENDING';
type FilterType = 'ALL' | 'BUY' | 'SELL';

export default function SignalsPage() {
  const [signals, setSignals] = useState<ForexSignal[]>([]);
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');
  const [typeFilter, setTypeFilter] = useState<FilterType>('ALL');
  const [pairFilter, setPairFilter] = useState('ALL');

  useEffect(() => {
    setSignals(generateSignals(30));
  }, []);

  const filteredSignals = signals.filter(s => {
    if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
    if (typeFilter !== 'ALL' && s.type !== typeFilter) return false;
    if (pairFilter !== 'ALL' && s.pair !== pairFilter) return false;
    return true;
  });

  const uniquePairs = Array.from(new Set(signals.map(s => s.pair))).sort();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Trading Signals</h1>
        <p className="text-gray-400">Browse and filter all forex trading signals</p>
      </div>

      {/* Filters */}
      <div className="bg-trading-card border border-trading-border rounded-xl p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="text-gray-500 text-xs block mb-1.5 font-medium">Status</label>
            <div className="flex gap-1">
              {(['ALL', 'ACTIVE', 'CLOSED', 'PENDING'] as FilterStatus[]).map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    statusFilter === status
                      ? 'bg-primary-600 text-white'
                      : 'bg-trading-bg text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-gray-500 text-xs block mb-1.5 font-medium">Type</label>
            <div className="flex gap-1">
              {(['ALL', 'BUY', 'SELL'] as FilterType[]).map(type => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    typeFilter === type
                      ? type === 'BUY' ? 'bg-trading-buy text-white' : type === 'SELL' ? 'bg-trading-sell text-white' : 'bg-primary-600 text-white'
                      : 'bg-trading-bg text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-gray-500 text-xs block mb-1.5 font-medium">Pair</label>
            <select
              value={pairFilter}
              onChange={e => setPairFilter(e.target.value)}
              className="bg-trading-bg border border-trading-border text-white text-xs rounded-lg px-3 py-1.5 focus:border-primary-500 focus:outline-none"
            >
              <option value="ALL">All Pairs</option>
              {uniquePairs.map(pair => (
                <option key={pair} value={pair}>{pair}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-500 text-sm">
          Showing <span className="text-white font-medium">{filteredSignals.length}</span> signals
        </p>
      </div>

      {/* Signal Grid */}
      {filteredSignals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSignals.map(signal => (
            <SignalCard key={signal.id} signal={signal} />
          ))}
        </div>
      ) : (
        <div className="bg-trading-card border border-trading-border rounded-xl p-12 text-center">
          <svg className="w-12 h-12 text-gray-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-white font-medium mb-1">No signals found</h3>
          <p className="text-gray-500 text-sm">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
