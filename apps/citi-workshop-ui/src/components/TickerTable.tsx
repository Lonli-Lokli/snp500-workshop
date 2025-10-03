import React, { useState, useMemo, useCallback } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
  SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, Calendar, Loader2, Search } from 'lucide-react';
import {
  useGetTickerList,
  useGetMetricsByTicker,
  CompanyInfo,
} from '../generated';
import { Button } from './ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface CompanyData {
  ticker: string;
  name?: string;
  sector?: string;
  industry?: string;
  marketCap?: number;
  index: number;
}

export function TickerTable() {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [sorting, setSorting] = useState<SortingState>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const {
    data: tickerData,
    isLoading,
    error,
    refetch,
  } = useGetTickerList(
    { date: selectedDate },
    {
      query: {
        enabled: !!selectedDate,
        staleTime: 5 * 60 * 1000, // 5 minutes
      },
    }
  );

  const companies: CompanyData[] = useMemo(() => 
    (tickerData?.data && 'companies' in tickerData.data
      ? tickerData.data.companies?.map(
          (company: CompanyInfo, index: number) => ({
            ticker: company.ticker,
            name: company.name,
            sector: company.sector,
            industry: company.industry,
            marketCap: company.marketCap,
            index: index + 1,
          })
        )
      : []) || [], [tickerData?.data]);

  const toggleRowExpansion = useCallback((symbol: string) => {
    setExpandedRows((prev) => {
      const newExpanded = new Set(prev);
      if (newExpanded.has(symbol)) {
        newExpanded.delete(symbol);
      } else {
        newExpanded.add(symbol);
      }
      return newExpanded;
    });
  }, []);

  // Component to handle metrics loading using the proper hook
  const MetricsDisplay = React.memo(({ symbol }: { symbol: string }) => {
    const {
      data: metricsData,
      isLoading,
      error,
    } = useGetMetricsByTicker(symbol, {
      query: {
        enabled: true, // Always enabled when component is rendered
      },
    });

    if (isLoading) {
      return (
        <div className="flex items-center space-x-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="text-sm">Loading metrics...</span>
        </div>
      );
    }

    if (error) {
      return <span className="text-red-500 text-xs">Error loading data</span>;
    }

    if (!metricsData?.data || !('avgPrice' in metricsData.data)) {
      return (
        <span className="text-muted-foreground text-xs">No data available</span>
      );
    }

    const metrics = metricsData.data;

    return (
      <div className="space-y-1 text-xs">
        <div>
          Last:{' '}
          <span className="font-mono">
            ${metrics.last?.price?.toFixed(2) || '0.00'}
          </span>
        </div>
        <div>
          Avg:{' '}
          <span className="font-mono">
            ${metrics.avgPrice?.toFixed(2) || '0.00'}
          </span>
        </div>
        <div>
          Vol:{' '}
          <span className="font-mono">
            {new Intl.NumberFormat().format(metrics.totalVolume || 0)}
          </span>
        </div>
        <div>
          Trades: <span className="font-mono">{metrics.count || 0}</span>
        </div>
        <div className="text-muted-foreground">
          Range: ${metrics.minPrice?.toFixed(2) || '0.00'} - $
          {metrics.maxPrice?.toFixed(2) || '0.00'}
        </div>
      </div>
    );
  });

  const columns: ColumnDef<CompanyData>[] = useMemo(() => [
    {
      accessorKey: 'index',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="h-auto p-0 font-medium"
        >
          #
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="text-center font-mono text-sm text-muted-foreground">
          {row.getValue('index')}
        </div>
      ),
      size: 50,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="h-auto p-0 font-medium"
        >
          Company
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const company = row.original;

        return (
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <div className="font-semibold text-sm">
                {company.name || company.ticker}
              </div>
              <div className="text-xs text-muted-foreground font-mono">
                {company.ticker}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleRowExpansion(company.ticker)}
              className="h-6 w-6 p-0 ml-2"
            >
              {expandedRows.has(company.ticker) ? '−' : '+'}
            </Button>
          </div>
        );
      },
      filterFn: 'includesString',
      size: 300,
    },
    {
      accessorKey: 'sector',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="h-auto p-0 font-medium"
        >
          Sector
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const sector = row.getValue('sector') as string;
        const industry = row.original.industry;

        return (
          <div className="flex flex-col">
            <div className="text-sm font-medium">{sector || 'N/A'}</div>
            {industry && (
              <div className="text-xs text-muted-foreground">{industry}</div>
            )}
          </div>
        );
      },
      filterFn: 'includesString',
      size: 180,
    },
    {
      accessorKey: 'marketCap',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="h-auto p-0 font-medium"
        >
          Market Cap
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const marketCap = row.getValue('marketCap') as number;
        if (!marketCap)
          return <span className="text-muted-foreground">N/A</span>;

        const formatMarketCap = (value: number) => {
          if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
          if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
          if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
          return `$${value.toLocaleString()}`;
        };

        return (
          <div className="font-mono text-sm">{formatMarketCap(marketCap)}</div>
        );
      },
      size: 120,
    },
    {
      accessorKey: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        const isExpanded = expandedRows.has(row.original.ticker);
        return (
          <div className="text-center">
            <span className="text-muted-foreground text-xs">
              {isExpanded ? 'Metrics loaded below' : 'Click + to expand'}
            </span>
          </div>
        );
      },
      size: 220,
    },
  ], [toggleRowExpansion, expandedRows]);

  const table = useReactTable({
    data: companies,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      globalFilter: searchTerm,
    },
    onGlobalFilterChange: setSearchTerm,
  });

  const handleDateChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(event.target.value);
  }, []);

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <div className="w-full space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            S&P 500 Companies
          </h1>
          <p className="text-muted-foreground">
            Browse available companies and click + to view detailed metrics on
            demand
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            onClick={handleRefresh}
            disabled={isLoading}
            variant="outline"
            size="sm"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              'Refresh'
            )}
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <label htmlFor="date-picker" className="text-sm font-medium">
            Date:
          </label>
          <input
            id="date-picker"
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>
      </div>

      {/* Data Info */}
      {tickerData?.data && 'date' in tickerData.data && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div>
            Showing {table.getFilteredRowModel().rows.length} of{' '}
            {companies.length} active companies with live metrics for{' '}
            {tickerData.data.date}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Loading companies...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <div className="text-destructive">
                    Error loading companies: {error.message}
                  </div>
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => {
                const isExpanded = expandedRows.has(row.original.ticker);
                return (
                  <React.Fragment key={row.id}>
                    <TableRow data-state={row.getIsSelected() && 'selected'}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                    {isExpanded && (
                      <TableRow>
                        <TableCell colSpan={columns.length} className="p-0">
                          <div className="p-4 border-t bg-muted/50">
                            <div className="space-y-2">
                              <h4 className="font-semibold text-sm">
                                Detailed Financial Metrics
                              </h4>
                              <MetricsDisplay symbol={row.original.ticker} />
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No companies found for this date.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
