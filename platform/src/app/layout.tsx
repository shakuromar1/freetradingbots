import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'ForexSignals - Professional Forex Trading Signals',
  description: 'Get real-time forex trading signals with advanced technical analysis. Track EUR/USD, GBP/USD, USD/JPY and more currency pairs.',
  keywords: 'forex, trading signals, forex signals, currency trading, EUR/USD, GBP/USD, technical analysis',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-trading-bg min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
