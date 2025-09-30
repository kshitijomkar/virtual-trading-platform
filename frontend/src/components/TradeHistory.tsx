'use client';

import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

interface Trade { id: string; userId: string; symbol: string; orderType: string; transactionType: 'BUY' | 'SELL'; quantity: number; price: number; timestamp: string; }
interface TradeHistoryProps { trades: Trade[]; }

const TradeHistory: React.FC<TradeHistoryProps> = ({ trades }) => {
  return (
    <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
      <h3 className="text-xl font-bold mb-4 text-text-primary">Trade History</h3>
      {(!trades || trades.length === 0) ? (
         <p className="text-text-secondary text-center">You have no past trades.</p>
      ) : (
        <motion.div className="space-y-3 max-h-96 overflow-y-auto pr-2" variants={containerVariants} initial="hidden" animate="visible">
          {/* We don't need AnimatePresence here as the list only grows, but the initial stagger is nice */}
          {trades.map((trade) => (
            <motion.div key={trade.id} className="flex justify-between items-center bg-background p-3 rounded-lg text-sm" variants={itemVariants}>
              <div>
                <span className={`font-bold ${trade.transactionType === 'BUY' ? 'text-profit' : 'text-loss'}`}>{trade.transactionType}</span>
                <span className="ml-2 font-semibold text-text-primary">{trade.symbol}</span>
              </div>
              <div className="text-right">
                <p className="text-text-primary">{trade.quantity} @ {trade.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                <p className="text-text-secondary text-xs">{new Date(trade.timestamp).toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default TradeHistory;