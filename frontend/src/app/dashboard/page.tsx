"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import dynamic from "next/dynamic";
import PortfolioDisplay from "@/components/PortfolioDisplay";
import TradeForm from "@/components/TradeForm";
import TradeHistory from "@/components/TradeHistory";
import AnalyticsDisplay from "@/components/AnalyticsDisplay";
import Link from "next/link";
import QuoteSkeleton from "@/components/QuoteSkeleton";
import ChartSkeleton from "@/components/ChartSkeleton";
import AnimatedBalance from "@/components/AnimatedBalance";
import MiniSpinner from "@/components/MiniSpinner";
import { motion } from "framer-motion";
import PortfolioChart from "@/components/PortfolioChart"; // Import the new chart

const TradingChart = dynamic(() => import("@/components/TradingChart"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

interface MarketData {
  "01. symbol": string;
  "05. price": string;
  "09. change": string;
  "10. change percent": string;
}
interface ChartDataPoint {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}
interface Trade {
  id: string;
  userId: string;
  symbol: string;
  orderType: string;
  transactionType: "BUY" | "SELL";
  quantity: number;
  price: number;
  timestamp: string;
}

export default function DashboardPage() {
  const { isLoggedIn, token, logout, balance, role, fetchUserData } = useAuth();
  const router = useRouter();

  const [symbol, setSymbol] = useState("IBM");
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [tradeHistory, setTradeHistory] = useState<Trade[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isQuoteLoading, setIsQuoteLoading] = useState(false);
  const [error, setError] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleFetchAllData = async (targetSymbol: string) => {
    if (!token || !targetSymbol) return;
    setIsLoading(true);
    setError("");
    try {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const [quoteResponse, historyResponse, tradeHistoryResponse] =
        await Promise.all([
          api.get(`/market/quote/${targetSymbol}`),
          api.get(`/market/history/${targetSymbol}`),
          api.get("/trades/history"),
        ]);
      setMarketData(quoteResponse.data);
      setChartData(historyResponse.data);
      setTradeHistory(tradeHistoryResponse.data);
    } catch (err: any) {
      if (err.response?.status !== 401 && err.response?.status !== 403) {
        setError(
          err.response?.data?.message ||
            `Failed to fetch data for ${targetSymbol}.`
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleFetchQuoteOnly = async () => {
    /* ... (code is unchanged) ... */
  };

  useEffect(() => {
    if (isLoggedIn === false) router.push("/login");
    else if (isLoggedIn === true) handleFetchAllData(symbol);
  }, [isLoggedIn, router]);
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(handleFetchQuoteOnly, 15000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [symbol, token]);

  const handleTradeSuccess = () => {
    fetchUserData();
    handleFetchAllData(symbol);
  };
  const handleSymbolSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFetchAllData(symbol);
  };

  if (isLoggedIn === null)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading Session...</p>
      </div>
    );
  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <header className="bg-surface/80 backdrop-blur-lg border-b border-border/30 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold text-accent">Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="font-semibold text-sm sm:text-base">
              Balance:{" "}
              <span className="text-profit ml-1">
                {balance !== null ? (
                  <AnimatedBalance value={balance} />
                ) : (
                  "₹0.00"
                )}
              </span>
            </div>
            {role === "ADMIN" && (
              <Link
                href="/admin"
                className="font-semibold text-accent hover:underline"
              >
                Admin Panel
              </Link>
            )}
            <button
              onClick={logout}
              className="font-semibold text-text-secondary hover:text-accent"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* template.tsx handles page transitions, so no PageWrapper is needed here */}
      <main className="container mx-auto p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
              <h2 className="text-2xl font-bold mb-4">Market Data</h2>
              <form
                onSubmit={handleSymbolSubmit}
                className="flex flex-col sm:flex-row gap-4"
              >
                <input
                  type="text"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  placeholder="Enter symbol (e.g., AAPL)"
                  className="flex-grow px-4 py-3 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 font-semibold text-white bg-accent rounded-lg hover:bg-accent-hover disabled:opacity-50"
                >
                  {isLoading ? "Searching..." : "Get Data"}
                </button>
              </form>
            </div>

            {isLoading ? (
              <div className="space-y-6">
                <QuoteSkeleton />
                <ChartSkeleton />
              </div>
            ) : error ? (
              <div className="text-center p-10 bg-surface/80 rounded-2xl">
                <p className="text-loss">{error}</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30"
                >
                  <div className="flex items-center gap-2">
                    <h3 className="text-3xl font-bold text-text-primary">
                      {marketData!["01. symbol"]}
                    </h3>
                    {isQuoteLoading && <MiniSpinner />}
                  </div>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-text-secondary">Price</p>
                      <p className="text-2xl font-semibold">
                        {parseFloat(marketData!["05. price"]).toLocaleString(
                          "en-IN",
                          { style: "currency", currency: "INR" }
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Change</p>
                      <p
                        className={`text-2xl font-semibold ${
                          parseFloat(marketData!["09. change"]) >= 0
                            ? "text-profit"
                            : "text-loss"
                        }`}
                      >
                        {parseFloat(marketData!["09. change"]).toFixed(2)} (
                        {marketData!["10. change percent"]})
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-surface/80 backdrop-blur-lg rounded-2xl shadow-lg border border-border/30 p-2"
                >
                  <TradingChart data={chartData} />
                </motion.div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            className="lg:col-span-1 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <PortfolioChart />
            <PortfolioDisplay />
            {marketData && (
              <TradeForm
                symbol={marketData["01. symbol"]}
                onTradeSuccess={handleTradeSuccess}
              />
            )}
            <TradeHistory trades={tradeHistory} />
            <AnalyticsDisplay trades={tradeHistory} />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
