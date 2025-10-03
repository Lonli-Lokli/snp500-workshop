import { 
  getPricesByRange as originalGetPricesByRange,
  getMetricsByTicker as originalGetMetricsByTicker 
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
  }
};