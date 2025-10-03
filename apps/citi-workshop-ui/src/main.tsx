import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import { QueryProvider } from './providers/QueryProvider';

// Start MSW when enabled (development or when explicitly enabled in production)
if (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_API === 'true') {
  import('./mocks/browser').then(({ worker }) =>
    worker.start({
      onUnhandledRequest: 'bypass',
    })
  );
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <StrictMode>
    <QueryProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryProvider>
  </StrictMode>
);
