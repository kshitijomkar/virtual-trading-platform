'use client';

import { useState } from 'react';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import Spinner from './Spinner';
import toast from 'react-hot-toast'; // Import toast

interface TradeFormProps {
  symbol: string;
  onTradeSuccess: () => void;
}

const TradeForm: React.FC<TradeFormProps> = ({ symbol, onTradeSuccess }) => {
  const [quantity, setQuantity] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleTrade = async (tradeType: 'buy' | 'sell') => {
    const numQuantity = parseFloat(quantity);
    if (isNaN(numQuantity) || numQuantity <= 0) {
      toast.error('Please enter a valid quantity.');
      return;
    }

    setIsLoading(true);
    // Show a loading toast and get its ID
    const toastId = toast.loading(`Submitting ${tradeType.toUpperCase()} order...`);

    try {
      await api.post(`/trades/${tradeType}`, { symbol, quantity: numQuantity });
      // Update the toast to a success message
      toast.success(`Successfully ${tradeType === 'buy' ? 'bought' : 'sold'} ${quantity} shares of ${symbol}!`, { id: toastId });
      onTradeSuccess();
      setQuantity('');
    } catch (err: any) {
      // Update the toast to an error message
      toast.error(err.response?.data || 'Trade failed.', { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
      <h3 className="text-xl font-bold mb-4 text-text-primary">Trade {symbol}</h3>
      <div className="space-y-4">
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Quantity"
          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <div className="flex gap-4">
          <button onClick={() => handleTrade('buy')} disabled={isLoading} className="w-full flex justify-center items-center gap-2 px-4 py-3 font-semibold text-white bg-profit rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
            {isLoading && <Spinner/>} Buy
          </button>
          <button onClick={() => handleTrade('sell')} disabled={isLoading} className="w-full flex justify-center items-center gap-2 px-4 py-3 font-semibold text-white bg-loss rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
            {isLoading && <Spinner/>} Sell
          </button>
        </div>
      </div>
    </div>
  );
};

export default TradeForm;