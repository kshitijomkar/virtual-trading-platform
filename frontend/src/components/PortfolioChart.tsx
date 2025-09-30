'use client';

import { useAuth } from '@/context/AuthContext';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const PortfolioChart = () => {
  const { portfolio } = useAuth();

  if (!portfolio || portfolio.length === 0) {
    // We don't need to show anything if the portfolio is empty
    return null;
  }

  // Prepare data for the chart: labels are stock symbols, series is the quantity
  const labels = portfolio.map(item => item.symbol);
  const series = portfolio.map(item => item.quantity);

  const options = {
    chart: {
      type: 'donut' as const,
    },
    labels: labels,
    theme: {
      mode: 'dark' as const,
      palette: 'palette2' as const, // A nice color palette
    },
    legend: {
      position: 'bottom' as const,
      labels: {
        colors: '#94A3B8', // text-secondary
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#fff']
      },
      dropShadow: {
        enabled: true,
        top: 1,
        left: 1,
        blur: 1,
        opacity: 0.45
      }
    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val} Shares`,
      }
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total Stocks',
              color: '#94A3B8',
              formatter: () => portfolio.reduce((sum, item) => sum + item.quantity, 0).toString()
            }
          }
        }
      }
    },
    // Make it responsive
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 250
        },
        legend: {
          position: 'bottom'
        }
      }
    }]
  };

  return (
    <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
      <h3 className="text-xl font-bold mb-4 text-text-primary">Portfolio Allocation</h3>
      <div id="portfolio-chart" className="flex justify-center">
        <Chart
          options={options}
          series={series}
          type="donut"
          width="350"
        />
      </div>
    </div>
  );
};

export default PortfolioChart;