import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Sidebar from "@/components/Sidebar";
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
  AlertTriangle
} from "lucide-react";

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: userAnalytics = [] } = useQuery<Analytics[]>({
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

  const totalRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const recentActivity = [
    {
      id: '1',
      type: 'signup',
      description: 'Account created',
      time: '2 minutes ago',
      icon: Users,
      color: 'blue'
    },
    {
      id: '2',
      type: 'payment',
      description: 'Payment received',
      time: '1 hour ago',
      icon: DollarSign,
      color: 'green'
    },
    {
      id: '3',
      type: 'warning',
      description: 'Subscription needs attention',
      time: '2 hours ago',
      icon: AlertTriangle,
      color: 'yellow'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex pt-16">
        <Sidebar />
        
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900" data-testid="text-dashboard-title">
                  Dashboard
                </h1>
                <p className="text-gray-600 mt-2">
                  Overview of your account and recent activity
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button 
                  className="gradient-primary text-white"
                  data-testid="button-create-project"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Project
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Account Status"
              value={user?.subscriptionStatus === 'active' ? 'Active' : 'Free'}
              icon={Shield}
              color="blue"
              testId="account-status"
            />
            <StatsCard
              title="Total Revenue"
              value={`$${totalRevenue.toFixed(2)}`}
              icon={DollarSign}
              color="green"
              testId="total-revenue"
            />
            <StatsCard
              title="Analytics Events"
              value={userAnalytics.length}
              icon={BarChart3}
              color="purple"
              testId="analytics-events"
            />
            <StatsCard
              title="Transactions"
              value={transactions.length}
              icon={CreditCard}
              color="yellow"
              testId="total-transactions"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-3" data-testid={`activity-${activity.id}`}>
                      <div className={`w-8 h-8 bg-${activity.color}-100 rounded-full flex items-center justify-center`}>
                        <activity.icon className={`w-4 h-4 text-${activity.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.description}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    variant="ghost"
                    data-testid="button-create-project"
                  >
                    <div className="flex items-center">
                      <Plus className="w-5 h-5 text-blue-600 mr-3" />
                      <span className="text-blue-700 font-medium">Create New Project</span>
                    </div>
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                  </Button>

                  <Button 
                    className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                    variant="ghost"
                    onClick={() => window.location.href = '/billing'}
                    data-testid="button-manage-billing"
                  >
                    <div className="flex items-center">
                      <CreditCard className="w-5 h-5 text-green-600 mr-3" />
                      <span className="text-green-700 font-medium">Manage Billing</span>
                    </div>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </Button>

                  <Button 
                    className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                    variant="ghost"
                    data-testid="button-view-analytics"
                  >
                    <div className="flex items-center">
                      <BarChart3 className="w-5 h-5 text-purple-600 mr-3" />
                      <span className="text-purple-700 font-medium">View Analytics</span>
                    </div>
                    <TrendingUp className="w-4 h-4 text-purple-600" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length > 0 ? (
                <div className="space-y-4">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div 
                      key={transaction.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      data-testid={`transaction-${transaction.id}`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {transaction.description || `${transaction.type} payment`}
                          </p>
                          <p className="text-sm text-gray-600">
                            {new Date(transaction.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${Number(transaction.amount).toFixed(2)}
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
                  <p className="text-gray-600">Transactions will appear here when you make purchases</p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
