import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Zap } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuth();

  return (
    <nav className="bg-white shadow-sm border-b fixed w-full z-50" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center" data-testid="link-home">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold text-gradient">MicroSaaS Fast</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:items-center md:space-x-8">
              <Link 
                href="/blog" 
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  location.startsWith('/blog') 
                    ? 'text-primary' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                data-testid="link-blog"
              >
                Blog
              </Link>
              {!isAuthenticated && (
                <Link 
                  href="/pricing" 
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    location === '/pricing' 
                      ? 'text-primary' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  data-testid="link-pricing"
                >
                  Pricing
                </Link>
              )}
              {isAuthenticated && (
                <>
                  <Link 
                    href="/dashboard" 
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      location === '/dashboard' 
                        ? 'text-primary' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    data-testid="link-dashboard"
                  >
                    Dashboard
                  </Link>
                  {user?.isAdmin && (
                    <Link 
                      href="/admin" 
                      className={`px-3 py-2 text-sm font-medium transition-colors ${
                        location === '/admin' 
                          ? 'text-primary' 
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                      data-testid="link-admin"
                    >
                      Admin
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link href="/profile" data-testid="link-profile">
                  <Button variant="ghost" className="text-gray-600 hover:text-gray-900" data-testid="button-profile">
                    Profile
                  </Button>
                </Link>
                <Button 
                  onClick={() => window.location.href = '/api/logout'} 
                  variant="outline"
                  data-testid="button-logout"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button 
                  onClick={() => window.location.href = '/api/login'} 
                  variant="ghost" 
                  className="text-gray-600 hover:text-gray-900"
                  data-testid="button-signin"
                >
                  Sign In
                </Button>
                <Button 
                  onClick={() => window.location.href = '/api/login'} 
                  className="gradient-primary text-white hover:shadow-lg transition-all transform hover:scale-105"
                  data-testid="button-getstarted"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
