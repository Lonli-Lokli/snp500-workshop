import { setupWorker } from 'msw/browser';
import { http, HttpResponse, delay } from 'msw';
import { 
  getTickersMock,
  getMetricsMock,
  getPricesMock 
} from '../generated/mocks';

// Custom mock for price range data with real tickers
const getPricesByRangeHandler = http.post('*/v1/prices:range', async ({ request }) => {
  await delay(1000);
  
  const body = await request.json() as { tickers: string[], from: string, to: string };
  const { tickers, from, to } = body;
  
  console.log('Mock API called with:', { tickers, from, to });
  
  // Generate realistic mock data for requested tickers
  const data: { [ticker: string]: Array<{ date: string, ticker: string, price: number, volume: number }> } = {};
  
  // Generate date range
  const startDate = new Date(from);
  const endDate = new Date(to);
  const dates: string[] = [];
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    dates.push(d.toISOString().split('T')[0]);
  }
  
  // Generate realistic prices for each ticker
  tickers.forEach(ticker => {
    let basePrice = 100; // Base price
    
    // Set realistic base prices for known tickers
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
    
    data[ticker] = dates.map((date, index) => {
      // Add some realistic price movement
      const volatility = 0.03; // 3% daily volatility
      const change = (Math.random() - 0.5) * 2 * volatility;
      basePrice = basePrice * (1 + change);
      
      return {
        date,
        ticker,
        price: Math.round(basePrice * 100) / 100, // Round to 2 decimal places
        volume: Math.floor(Math.random() * 10000000) + 1000000 // Random volume
      };
    });
  });
  
  const response = {
    from,
    to,
    data
  };
  
  console.log('Mock API returning:', response);
  
  return HttpResponse.json(response);
});

export const worker = setupWorker(
  ...getTickersMock(),
  ...getMetricsMock(),
  getPricesByRangeHandler, // Use our custom handler instead of the generated one
  ...getPricesMock().filter(handler => !handler.info.header.includes('prices:range')) // Remove the generated range handler
);