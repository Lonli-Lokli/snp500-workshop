import { Link, useLocation } from 'react-router-dom';
import { slide as BurgerMenu } from 'react-burger-menu';
import { Building2, TrendingUp, User, BarChart3 } from 'lucide-react';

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

interface MobileMenuProps {
  isOpen: boolean;
  onStateChange: (state: { isOpen: boolean }) => void;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onStateChange, onClose }: MobileMenuProps) {
  const location = useLocation();

  const isActiveRoute = (href: string) => location.pathname === href;

  // Note: Menu will close automatically when user clicks a navigation link

  return (
    <BurgerMenu
      isOpen={isOpen}
      onStateChange={onStateChange}
      width={280}
      disableAutoFocus
      noOverlay={false}
    >
        {/* Menu Header */}
        <div className="p-6 border-b border-border">
          <Link 
            to="/companies"
            className="flex items-center space-x-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors"
            onClick={onClose}
          >
            <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S&P</span>
            </div>
            <span>Analytics</span>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(item.href);
            
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose}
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

        {/* Menu Footer */}
        <div className="p-4 border-t border-border bg-muted/20">
          <div className="text-xs text-muted-foreground text-center">
            <div className="font-medium">S&P 500 Analytics</div>
            <div>Financial Dashboard</div>
          </div>
        </div>
      </BurgerMenu>
  );
}