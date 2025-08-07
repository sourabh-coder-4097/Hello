import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Sidebar from "@/components/Sidebar";
import StatsCard from "@/components/StatsCard";
import { 
  Users, 
  DollarSign, 
  BarChart3,
  Mail,
  Plus,
  Edit,
  Trash2,
  Eye,
  Shield
} from "lucide-react";
import type { BlogPost, Waitlist } from "@shared/schema";

interface GlobalAnalytics {
  totalUsers: number;
  totalRevenue: number;
  totalTransactions: number;
}

export default function Admin() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: globalAnalytics } = useQuery<GlobalAnalytics>({
    queryKey: ['/api/analytics/global'],
    retry: false,
  });

  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog/posts'],
    retry: false,
  });

  const { data: waitlist = [] } = useQuery<Waitlist[]>({
    queryKey: ['/api/waitlist'],
    retry: false,
  });

  useEffect(() => {
    if (!isLoading && (!user || !user.isAdmin)) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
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

  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
            <p className="text-gray-600">You don't have permission to access the admin panel.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex pt-16">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900" data-testid="text-admin-title">
                    Admin Dashboard
                  </h1>
                  <p className="text-gray-600 mt-2">
                    Manage users, content, and system analytics
                  </p>
                </div>
                <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
                  <Shield className="w-3 h-3 mr-1" />
                  Administrator
                </Badge>
              </div>
            </div>

            {/* Global Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Users"
                value={globalAnalytics?.totalUsers || 0}
                icon={Users}
                color="blue"
                testId="total-users"
              />
              <StatsCard
                title="Total Revenue"
                value={`$${globalAnalytics?.totalRevenue?.toFixed(2) || '0.00'}`}
                icon={DollarSign}
                color="green"
                testId="total-revenue"
              />
              <StatsCard
                title="Total Transactions"
                value={globalAnalytics?.totalTransactions || 0}
                icon={BarChart3}
                color="purple"
                testId="total-transactions"
              />
              <StatsCard
                title="Waitlist Signups"
                value={waitlist.length}
                icon={Mail}
                color="yellow"
                testId="waitlist-signups"
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Blog Management */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Blog Posts</span>
                    <Button size="sm" className="gradient-primary text-white" data-testid="button-create-post">
                      <Plus className="w-4 h-4 mr-2" />
                      New Post
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {blogPosts.length > 0 ? (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {blogPosts.slice(0, 10).map((post) => (
                        <div 
                          key={post.id}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          data-testid={`post-${post.id}`}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 truncate">
                              {post.title}
                            </p>
                            <div className="flex items-center mt-1 space-x-2">
                              <Badge variant="secondary" className="text-xs">
                                {post.category}
                              </Badge>
                              <Badge 
                                className={`text-xs ${
                                  post.published 
                                    ? 'bg-green-100 text-green-800 hover:bg-green-100' 
                                    : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
                                }`}
                              >
                                {post.published ? 'Published' : 'Draft'}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 ml-2">
                            <Button size="sm" variant="ghost" data-testid={`button-view-${post.id}`}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" data-testid={`button-edit-${post.id}`}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" data-testid={`button-delete-${post.id}`}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No blog posts yet</h3>
                      <p className="text-gray-600 mb-4">Create your first blog post to get started</p>
                      <Button className="gradient-primary text-white" data-testid="button-create-first-post">
                        <Plus className="w-4 h-4 mr-2" />
                        Create First Post
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Waitlist Management */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    Recent Waitlist Signups
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {waitlist.length > 0 ? (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {waitlist.slice(0, 10).map((entry) => (
                        <div 
                          key={entry.id}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          data-testid={`waitlist-${entry.id}`}
                        >
                          <div>
                            <p className="font-medium text-gray-900">
                              {entry.name || 'Anonymous'}
                            </p>
                            <p className="text-sm text-gray-600">
                              {entry.email}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(entry.createdAt).toLocaleDateString()} • {entry.source}
                            </p>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline"
                            data-testid={`button-contact-${entry.id}`}
                          >
                            <Mail className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Mail className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No signups yet</h3>
                      <p className="text-gray-600">Waitlist signups will appear here</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Admin Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    variant="outline" 
                    className="p-4 h-auto flex-col space-y-2"
                    data-testid="button-user-management"
                  >
                    <Users className="w-6 h-6" />
                    <span>User Management</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="p-4 h-auto flex-col space-y-2"
                    data-testid="button-analytics"
                  >
                    <BarChart3 className="w-6 h-6" />
                    <span>View Analytics</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="p-4 h-auto flex-col space-y-2"
                    data-testid="button-system-settings"
                  >
                    <Shield className="w-6 h-6" />
                    <span>System Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
