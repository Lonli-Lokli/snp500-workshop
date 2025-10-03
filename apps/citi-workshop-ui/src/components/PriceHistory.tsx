import React, { useState, useMemo, useCallback } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { useGetPricesByTicker, Trade } from '../generated';
import { Button } from './ui/button';
import { DateRangePicker } from './ui/date-range-picker';

interface TickerSelectorProps {
  selectedTicket: string;
  onTickerChange: (ticker: string) => void;
}

const TickerSelector: React.FC<TickerSelectorProps> = ({
  selectedTicket,
  onTickerChange,
}) => {
  const popularTickers = [
    'AAPL',
    'MSFT',
    'GOOGL',
    'AMZN',
    'TSLA',
    'META',
    'NVDA',
    'NFLX',
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {popularTickers.map((ticker) => (
        <Button
          key={ticker}
          variant={selectedTicket === ticker ? 'default' : 'outline'}
          size="sm"
          onClick={() => onTickerChange(ticker)}
        >
          {ticker}
        </Button>
      ))}
    </div>
  );
};

interface PriceDataPoint {
  date: string;
  price: number;
  volume: number;
  formattedDate: string;
}

export function PriceHistory() {
  const [selectedTicker, setSelectedTicker] = useState<string>('AAPL');
  const [dateRange, setDateRange] = useState({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0], // 30 days ago
    to: new Date().toISOString().split('T')[0], // today
  });
  const [chartType, setChartType] = useState<'line' | 'area'>('line');

  const {
    data: pricesData,
    isLoading,
    error,
    refetch,
  } = useGetPricesByTicker(
    selectedTicker,
    {
      from: dateRange.from,
      to: dateRange.to,
    },
    {
      query: {
        enabled: !!selectedTicker,
        staleTime: 5 * 60 * 1000, // 5 minutes
      },
    }
  );

  const chartData: PriceDataPoint[] = useMemo(() => {
    if (!pricesData?.data || pricesData.status !== 200) {
      return [];
    }

    return pricesData.data.prices.map((item: Trade) => ({
      date: item.date,
      price: item.price,
      volume: item.volume,
      formattedDate: new Date(item.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    }));
  }, [pricesData?.data, pricesData?.status]);

  const handleTickerChange = useCallback((ticker: string) => {
    setSelectedTicker(ticker);
  }, []);

  const handleDateRangeChange = useCallback((range: { from: string; to: string }) => {
    setDateRange(range);
  }, []);

  const priceStats = useMemo(() => {
    if (chartData.length === 0) return null;

    const prices = chartData.map((d) => d.price);
    const volumes = chartData.map((d) => d.volume);

    return {
      current: prices[prices.length - 1],
      high: Math.max(...prices),
      low: Math.min(...prices),
      avgVolume: volumes.reduce((a, b) => a + b, 0) / volumes.length,
      change: prices.length > 1 ? prices[prices.length - 1] - prices[0] : 0,
      changePercent:
        prices.length > 1
          ? ((prices[prices.length - 1] - prices[0]) / prices[0]) * 100
          : 0,
    };
  }, [chartData]);

  const formatPrice = (value: number) => `$${value.toFixed(2)}`;
  const formatVolume = (value: number) =>
    new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = (props: any) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border rounded-lg p-3 shadow-lg">
          <p className="font-medium">
            {new Date(data.date).toLocaleDateString()}
          </p>
          <p className="text-blue-600">
            Price: <span className="font-mono">${data.price.toFixed(2)}</span>
          </p>
          <p className="text-green-600">
            Volume:{' '}
            <span className="font-mono">{formatVolume(data.volume)}</span>
          </p>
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
          <h1 className="text-2xl font-bold tracking-tight">Price History</h1>
          <p className="text-muted-foreground">
            Historical price and volume data with interactive charts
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
            variant={chartType === 'area' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('area')}
          >
            <BarChart3 className="h-4 w-4 mr-1" />
            Area
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Select Ticker</label>
          <TickerSelector
            selectedTicket={selectedTicker}
            onTickerChange={handleTickerChange}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Date Range</label>
          <DateRangePicker
            value={dateRange}
            onChange={handleDateRangeChange}
          />
        </div>
      </div>

      {/* Stats Cards */}
      {priceStats && (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="rounded-lg border p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm font-medium text-muted-foreground">
                Current
              </div>
            </div>
            <div className="text-2xl font-bold">
              {formatPrice(priceStats.current)}
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <div className="text-sm font-medium text-muted-foreground">
              Change
            </div>
            <div
              className={`text-2xl font-bold ${
                priceStats.change >= 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {priceStats.change >= 0 ? '+' : ''}
              {formatPrice(priceStats.change)}
            </div>
            <div
              className={`text-sm ${
                priceStats.changePercent >= 0
                  ? 'text-green-600'
                  : 'text-red-600'
              }`}
            >
              {priceStats.changePercent >= 0 ? '+' : ''}
              {priceStats.changePercent.toFixed(2)}%
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <div className="text-sm font-medium text-muted-foreground">
              High
            </div>
            <div className="text-2xl font-bold text-green-600">
              {formatPrice(priceStats.high)}
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <div className="text-sm font-medium text-muted-foreground">Low</div>
            <div className="text-2xl font-bold text-red-600">
              {formatPrice(priceStats.low)}
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <div className="text-sm font-medium text-muted-foreground">
              Avg Volume
            </div>
            <div className="text-2xl font-bold">
              {formatVolume(priceStats.avgVolume)}
            </div>
          </div>
        </div>
      )}

      {/* Charts */}
      {isLoading ? (
        <div className="flex items-center justify-center h-96 border rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading price data...</p>
          </div>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center h-96 border rounded-lg">
          <div className="text-center text-red-600">
            <p>Error loading price data</p>
            <Button onClick={() => refetch()} className="mt-2">
              Retry
            </Button>
          </div>
        </div>
      ) : chartData.length === 0 ? (
        <div className="flex items-center justify-center h-96 border rounded-lg">
          <p className="text-muted-foreground">
            No price data available for the selected range
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Price Chart */}
          <div className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold mb-4">
              {selectedTicker} Price Chart ({dateRange.from} to {dateRange.to})
            </h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'line' ? (
                  <LineChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="opacity-30"
                    />
                    <XAxis
                      dataKey="formattedDate"
                      tick={{ fontSize: 12 }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      domain={['dataMin - 5', 'dataMax + 5']}
                      tick={{ fontSize: 12 }}
                      tickFormatter={formatPrice}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#2563eb"
                      strokeWidth={2}
                      dot={false}
                      name="Price ($)"
                    />
                  </LineChart>
                ) : (
                  <AreaChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="opacity-30"
                    />
                    <XAxis
                      dataKey="formattedDate"
                      tick={{ fontSize: 12 }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      domain={['dataMin - 5', 'dataMax + 5']}
                      tick={{ fontSize: 12 }}
                      tickFormatter={formatPrice}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#2563eb"
                      fill="#2563eb"
                      fillOpacity={0.1}
                      name="Price ($)"
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Volume Chart */}
          <div className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold mb-4">Volume Chart</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis
                    dataKey="formattedDate"
                    tick={{ fontSize: 12 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={formatVolume} />
                  <Tooltip
                    formatter={(value: number) => [
                      formatVolume(value),
                      'Volume',
                    ]}
                    labelFormatter={(label) =>
                      new Date(
                        chartData.find((d) => d.formattedDate === label)
                          ?.date || ''
                      ).toLocaleDateString()
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="volume"
                    stroke="#16a34a"
                    fill="#16a34a"
                    fillOpacity={0.2}
                    name="Volume"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
