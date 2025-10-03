import { setupWorker } from 'msw/browser';
import { 
  getTickersMock,
  getMetricsMock,
  getPricesMock 
} from '../generated/mocks';

export const worker = setupWorker(
  ...getTickersMock(),
  ...getMetricsMock(),
  ...getPricesMock()
);