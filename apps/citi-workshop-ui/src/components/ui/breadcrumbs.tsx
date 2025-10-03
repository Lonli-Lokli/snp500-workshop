import { useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
}

export function Breadcrumbs() {
  const location = useLocation();

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const pathMap: Record<string, string> = {
      '/companies': 'Companies',
      '/prices': 'Price History',
      '/profiles': 'Company Profiles',
      '/comparison': 'Comparison',
    };

    const currentPath = location.pathname;
    const items: BreadcrumbItem[] = [];

    // Add current page
    if (pathMap[currentPath]) {
      items.push({ label: pathMap[currentPath], path: currentPath });
    }

    return items;
  };

  const breadcrumbs = getBreadcrumbs();

  if (breadcrumbs.length === 0) {
    return null; // Don't show breadcrumbs if no valid page
  }

  return (
    <div className="border-b bg-muted/30 md:hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-2 py-3 text-sm">
          {breadcrumbs.map((item, index) => (
            <div key={item.path} className="flex items-center space-x-2">
              <Home className="h-4 w-4" />
              <span className="font-medium text-primary">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}