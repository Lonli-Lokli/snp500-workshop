import { Link } from 'react-router-dom';

export function MobileHeader() {
  return (
    <header className="md:hidden sticky top-0 z-20 bg-background/95 backdrop-blur border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-center ml-12">
          <Link 
            to="/companies"
            className="flex items-center space-x-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors"
          >
            <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S&P</span>
            </div>
            <span>Analytics</span>
          </Link>
        </div>
      </div>
    </header>
  );
}