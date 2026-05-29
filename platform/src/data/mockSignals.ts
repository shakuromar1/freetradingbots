import { ForexSignal, CurrencyPair, PerformanceStats } from '@/lib/types';

const PAIRS = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD',
  'NZD/USD', 'USD/CAD', 'EUR/GBP', 'EUR/JPY', 'GBP/JPY',
  'EUR/AUD', 'AUD/JPY', 'CHF/JPY', 'EUR/CAD', 'GBP/CAD',
];

const PAIR_NAMES: Record<string, string> = {
  'EUR/USD': 'Euro / US Dollar',
  'GBP/USD': 'British Pound / US Dollar',
  'USD/JPY': 'US Dollar / Japanese Yen',
  'USD/CHF': 'US Dollar / Swiss Franc',
  'AUD/USD': 'Australian Dollar / US Dollar',
  'NZD/USD': 'New Zealand Dollar / US Dollar',
  'USD/CAD': 'US Dollar / Canadian Dollar',
  'EUR/GBP': 'Euro / British Pound',
  'EUR/JPY': 'Euro / Japanese Yen',
  'GBP/JPY': 'British Pound / Japanese Yen',
  'EUR/AUD': 'Euro / Australian Dollar',
  'AUD/JPY': 'Australian Dollar / Japanese Yen',
  'CHF/JPY': 'Swiss Franc / Japanese Yen',
  'EUR/CAD': 'Euro / Canadian Dollar',
  'GBP/CAD': 'British Pound / Canadian Dollar',
};

const BASE_PRICES: Record<string, number> = {
  'EUR/USD': 1.0847,
  'GBP/USD': 1.2634,
  'USD/JPY': 156.42,
  'USD/CHF': 0.8812,
  'AUD/USD': 0.6523,
  'NZD/USD': 0.6089,
  'USD/CAD': 1.3654,
  'EUR/GBP': 0.8587,
  'EUR/JPY': 169.72,
  'GBP/JPY': 197.63,
  'EUR/AUD': 1.6632,
  'AUD/JPY': 102.05,
  'CHF/JPY': 177.51,
  'EUR/CAD': 1.4806,
  'GBP/CAD': 1.7248,
};

