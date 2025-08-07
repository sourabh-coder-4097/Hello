import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  User, 
  CreditCard, 
  BarChart3, 
  Settings, 
  LogOut 
} from "lucide-react";

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Billing', href: '/billing', icon: CreditCard },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen" data-testid="sidebar">
      <nav className="mt-8 px-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href} data-testid={`link-${item.name.toLowerCase()}`}>
              <div
                className={cn(
                  isActive
                    ? 'bg-blue-50 border-r-2 border-blue-500 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50',
                  'group flex items-center px-2 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors'
                )}
              >
                <item.icon
                  className={cn(
                    isActive ? 'text-blue-500' : 'text-gray-400',
                    'mr-3 h-5 w-5'
                  )}
                />
                {item.name}
              </div>
            </Link>
          );
        })}
        
        <div className="pt-4 mt-4 border-t border-gray-200">
          <button
            onClick={() => window.location.href = '/api/logout'}
            className="text-gray-700 hover:bg-gray-50 group flex items-center px-2 py-2 text-sm font-medium rounded-md w-full transition-colors"
            data-testid="button-logout"
          >
            <LogOut className="text-gray-400 mr-3 h-5 w-5" />
            Sign Out
          </button>
        </div>
      </nav>
    </div>
  );
}
