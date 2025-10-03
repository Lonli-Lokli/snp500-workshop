// Fallback mock data for production environments
export const mockData = {
  tickers: [
    { ticker: 'AAPL', name: 'Apple Inc.' },
    { ticker: 'MSFT', name: 'Microsoft Corporation' },
    { ticker: 'GOOGL', name: 'Alphabet Inc.' },
    { ticker: 'TSLA', name: 'Tesla, Inc.' },
    { ticker: 'AMZN', name: 'Amazon.com, Inc.' },
    { ticker: 'META', name: 'Meta Platforms, Inc.' },
    { ticker: 'NVDA', name: 'NVIDIA Corporation' },
    { ticker: 'NFLX', name: 'Netflix, Inc.' }
  ],

  generatePriceData: (tickers: string[], fromDate: string, toDate: string) => {
    const startDate = new Date(fromDate);
    const endDate = new Date(toDate);
    const dates: string[] = [];
    
    // Generate date range
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0]);
    }
    
    const data: { [ticker: string]: Array<{ date: string, ticker: string, price: number, volume: number }> } = {};
    
    tickers.forEach(ticker => {
      let basePrice = 100;
      
      // Set realistic base prices
      switch (ticker) {
        case 'AAPL': basePrice = 175; break;
        case 'MSFT': basePrice = 420; break;
        case 'GOOGL': basePrice = 138; break;
        case 'TSLA': basePrice = 248; break;
        case 'AMZN': basePrice = 145; break;
        case 'META': basePrice = 325; break;
        case 'NVDA': basePrice = 460; break;
        case 'NFLX': basePrice = 380; break;
        default: basePrice = 100 + Math.random() * 200;
      }
      
      data[ticker] = dates.map((date) => {
        const volatility = 0.03;
        const change = (Math.random() - 0.5) * 2 * volatility;
        basePrice = basePrice * (1 + change);
        
        return {
          date,
          ticker,
          price: Math.round(basePrice * 100) / 100,
          volume: Math.floor(Math.random() * 10000000) + 1000000
        };
      });
    });
    
    return {
      from: fromDate,
      to: toDate,
      data
    };
  },

  generateMetrics: (ticker: string) => ({
    ticker,
    marketCap: Math.floor(Math.random() * 2000000000000) + 500000000000,
    employees: Math.floor(Math.random() * 150000) + 10000,
    headquarters: 'Cupertino, CA',
    founded: '1976',
    sector: 'Technology'
  })
};