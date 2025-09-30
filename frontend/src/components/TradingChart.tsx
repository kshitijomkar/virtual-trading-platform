'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface ChartDataPoint { time: string; open: number; high: number; low: number; close: number; }
interface TradingChartProps { data: ChartDataPoint[]; }

const TradingChart: React.FC<TradingChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="h-[400px] flex items-center justify-center">Loading Chart Data...</div>;
  }

  const series = [{ data: data.map(d => ({ x: new Date(d.time), y: [d.open, d.high, d.low, d.close] })) }];

  const options = {
    chart: { type: 'candlestick' as const, height: 400, background: 'transparent', toolbar: { show: true } },
    theme: { mode: 'dark' as const },
    xaxis: { type: 'datetime' as const, labels: { style: { colors: '#94A3B8' } } },
    yaxis: {
      tooltip: { enabled: true },
      labels: {
        style: { colors: '#94A3B8' },
        // Changed to INR currency formatting
        formatter: (value: number) => { 
          return value.toLocaleString('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 });
        },
      },
    },
    grid: { borderColor: '#334155' },
    plotOptions: { candlestick: { colors: { upward: '#22C55E', downward: '#EF4444' } } }
  };

  return (
    <div id="chart">
      <Chart options={options} series={series} type="candlestick" height={400} width="100%" />
    </div>
  );
};

export default TradingChart;