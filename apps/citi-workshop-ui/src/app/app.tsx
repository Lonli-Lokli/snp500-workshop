import { useState } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { TickerTable } from '../components/TickerTable';
import { PriceHistory } from '../components/PriceHistory';
import { CompanyProfiles } from '../components/CompanyProfiles';
import { CompanyComparison } from '../components/CompanyComparison';
import { Breadcrumbs } from '../components/ui/breadcrumbs';
import { MobileMenu } from '../components/ui/mobile-menu';
import { DesktopNavbar } from '../components/ui/desktop-navbar';
import { MobileHeader } from '../components/ui/mobile-header';

export function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuStateChange = (state: { isOpen: boolean }) => {
    setIsMobileMenuOpen(state.isOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Navigation */}
      <DesktopNavbar />

      {/* Mobile Navigation */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onStateChange={handleMobileMenuStateChange}
        onClose={closeMobileMenu}
      />

      {/* Mobile Header */}
      <MobileHeader />

      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Main Content */}
      <main className="container mx-auto animate-in fade-in duration-300">
        <Routes>
          <Route path="/" element={<Navigate to="/companies" replace />} />
          <Route path="/companies" element={<TickerTable />} />
          <Route path="/prices" element={<PriceHistory />} />
          <Route path="/profiles" element={<CompanyProfiles />} />
          <Route path="/comparison" element={<CompanyComparison />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
