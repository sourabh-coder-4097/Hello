import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Sidebar from "@/components/Sidebar";
import { 
  CreditCard, 
  Calendar, 
  DollarSign,
  Download,
  ExternalLink,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import type { Transaction } from "@shared/schema";

export default function Billing() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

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

  const handleManageSubscription = () => {
    if (user?.stripeCustomerId) {
      // In a real app, you'd create a customer portal session
      toast({
        title: "Redirecting to Stripe",
        description: "Opening customer portal...",
      });
    } else {
      window.location.href = '/subscribe';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalSpent = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex pt-16">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900" data-testid="text-billing-title">
                Billing & Subscription
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your subscription, payment methods, and billing history
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Subscription Status */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Current Subscription
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 capitalize" data-testid="text-current-plan">
                        {user?.subscriptionPlan || 'Free'} Plan
                      </h3>
                      <div className="flex items-center mt-2">
                        <Badge 
                          className={
                            user?.subscriptionStatus === 'active' 
                              ? 'bg-green-100 text-green-800 hover:bg-green-100'
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-100'
                          }
                          data-testid="badge-subscription-status"
                        >
                          {user?.subscriptionStatus === 'active' ? (
                            <>
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Active
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-3 h-3 mr-1" />
                              {user?.subscriptionStatus || 'Inactive'}
                            </>
                          )}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      {user?.subscriptionStatus === 'active' && (
                        <div>
                          <p className="text-3xl font-bold text-gray-900">$297</p>
                          <p className="text-sm text-gray-600">lifetime</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {user?.subscriptionStatus === 'active' ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                        <div>
                          <p className="font-medium text-green-800">Subscription Active</p>
                          <p className="text-sm text-green-600">
                            You have lifetime access to all features
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-blue-800">Upgrade to Pro</p>
                          <p className="text-sm text-blue-600">
                            Get access to all premium features and priority support
                          </p>
                        </div>
                        <Button 
                          onClick={() => window.location.href = '/subscribe'}
                          className="gradient-primary text-white"
                          data-testid="button-upgrade"
                        >
                          Upgrade Now
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    {user?.subscriptionStatus === 'active' ? (
                      <Button 
                        onClick={handleManageSubscription}
                        variant="outline"
                        data-testid="button-manage-subscription"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Manage Subscription
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => window.location.href = '/subscribe'}
                        className="gradient-primary text-white"
                        data-testid="button-subscribe"
                      >
                        Subscribe Now
                      </Button>
                    )}
                    <Button 
                      variant="outline"
                      onClick={() => window.location.href = '/pricing'}
                      data-testid="button-view-plans"
                    >
                      View All Plans
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Billing Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Billing Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Spent</span>
                    <span className="font-semibold text-gray-900" data-testid="text-total-spent">
                      ${totalSpent.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Transactions</span>
                    <span className="font-semibold text-gray-900" data-testid="text-transaction-count">
                      {transactions.length}
                    </span>
                  </div>
                  {user?.subscriptionStatus === 'active' && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Next Billing</span>
                      <span className="font-semibold text-gray-900">
                        Lifetime Access
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Transaction History */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Transaction History
                  </div>
                  <Button variant="outline" size="sm" data-testid="button-download-invoices">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {transactions.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.map((transaction) => (
                          <tr 
                            key={transaction.id} 
                            className="border-b border-gray-100 hover:bg-gray-50"
                            data-testid={`row-transaction-${transaction.id}`}
                          >
                            <td className="py-4 px-4 text-sm text-gray-900">
                              {new Date(transaction.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </td>
                            <td className="py-4 px-4">
                              <div>
                                <p className="text-sm font-medium text-gray-900">
                                  {transaction.description || `${transaction.type} Payment`}
                                </p>
                                <p className="text-xs text-gray-500 capitalize">
                                  {transaction.type}
                                </p>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                              ${Number(transaction.amount).toFixed(2)} {transaction.currency?.toUpperCase()}
                            </td>
                            <td className="py-4 px-4">
                              <Badge className={getStatusColor(transaction.status)}>
                                {transaction.status}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                data-testid={`button-download-${transaction.id}`}
                              >
                                <Download className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions yet</h3>
                    <p className="text-gray-600 mb-4">
                      Your billing history will appear here once you make a purchase
                    </p>
                    <Button 
                      onClick={() => window.location.href = '/pricing'}
                      className="gradient-primary text-white"
                      data-testid="button-view-pricing"
                    >
                      View Pricing Plans
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
