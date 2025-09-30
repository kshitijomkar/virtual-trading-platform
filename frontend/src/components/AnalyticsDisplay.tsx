'use client';

import { useMemo } from 'react';

interface Trade {
  transactionType: 'BUY' | 'SELL';
  quantity: number;
  price: number;
}

interface AnalyticsProps {
  trades: Trade[];
}

const AnalyticsDisplay: React.FC<AnalyticsProps> = ({ trades }) => {
  const stats = useMemo(() => {
    if (!trades || trades.length === 0) {
      return { totalTrades: 0, buyTrades: 0, sellTrades: 0, volume: 0 };
    }
    const buyTrades = trades.filter(t => t.transactionType === 'BUY').length;
    const sellTrades = trades.filter(t => t.transactionType === 'SELL').length;
    const volume = trades.reduce((acc, trade) => acc + (trade.quantity * trade.price), 0);
    return { totalTrades: trades.length, buyTrades, sellTrades, volume };
  }, [trades]);

  return (
    <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
      <h3 className="text-xl font-bold mb-4 text-text-primary">Trading Stats</h3>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Total Trades:</span>
          <span className="font-semibold text-text-primary">{stats.totalTrades}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Buy Orders:</span>
          <span className="font-semibold text-profit">{stats.buyTrades}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Sell Orders:</span>
          <span className="font-semibold text-loss">{stats.sellTrades}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Total Volume:</span>
          <span className="font-semibold text-text-primary">
            {/* Changed to INR currency formatting */}
            {stats.volume.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDisplay;