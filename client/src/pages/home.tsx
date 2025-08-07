import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navigation from "@/components/Navigation";
import StatsCard from "@/components/StatsCard";
import type { Transaction, Analytics } from "@shared/schema";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Shield,
  Plus,
  CreditCard,
  BarChart3,
  Zap
} from "lucide-react";

export default function Home() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: analytics } = useQuery<Analytics[]>({
    queryKey: ['/api/analytics/user'],
    retry: false,
  });

  const { data: transactions = [] } = useQuery<Transaction[]>({
    queryKey: ['/api/transactions'],
    retry: false,
  });

  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900" data-testid="text-welcome">
                  Welcome back, {user?.firstName || 'there'}! 👋
                </h1>
                <p className="text-gray-600 mt-2">
                  Here's what's happening with your account today.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/dashboard">
                  <Button className="gradient-primary text-white" data-testid="button-dashboard">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Account Status"
              value={user?.subscriptionStatus === 'active' ? 'Active' : 'Free'}
              icon={Shield}
              color="blue"
              testId="account-status"
            />
            <StatsCard
              title="Current Plan"
              value={user?.subscriptionPlan || 'Free'}
              icon={Zap}
              color="purple"
              testId="current-plan"
            />
            <StatsCard
              title="Total Transactions"
              value={transactions.length}
              icon={DollarSign}
              color="green"
              testId="total-transactions"
            />
            <StatsCard
              title="Member Since"
              value={user?.createdAt ? new Date(user.createdAt).getFullYear() : 'N/A'}
              icon={Users}
              color="yellow"
              testId="member-since"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/profile">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    data-testid="button-edit-profile"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
                
                <Link href="/billing">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    data-testid="button-manage-billing"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Manage Billing
                  </Button>
                </Link>
                
                <Link href="/dashboard">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    data-testid="button-view-analytics"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>

                {user?.subscriptionStatus !== 'active' && (
                  <Link href="/subscribe">
                    <Button 
                      className="w-full gradient-primary text-white"
                      data-testid="button-upgrade"
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Upgrade to Pro
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                {transactions.length > 0 ? (
                  <div className="space-y-4">
                    {transactions.slice(0, 5).map((transaction) => (
                      <div 
                        key={transaction.id} 
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        data-testid={`transaction-${transaction.id}`}
                      >
                        <div>
                          <p className="font-medium text-gray-900">
                            {transaction.description || 'Payment'}
                          </p>
                          <p className="text-sm text-gray-600">
                            {new Date(transaction.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            ${transaction.amount}
                          </p>
                          <p className={`text-sm ${
                            transaction.status === 'completed' 
                              ? 'text-green-600' 
                              : transaction.status === 'failed'
                              ? 'text-red-600'
                              : 'text-yellow-600'
                          }`}>
                            {transaction.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions yet</h3>
                    <p className="text-gray-600 mb-4">Start by upgrading to a premium plan</p>
                    <Link href="/pricing">
                      <Button variant="outline" data-testid="button-view-pricing">
                        View Pricing
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Subscription Status */}
          {user?.subscriptionStatus !== 'active' && (
            <Card className="mt-8 border-blue-200 bg-blue-50">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">
                      Unlock Premium Features
                    </h3>
                    <p className="text-blue-700">
                      Upgrade to access advanced analytics, priority support, and more powerful tools.
                    </p>
                  </div>
                  <Link href="/subscribe">
                    <Button className="gradient-primary text-white" data-testid="button-upgrade-premium">
                      Upgrade Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
