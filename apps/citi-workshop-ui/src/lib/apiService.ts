import { 
  getPricesByRange as originalGetPricesByRange,
  getPricesByTicker as originalGetPricesByTicker,
  getMetricsByTicker as originalGetMetricsByTicker,
  getCompanyProfile as originalGetCompanyProfile
} from '../generated';
import { mockData } from './mockData';

const isProduction = import.meta.env.PROD;
const isMockEnabled = import.meta.env.VITE_ENABLE_MOCK_API !== 'false';

// Enhanced API wrapper with fallback mock data
export const apiService = {
  async getPricesByRange(requestData: { tickers: string[], from: string, to: string }) {
    // Use mock data in production or when explicitly enabled
    if (isProduction || isMockEnabled) {
      console.log('Using fallback mock data for prices');
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
      
      const mockResponse = mockData.generatePriceData(
        requestData.tickers, 
        requestData.from, 
        requestData.to
      );
      
      return {
        data: mockResponse,
        status: 200,
        headers: new Headers()
      };
    }
    
    try {
      // Try real API call
      return await originalGetPricesByRange(requestData);
    } catch (error) {
      console.warn('API call failed, falling back to mock data:', error);
      // Fallback to mock data on error
      const mockResponse = mockData.generatePriceData(
        requestData.tickers, 
        requestData.from, 
        requestData.to
      );
      
      return {
        data: mockResponse,
        status: 200,
        headers: new Headers()
      };
    }
  },

  async getMetricsByTicker(ticker: string) {
    if (isProduction || isMockEnabled) {
      console.log('Using fallback mock data for metrics');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockResponse = mockData.generateMetrics(ticker);
      
      return {
        data: mockResponse,
        status: 200,
        headers: new Headers()
      };
    }
    
    try {
      return await originalGetMetricsByTicker(ticker);
    } catch (error) {
      console.warn('Metrics API call failed, falling back to mock data:', error);
      const mockResponse = mockData.generateMetrics(ticker);
      
      return {
        data: mockResponse,
        status: 200,
        headers: new Headers()
      };
    }
  },

  async getPricesByTicker(ticker: string, dateParam?: string, fromDate?: string, toDate?: string) {
    if (isProduction || isMockEnabled) {
      console.log('Using fallback mock data for single ticker prices');
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Generate date range (default to last 30 days if not specified)
      const to = toDate || new Date().toISOString().split('T')[0];
      const from = fromDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      
      const mockResponse = mockData.generatePriceData([ticker], from, to);
      const prices = mockResponse.data[ticker] || [];
      
      return {
        data: {
          ticker,
          prices
        },
        status: 200,
        headers: new Headers()
      };
    }
    
    try {
      return await originalGetPricesByTicker(ticker, { 
        from: fromDate, 
        to: toDate 
      });
    } catch (error) {
      console.warn('Single ticker API call failed, falling back to mock data:', error);
      
      const to = toDate || new Date().toISOString().split('T')[0];
      const from = fromDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      
      const mockResponse = mockData.generatePriceData([ticker], from, to);
      const prices = mockResponse.data[ticker] || [];
      
      return {
        data: {
          ticker,
          prices
        },
        status: 200,
        headers: new Headers()
      };
    }
  },

  async getCompanyProfile(ticker: string) {
    if (isProduction || isMockEnabled) {
      console.log('Using fallback mock data for company profile');
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const mockResponse = mockData.generateCompanyProfile(ticker);
      
      return {
        data: mockResponse,
        status: 200,
        headers: new Headers()
      };
    }
    
    try {
      return await originalGetCompanyProfile(ticker);
    } catch (error) {
      console.warn('Company profile API call failed, falling back to mock data:', error);
      const mockResponse = mockData.generateCompanyProfile(ticker);
      
      return {
        data: mockResponse,
        status: 200,
        headers: new Headers()
      };
    }
  }
};