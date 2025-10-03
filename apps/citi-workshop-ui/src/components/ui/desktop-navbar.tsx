import { Link, useLocation } from 'react-router-dom';
import LogoSvg from '../../assets/logo.svg';

const navigationItems = [
  { name: 'Companies', href: '/companies' },
  { name: 'Price History', href: '/prices' },
  { name: 'Company Profiles', href: '/profiles' },
  { name: 'Comparison', href: '/comparison' }
];

export function DesktopNavbar() {
  const location = useLocation();

  const getLinkClassName = (path: string) => {
    const isActive = location.pathname === path;
    return `relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
      isActive 
        ? 'text-primary bg-background shadow-md border border-border/50 ring-1 ring-primary/20' 
        : 'text-muted-foreground hover:text-primary hover:bg-background/50 hover:shadow-sm'
    }`;
  };

  return (
    <nav className="hidden md:block sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link 
            to="/companies" 
            className="flex items-center transition-all duration-200 hover:opacity-80"
          >
            <img 
              src={LogoSvg} 
              alt="S&P Analytics" 
              className="h-8 w-auto"
            />
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-2 bg-muted/30 rounded-xl p-1">
            {navigationItems.map((item) => (
              <Link 
                key={item.name}
                to={item.href} 
                className={getLinkClassName(item.href)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}