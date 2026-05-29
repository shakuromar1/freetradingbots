# ForexSignals Platform

A professional forex trading signals platform built with Next.js, React, and Tailwind CSS. Get real-time trading signals with entry, take profit, and stop loss levels for major currency pairs.

## Features

- **Live Trading Signals** - Buy/Sell signals with entry price, take profit, stop loss
- **15 Major Currency Pairs** - EUR/USD, GBP/USD, USD/JPY, and more
- **Signal History** - Track performance with win rate, total pips, profit factor
- **Advanced Filtering** - Filter by status, type (BUY/SELL), and currency pair
- **Dark Trading Theme** - Professional dark UI designed for traders
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Performance Dashboard** - Stats cards, win/loss breakdown, performance metrics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: Custom components with dark trading theme

## Getting Started

```bash
cd platform
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the platform.

## Pages

- **Dashboard** (`/`) - Overview with stats, active signals, and market data
- **Signals** (`/signals`) - All signals with filtering
- **History** (`/history`) - Signal history with performance tracking

## API Routes

- `GET /api/signals` - Fetch signals (supports `?status=`, `?pair=`, `?limit=` params)
- `GET /api/pairs` - Fetch currency pair data

## Build

```bash
npm run build
npm start
```
