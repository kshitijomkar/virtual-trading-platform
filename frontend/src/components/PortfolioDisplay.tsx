'use client';

import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }, // Animation for when an item is removed
};

const PortfolioDisplay = () => {
  const { portfolio } = useAuth();

  return (
    <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
      <h3 className="text-xl font-bold mb-4 text-text-primary">My Portfolio</h3>
      {(!portfolio || portfolio.length === 0) ? (
        <p className="text-text-secondary text-center">You do not own any stocks.</p>
      ) : (
        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Wrap the list in AnimatePresence */}
          <AnimatePresence>
            {portfolio.map((item) => (
              <motion.div
                key={item.symbol} // The key is crucial for AnimatePresence to work
                className="flex justify-between items-center bg-background p-3 rounded-lg"
                variants={itemVariants}
                exit="exit" // Specify the exit animation
                layout // Helps animate the reordering of other items
              >
                <span className="font-bold text-text-primary">{item.symbol}</span>
                <span className="text-text-secondary">{item.quantity} Shares</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default PortfolioDisplay;