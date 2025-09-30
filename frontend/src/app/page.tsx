'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

// Simple SVG Icon Components for the features
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 mb-4 text-accent"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 1.085-1.085-1.085m1.085 1.085l-1.085 1.085m1.085-1.085l1.085 1.085m0 0l-1.085 1.085m2.17-2.17m3.34-4.525l-3.75 3.75-3.75-3.75" /></svg>;
const WalletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 mb-4 text-accent"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 3a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12m15 0a2.25 2.25 0 012.25 2.25v3.75a2.25 2.25 0 01-2.25 2.25H5.25a2.25 2.25 0 01-2.25-2.25V15a2.25 2.25 0 012.25-2.25h.008c.011 0 .022 0 .033 0H21m-3 6h3m-3 0h-3m-6 0h3m-3 0h-3" /></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 mb-4 text-accent"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0112 13.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12" /></svg>;

// Animation variants for Framer Motion
const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

export default function HomePage() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10">
        <nav className="container mx-auto p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">TradeSim</h1>
          <div>
            {isLoggedIn ? (
              <Link href="/dashboard" className="px-5 py-2 font-semibold text-white bg-accent rounded-lg hover:bg-accent-hover transition-colors duration-200">
                Go to Dashboard
              </Link>
            ) : (
              <Link href="/login" className="font-semibold text-text-secondary hover:text-accent transition-colors">
                Login
              </Link>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 pt-32 pb-16 text-center">
        <motion.div variants={fadeIn} initial="initial" animate="animate">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Practice Trading. <br /> Perfect Your Strategy.
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-8">
            Hone your skills in a realistic market environment with a $10,000 virtual portfolio. Experience real-time data and interactive charts, completely risk-free.
          </p>
          <Link href="/register" className="px-8 py-3 text-lg font-semibold text-white bg-accent rounded-lg hover:bg-accent-hover transition-colors duration-200">
            Get Started for Free
          </Link>
        </motion.div>
      </main>
      
      {/* Features Section */}
      <section className="bg-surface py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
            initial="initial"
            whileInView="animate" // Animation triggers when section scrolls into view
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            <motion.div variants={fadeIn} className="p-6">
              <GlobeIcon />
              <h3 className="text-xl font-bold mb-2">Real-Time Market Data</h3>
              <p className="text-text-secondary">Trade with up-to-date prices from real-world markets, powered by professional-grade APIs.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-6">
              <ChartIcon />
              <h3 className="text-xl font-bold mb-2">Interactive Charts</h3>
              <p className="text-text-secondary">Analyze market trends with responsive candlestick charts and technical analysis tools.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-6">
              <WalletIcon />
              <h3 className="text-xl font-bold mb-2">Risk-Free Virtual Portfolio</h3>
              <p className="text-text-secondary">Start with a $10,000 virtual balance. Learn the markets without risking any real money.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-6">
        <div className="container mx-auto text-center text-text-secondary">
          <p>&copy; 2025 TradeSim. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}