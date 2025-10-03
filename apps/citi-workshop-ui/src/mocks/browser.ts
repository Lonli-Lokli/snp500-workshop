import { setupWorker } from 'msw/browser';
import { getTickersMock } from '../generated/mocks';

export const worker = setupWorker(...getTickersMock());