import { Route, Routes, Link } from 'react-router-dom';
import { TickerTable } from '../components/TickerTable';

export function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center space-x-8">
            <Link to="/" className="text-lg font-semibold">
              S&P 500 Analytics
            </Link>
            <div className="flex space-x-6">
              <Link 
                to="/" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Tickers
              </Link>
              <Link 
                to="/metrics" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Metrics
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto">
        <Routes>
          <Route path="/" element={<TickerTable />} />
          <Route
            path="/metrics"
            element={
              <div className="p-6">
                <h1 className="text-2xl font-bold">Metrics</h1>
                <p className="text-muted-foreground">Coming soon...</p>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
