import React, { useState, useCallback } from 'react';
import { 
  Building2, 
  Globe, 
  MapPin, 
  Users, 
  Calendar,
  DollarSign,
  Search,
  ExternalLink
} from 'lucide-react';
import { useGetCompanyProfile } from '../generated';
import { Button } from './ui/button';

interface CompanyProfileCardProps {
  ticker: string;
}

const CompanyProfileCard: React.FC<CompanyProfileCardProps> = ({ ticker }) => {
  const {
    data: profileData,
    isLoading,
    error,
  } = useGetCompanyProfile(ticker, {
    query: {
      enabled: !!ticker,
      staleTime: 10 * 60 * 1000, // 10 minutes - profile data doesn't change often
    },
  });

  if (isLoading) {
    return (
      <div className="rounded-lg border p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-3/4"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border p-6">
        <div className="text-center text-red-600">
          <Building2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="font-medium">Error loading {ticker} profile</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!profileData?.data || 'message' in profileData.data) {
    return (
      <div className="rounded-lg border p-6">
        <div className="text-center text-muted-foreground">
          <Building2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No profile data available for {ticker}</p>
        </div>
      </div>
    );
  }

  const company = profileData.data;

  const formatMarketCap = (value?: number) => {
    if (!value) return 'N/A';
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  };

  const formatEmployees = (count?: number) => {
    if (!count) return 'N/A';
    return new Intl.NumberFormat().format(count);
  };

  return (
    <div className="rounded-lg border overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">{ticker}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{company.name}</h2>
                <p className="text-blue-600 font-medium">{company.sector}</p>
              </div>
            </div>
            {company.industry && (
              <p className="text-sm text-gray-600">Industry: {company.industry}</p>
            )}
          </div>
          {company.website && (
            <Button variant="outline" size="sm" onClick={() => window.open(company.website, '_blank')}>
              <ExternalLink className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0">
        <div className="p-4">
          <div className="flex items-center space-x-2 text-muted-foreground mb-1">
            <DollarSign className="h-4 w-4" />
            <span className="text-sm font-medium">Market Cap</span>
          </div>
          <p className="text-xl font-bold">{formatMarketCap(company.marketCap)}</p>
        </div>

        <div className="p-4">
          <div className="flex items-center space-x-2 text-muted-foreground mb-1">
            <Users className="h-4 w-4" />
            <span className="text-sm font-medium">Employees</span>
          </div>
          <p className="text-xl font-bold">{formatEmployees(company.employees)}</p>
        </div>

        <div className="p-4">
          <div className="flex items-center space-x-2 text-muted-foreground mb-1">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-medium">Founded</span>
          </div>
          <p className="text-xl font-bold">{company.founded || 'N/A'}</p>
        </div>

        <div className="p-4">
          <div className="flex items-center space-x-2 text-muted-foreground mb-1">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">Headquarters</span>
          </div>
          <p className="text-xl font-bold">{company.headquarters || 'N/A'}</p>
        </div>
      </div>

      {/* Description */}
      {company.description && (
        <div className="p-6">
          <h3 className="font-semibold mb-3 flex items-center">
            <Building2 className="h-4 w-4 mr-2" />
            About {company.name}
          </h3>
          <p className="text-gray-700 leading-relaxed">{company.description}</p>
        </div>
      )}

      {/* Additional Info */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {company.website && (
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <a 
                href={company.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {company.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
          {company.ceo && (
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">CEO: <span className="font-medium">{company.ceo}</span></span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export function CompanyProfiles() {
  const [searchTicker, setSearchTicker] = useState<string>('');
  const [selectedTickers, setSelectedTickers] = useState<string[]>(['AAPL', 'MSFT', 'GOOGL']);

  const popularTickers = [
    'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX',
    'ORCL', 'CRM', 'ADBE', 'INTC', 'AMD', 'PYPL', 'UBER', 'SPOT'
  ];

  const handleAddTicker = useCallback(() => {
    const ticker = searchTicker.toUpperCase().trim();
    if (ticker && !selectedTickers.includes(ticker)) {
      setSelectedTickers(prev => [...prev, ticker]);
      setSearchTicker('');
    }
  }, [searchTicker, selectedTickers]);

  const handleRemoveTicker = useCallback((ticker: string) => {
    setSelectedTickers(prev => prev.filter(t => t !== ticker));
  }, []);

  const handleQuickAdd = useCallback((ticker: string) => {
    if (!selectedTickers.includes(ticker)) {
      setSelectedTickers(prev => [...prev, ticker]);
    }
  }, [selectedTickers]);

  return (
    <div className="w-full space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Company Profiles</h1>
          <p className="text-muted-foreground">
            Detailed information about S&P 500 companies
          </p>
        </div>
      </div>

      {/* Search and Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex flex-1 items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Enter ticker symbol (e.g., AAPL)"
              value={searchTicker}
              onChange={(e) => setSearchTicker(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTicker()}
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <Button onClick={handleAddTicker} disabled={!searchTicker.trim()}>
              Add
            </Button>
          </div>
        </div>

        {/* Quick Add Buttons */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Quick add popular stocks:</label>
          <div className="flex flex-wrap gap-2">
            {popularTickers.map((ticker) => (
              <Button
                key={ticker}
                variant={selectedTickers.includes(ticker) ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleQuickAdd(ticker)}
                disabled={selectedTickers.includes(ticker)}
              >
                {ticker}
              </Button>
            ))}
          </div>
        </div>

        {/* Selected Tickers */}
        {selectedTickers.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Selected companies ({selectedTickers.length}):
            </label>
            <div className="flex flex-wrap gap-2">
              {selectedTickers.map((ticker) => (
                <div key={ticker} className="flex items-center bg-blue-50 rounded-full px-3 py-1">
                  <span className="text-sm font-medium text-blue-700">{ticker}</span>
                  <button
                    onClick={() => handleRemoveTicker(ticker)}
                    className="ml-2 text-blue-500 hover:text-blue-700"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Company Profile Cards */}
      <div className="space-y-6">
        {selectedTickers.map((ticker) => (
          <CompanyProfileCard key={ticker} ticker={ticker} />
        ))}
      </div>

      {selectedTickers.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No companies selected</h3>
          <p className="text-muted-foreground mb-4">
            Add some ticker symbols to view detailed company profiles
          </p>
          <Button onClick={() => setSelectedTickers(['AAPL', 'MSFT'])}>
            Add Sample Companies
          </Button>
        </div>
      )}
    </div>
  );
}