const ANALYSES = [
  'Price broke above the key resistance level with strong bullish momentum. RSI confirms overbought territory with room to run. MACD histogram showing increasing bullish momentum.',
  'Bearish divergence detected on the 4H chart. Price rejected from a major resistance zone. Volume declining on the push higher suggests exhaustion.',
  'Double bottom pattern confirmed with neckline break. Strong support at the current level with increasing buying pressure from institutional flows.',
  'Head and shoulders pattern forming on the daily chart. Neckline support being tested. Break below would confirm bearish reversal.',
  'Ascending triangle breakout confirmed. Price action showing strong bullish continuation pattern. Moving averages aligned bullish on multiple timeframes.',
  'Descending channel breakout with increased volume. Fibonacci 61.8% retracement level held as support. Stochastic showing oversold bounce.',
  'Pin bar rejection at major support level. Bullish engulfing candle on daily chart. Market structure suggests continuation of uptrend.',
  'Evening star pattern at resistance. Bearish momentum building with declining volume on rallies. Key support levels identified for take-profit targets.',
  'Strong momentum divergence on RSI. Price creating higher lows while maintaining above the 200 EMA. Breakout from consolidation range imminent.',
  'Harmonic pattern (Gartley) completion at the D point. Risk-reward ratio favorable for entry. Confluence with horizontal support zone.',
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generatePrice(base: number, seed: number, variation: number = 0.005): number {
  const change = (seededRandom(seed) - 0.5) * 2 * variation;
  return parseFloat((base * (1 + change)).toFixed(base > 100 ? 2 : 5));
}

export function generateSignals(count: number = 20): ForexSignal[] {
  const now = Date.now();
  const signals: ForexSignal[] = [];

  for (let i = 0; i < count; i++) {
    const seed = now / 100000 + i * 137;
    const pairIndex = Math.floor(seededRandom(seed) * PAIRS.length);
    const pair = PAIRS[pairIndex];
    const basePrice = BASE_PRICES[pair];
    const isJPY = pair.includes('JPY');
    const pipMultiplier = isJPY ? 100 : 10000;

    const isBuy = seededRandom(seed + 1) > 0.45;
    const type = isBuy ? 'BUY' : 'SELL';
    const entryPrice = generatePrice(basePrice, seed + 2);
    const pipDistance = Math.floor(seededRandom(seed + 3) * 60) + 20;
    const slDistance = Math.floor(seededRandom(seed + 4) * 30) + 15;

    const tpOffset = pipDistance / pipMultiplier;
    const slOffset = slDistance / pipMultiplier;

    const takeProfit = isBuy
      ? parseFloat((entryPrice + tpOffset).toFixed(isJPY ? 2 : 5))
      : parseFloat((entryPrice - tpOffset).toFixed(isJPY ? 2 : 5));
    const stopLoss = isBuy
      ? parseFloat((entryPrice - slOffset).toFixed(isJPY ? 2 : 5))
      : parseFloat((entryPrice + slOffset).toFixed(isJPY ? 2 : 5));

    const statusRand = seededRandom(seed + 5);
    const isActive = i < 6;
    const status = isActive ? 'ACTIVE' : statusRand > 0.15 ? 'CLOSED' : 'PENDING';

    const resultRand = seededRandom(seed + 6);
    let result: ForexSignal['result'] = null;
    let currentPrice = entryPrice;
    let pips = 0;

    if (status === 'CLOSED') {
      if (resultRand > 0.32) {
        result = 'WIN';
        currentPrice = takeProfit;
        pips = pipDistance;
      } else if (resultRand > 0.08) {
        result = 'LOSS';
        currentPrice = stopLoss;
        pips = -slDistance;
      } else {
        result = 'BREAKEVEN';
        currentPrice = entryPrice;
        pips = 0;
      }
    } else if (status === 'ACTIVE') {
      currentPrice = generatePrice(entryPrice, seed + 7, 0.002);
      const diff = isBuy ? currentPrice - entryPrice : entryPrice - currentPrice;
      pips = Math.round(diff * pipMultiplier);
    }

    const hoursAgo = isActive
      ? Math.floor(seededRandom(seed + 8) * 12)
      : Math.floor(seededRandom(seed + 8) * 168) + 12;

    const createdAt = new Date(now - hoursAgo * 3600000).toISOString();
    const closedAt = status === 'CLOSED'
      ? new Date(now - (hoursAgo - Math.floor(seededRandom(seed + 9) * 8 + 1)) * 3600000).toISOString()
      : null;

    const timeframes: ForexSignal['timeframe'][] = ['M5', 'M15', 'M30', 'H1', 'H4', 'D1'];
    const riskLevels: ForexSignal['riskLevel'][] = ['LOW', 'MEDIUM', 'HIGH'];

    signals.push({
      id: `SIG-${(1000 + i).toString()}`,
      pair,
      type: type as ForexSignal['type'],
      entryPrice,
      takeProfit,
      stopLoss,
      currentPrice,
      status: status as ForexSignal['status'],
      result,
      timeframe: timeframes[Math.floor(seededRandom(seed + 10) * timeframes.length)],
      riskLevel: riskLevels[Math.floor(seededRandom(seed + 11) * riskLevels.length)],
      confidence: Math.floor(seededRandom(seed + 12) * 30) + 65,
      pips,
      createdAt,
      closedAt,
      analysis: ANALYSES[Math.floor(seededRandom(seed + 13) * ANALYSES.length)],
    });
  }

  return signals.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function generateCurrencyPairs(): CurrencyPair[] {
  const now = Date.now();
  return PAIRS.map((symbol, i) => {
    const seed = now / 100000 + i * 97;
    const basePrice = BASE_PRICES[symbol];
    const price = generatePrice(basePrice, seed);
    const change = (seededRandom(seed + 1) - 0.45) * 0.02 * basePrice;
    const changePercent = (change / basePrice) * 100;

    return {
      symbol,
      name: PAIR_NAMES[symbol],
      price,
      change24h: parseFloat(change.toFixed(symbol.includes('JPY') ? 2 : 5)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      high24h: generatePrice(basePrice, seed + 2, 0.008),
      low24h: generatePrice(basePrice, seed + 3, -0.008),
      volume: `${(seededRandom(seed + 4) * 50 + 10).toFixed(1)}B`,
      trend: changePercent > 0.1 ? 'bullish' : changePercent < -0.1 ? 'bearish' : 'neutral',
    };
  });
}

export function generatePerformanceStats(signals: ForexSignal[]): PerformanceStats {
  const closed = signals.filter(s => s.status === 'CLOSED');
  const wins = closed.filter(s => s.result === 'WIN');
  const losses = closed.filter(s => s.result === 'LOSS');
  const breakevens = closed.filter(s => s.result === 'BREAKEVEN');
  const active = signals.filter(s => s.status === 'ACTIVE');

  const totalPips = closed.reduce((sum, s) => sum + s.pips, 0);
  const winPips = wins.reduce((sum, s) => sum + s.pips, 0);
  const lossPips = Math.abs(losses.reduce((sum, s) => sum + s.pips, 0));

  const pairCounts: Record<string, number> = {};
  wins.forEach(s => {
    pairCounts[s.pair] = (pairCounts[s.pair] || 0) + 1;
  });
  const bestPair = Object.entries(pairCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'EUR/USD';

  return {
    totalSignals: closed.length,
    winRate: closed.length > 0 ? parseFloat(((wins.length / closed.length) * 100).toFixed(1)) : 0,
    totalPips,
    avgPips: closed.length > 0 ? parseFloat((totalPips / closed.length).toFixed(1)) : 0,
    profitFactor: lossPips > 0 ? parseFloat((winPips / lossPips).toFixed(2)) : winPips > 0 ? 999 : 0,
    wins: wins.length,
    losses: losses.length,
    breakeven: breakevens.length,
    activeSignals: active.length,
    bestPair,
    streak: Math.floor(Math.random() * 5) + 1,
  };
}
