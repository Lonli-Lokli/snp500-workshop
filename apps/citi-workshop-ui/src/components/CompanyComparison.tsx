import { useState, useMemo, useCallback, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { TrendingUp, Plus, X, BarChart3 } from 'lucide-react';
import { useGetPricesByRange, Trade } from '../generated';
import { Button } from './ui/button';
import { DateRangePicker } from './ui/date-range-picker';

interface ComparisonData {
  date: string;
  formattedDate: string;
  [key: string]: string | number; // Dynamic ticker keys
}

const COLORS = [
  '#2563eb', '#dc2626', '#16a34a', '#ca8a04', '#9333ea', 
  '#c2410c', '#0891b2', '#be185d', '#4338ca', '#059669'
];

export function CompanyComparison() {
  const [selectedTickers, setSelectedTickers] = useState<string[]>(['AAPL', 'MSFT', 'GOOGL']);
  const [newTicker, setNewTicker] = useState<string>('');
  const [dateRange, setDateRange] = useState({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days ago
    to: new Date().toISOString().split('T')[0] // today
  });
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  const {
    data: pricesData,
    isPending: isLoading,
    error,
    mutate: fetchPricesData,
  } = useGetPricesByRange({
    mutation: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        console.error('Error fetching price data:', error);
      },
    },
  });

  // Process data for charts
  const chartData: ComparisonData[] = useMemo(() => {
    
    if (!pricesData?.data) {
      return [];
    }

    // Handle different response structures
    let responseData;
    if ('data' in pricesData.data) {
      responseData = pricesData.data.data;
    } else if ('message' in pricesData.data) {
      console.log('Error in response:', pricesData.data.message);
      return [];
    } else {
      // Assume the pricesData.data itself is the data object
      responseData = pricesData.data;
    }

    if (!responseData || typeof responseData !== 'object') {
      console.log('Invalid responseData structure');
      return [];
    }

    const dataByDate: { [date: string]: ComparisonData } = {};

    // Process each ticker's data
    Object.entries(responseData).forEach(([ticker, trades]) => {
      if (Array.isArray(trades)) {
        trades.forEach((trade: Trade) => {
          const date = trade.date;
          const price = typeof trade.price === 'string' ? parseFloat(trade.price) : trade.price;
          
          if (!dataByDate[date]) {
            dataByDate[date] = {
              date,
              formattedDate: new Date(date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })
            };
          }
          dataByDate[date][ticker] = price;
        });
      }
    });

    const result = Object.values(dataByDate).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    return result;
  }, [pricesData]);

  // Calculate performance metrics
  const performanceMetrics = useMemo(() => {
    if (chartData.length === 0) return [];

    return selectedTickers.map((ticker) => {
      const prices = chartData
        .map((d) => d[ticker] as number)
        .filter((price) => price !== undefined && price !== null);

      if (prices.length === 0) return null;

      const firstPrice = prices[0];
      const lastPrice = prices[prices.length - 1];
      const change = lastPrice - firstPrice;
      const changePercent = (change / firstPrice) * 100;
      const high = Math.max(...prices);
      const low = Math.min(...prices);

      return {
        ticker,
        firstPrice,
        lastPrice,
        change,
        changePercent,
        high,
        low,
      };
    }).filter(Boolean);
  }, [chartData, selectedTickers]);

  const handleAddTicker = useCallback(() => {
    const ticker = newTicker.toUpperCase().trim();
    if (ticker && !selectedTickers.includes(ticker) && selectedTickers.length < 10) {
      setSelectedTickers(prev => [...prev, ticker]);
      setNewTicker('');
    }
  }, [newTicker, selectedTickers]);

  const handleRemoveTicker = useCallback((ticker: string) => {
    if (selectedTickers.length > 1) {
      setSelectedTickers(prev => prev.filter(t => t !== ticker));
    }
  }, [selectedTickers]);

  const handleDateRangeChange = useCallback((range: { from: string; to: string }) => {
    setDateRange(range);
  }, []);

  const handleFetchData = useCallback(() => {
    fetchPricesData({
      data: {
        tickers: selectedTickers,
        from: dateRange.from,
        to: dateRange.to,
      }
    });
  }, [fetchPricesData, selectedTickers, dateRange]);

  // Auto-fetch data on component mount and when dependencies change
  useEffect(() => {
    handleFetchData();
  }, [handleFetchData]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = (props: any) => {
    const { active, payload, label } = props;
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg p-3 shadow-lg">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((entry: { dataKey: string; value: number; color: string }, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.dataKey}: <span className="font-mono">${entry.value?.toFixed(2)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Company Comparison</h1>
          <p className="text-muted-foreground">
            Compare price performance across multiple companies
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={chartType === 'line' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('line')}
          >
            <TrendingUp className="h-4 w-4 mr-1" />
            Line
          </Button>
          <Button
            variant={chartType === 'bar' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('bar')}
          >
            <BarChart3 className="h-4 w-4 mr-1" />
            Bar
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Add Ticker</label>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="AAPL"
              value={newTicker}
              onChange={(e) => setNewTicker(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTicker()}
              className="flex-1 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <Button size="sm" onClick={handleAddTicker} disabled={!newTicker.trim() || selectedTickers.length >= 10}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Date Range</label>
          <DateRangePicker
            value={dateRange}
            onChange={handleDateRangeChange}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Actions</label>
          <Button onClick={handleFetchData} disabled={isLoading} className="w-full">
            {isLoading ? 'Loading...' : 'Fetch Data'}
          </Button>
        </div>
      </div>

      {/* Selected Tickers */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Selected Companies ({selectedTickers.length}/10):
        </label>
        <div className="flex flex-wrap gap-2">
          {selectedTickers.map((ticker, index) => (
            <div 
              key={ticker} 
              className="flex items-center rounded-full px-3 py-1 text-sm font-medium"
              style={{ 
                backgroundColor: `${COLORS[index % COLORS.length]}20`, 
                color: COLORS[index % COLORS.length] 
              }}
            >
              <span>{ticker}</span>
              <button
                onClick={() => handleRemoveTicker(ticker)}
                className="ml-2 hover:opacity-70"
                disabled={selectedTickers.length <= 1}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Summary */}
      {performanceMetrics.length > 0 && (
        <div className="rounded-lg border">
          <div className="p-4 border-b">
            <h3 className="text-lg font-semibold">Performance Summary</h3>
            <p className="text-sm text-muted-foreground">
              {dateRange.from} to {dateRange.to}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-medium">Ticker</th>
                  <th className="text-right p-3 font-medium">Start Price</th>
                  <th className="text-right p-3 font-medium">End Price</th>
                  <th className="text-right p-3 font-medium">Change</th>
                  <th className="text-right p-3 font-medium">Change %</th>
                  <th className="text-right p-3 font-medium">High</th>
                  <th className="text-right p-3 font-medium">Low</th>
                </tr>
              </thead>
              <tbody>
                {performanceMetrics.map((metric, index) => (
                  <tr key={metric?.ticker} className="border-b last:border-b-0">
                    <td className="p-3">
                      <span 
                        className="font-medium"
                        style={{ color: COLORS[index % COLORS.length] }}
                      >
                        {metric?.ticker}
                      </span>
                    </td>
                    <td className="text-right p-3 font-mono">${metric?.firstPrice.toFixed(2)}</td>
                    <td className="text-right p-3 font-mono">${metric?.lastPrice.toFixed(2)}</td>
                    <td className={`text-right p-3 font-mono ${(metric?.change || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {(metric?.change || 0) >= 0 ? '+' : ''}${metric?.change.toFixed(2)}
                    </td>
                    <td className={`text-right p-3 font-mono ${(metric?.changePercent || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {(metric?.changePercent || 0) >= 0 ? '+' : ''}{metric?.changePercent.toFixed(2)}%
                    </td>
                    <td className="text-right p-3 font-mono text-green-600">${metric?.high.toFixed(2)}</td>
                    <td className="text-right p-3 font-mono text-red-600">${metric?.low.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Chart */}
      {isLoading ? (
        <div className="flex items-center justify-center h-96 border rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading comparison data...</p>
          </div>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center h-96 border rounded-lg">
          <div className="text-center text-red-600">
            <p>Error loading comparison data</p>
            <Button onClick={handleFetchData} className="mt-2">Retry</Button>
          </div>
        </div>
      ) : chartData.length === 0 ? (
        <div className="flex items-center justify-center h-96 border rounded-lg">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">No data available for the selected range</p>
            <Button onClick={handleFetchData}>Fetch Data</Button>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border p-4">
          <h3 className="text-lg font-semibold mb-4">
            Price Comparison ({dateRange.from} to {dateRange.to})
          </h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'line' ? (
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="formattedDate" 
                    tick={{ fontSize: 12 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `$${value.toFixed(0)}`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  {selectedTickers.map((ticker, index) => (
                    <Line
                      key={ticker}
                      type="monotone"
                      dataKey={ticker}
                      stroke={COLORS[index % COLORS.length]}
                      strokeWidth={2}
                      dot={false}
                      connectNulls={false}
                    />
                  ))}
                </LineChart>
              ) : (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="formattedDate" 
                    tick={{ fontSize: 12 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `$${value.toFixed(0)}`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  {selectedTickers.map((ticker, index) => (
                    <Bar
                      key={ticker}
                      dataKey={ticker}
                      fill={COLORS[index % COLORS.length]}
                      fillOpacity={0.8}
                    />
                  ))}
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}