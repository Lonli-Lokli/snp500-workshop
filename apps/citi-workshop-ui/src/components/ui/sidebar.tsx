import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  X, 
  Building2, 
  TrendingUp, 
  User, 
  BarChart3
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  {
    name: 'Companies',
    href: '/companies',
    icon: Building2,
    description: 'S&P 500 companies overview'
  },
  {
    name: 'Price History',
    href: '/prices',
    icon: TrendingUp,
    description: 'Historical price charts'
  },
  {
    name: 'Company Profiles',
    href: '/profiles',
    icon: User,
    description: 'Detailed company information'
  },
  {
    name: 'Comparison',
    href: '/comparison',
    icon: BarChart3,
    description: 'Compare multiple companies'
  }
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Close sidebar when route changes (mobile)
  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  const isActiveRoute = (href: string) => location.pathname === href;

  return (
    <>
      {/* Backdrop - Mobile only */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-background border-r transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <Link 
            to="/companies"
            className="flex items-center space-x-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors"
          >
            <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S&P</span>
            </div>
            <span>Analytics</span>
          </Link>
          
          {/* Close button - Mobile only */}
          <button 
            onClick={onClose}
            className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-accent/50 transition-colors lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(item.href);
            
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`
                  flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group
                  ${isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-muted-foreground hover:text-primary hover:bg-accent/50'
                  }
                `}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-primary'}`} />
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{item.name}</div>
                  <div className={`text-xs truncate ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground/70'}`}>
                    {item.description}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-muted/20">
          <div className="text-xs text-muted-foreground text-center">
            <div className="font-medium">S&P 500 Analytics</div>
            <div>Financial Dashboard</div>
          </div>
        </div>
      </div>
    </>
  );
}