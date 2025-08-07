import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import Navigation from "@/components/Navigation";
import PricingCard from "@/components/PricingCard";
import BlogCard from "@/components/BlogCard";
import { Link } from "wouter";
import { 
  Zap, 
  Users, 
  DollarSign, 
  TrendingUp, 
  CheckCircle,
  Lock,
  CreditCard,
  Mail,
  LayoutTemplate,
  MessageSquare,
  Database,
  Shield
} from "lucide-react";
import type { BlogPost } from "@shared/schema";

export default function Landing() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog/posts'],
  });

  const waitlistMutation = useMutation({
    mutationFn: (data: { email: string; name?: string; source: string }) =>
      apiRequest('POST', '/api/waitlist', data),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been added to the waitlist. We'll notify you when we launch!",
      });
      setEmail("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    waitlistMutation.mutate({
      email,
      source: 'landing_page'
    });
  };

  const features = [
    {
      title: "Auth & User Profiles",
      description: "Fully completed user authentication with MFA/2FA and user profile modules",
      features: ["Sign up & Sign in pages", "User profile management", "Google OAuth integration", "Email verification"],
      hours: "15 HOURS SAVED",
      tech: "Replit Auth",
      icon: Lock,
      color: "blue" as const
    },
    {
      title: "Payments",
      description: "Start collecting payments (subscriptions and one-time purchases) in 4 minutes",
      features: ["Stripe checkout sessions", "Webhooks for subscriptions", "One-time & subscription payments", "Manage subscriptions"],
      hours: "8 HOURS SAVED",
      tech: "Stripe",
      icon: CreditCard,
      color: "green" as const
    },
    {
      title: "Emails",
      description: "Welcome your users with professional emails",
      features: ["Transactional email templates", "Professional email design", "DNS setup (DKIM, DMARC, SPF)", "Webhook email forwarding"],
      hours: "3 HOURS SAVED",
      tech: "Resend",
      icon: Mail,
      color: "yellow" as const
    },
    {
      title: "Landing Page",
      description: "Beautiful UI components tailored to highlight your micro SaaS value",
      features: ["Conversion-focused landing page", "Waitlist functionality", "User dashboard", "8 value-focused UI sections"],
      hours: "10 HOURS SAVED",
      tech: "Next.js",
      icon: LayoutTemplate,
      color: "purple" as const
    },
    {
      title: "Blog CMS",
      description: "WordPress CMS with Next.js wrapper and SEO optimization",
      features: ["Article preview & publishing", "WordPress CMS integration", "Custom blog design", "SEO optimized structure"],
      hours: "12 HOURS SAVED",
      tech: "WordPress",
      icon: MessageSquare,
      color: "blue" as const
    },
    {
      title: "Database ORM",
      description: "Ideal DB setup for fast launch & future scalability",
      features: ["PostgreSQL for project data", "MySQL for blog content", "Prisma ORM integration", "Simplified data transactions"],
      hours: "2 HOURS SAVED",
      tech: "Prisma",
      icon: Database,
      color: "green" as const
    }
  ];

  const pricingPlans = [
    {
      title: "Starter",
      price: "247",
      originalPrice: "307",
      period: "/ lifetime",
      description: "NextJS boilerplate with all essential features",
      features: [
        { name: "NextJS boilerplate", included: true, badge: "Updated 4 days ago" },
        { name: "Auth & User Profile", included: true, badge: "Updated 4 days ago" },
        { name: "SEO optimization", included: true },
        { name: "SEO Blog CMS / WordPress", included: true },
        { name: "Resend emails", included: true },
        { name: "Stripe integration", included: true },
        { name: "PostgreSQL / Prisma", included: true },
        { name: "User Dashboard", included: true },
        { name: "Discord 24/7 Support", included: true },
        { name: "Lifetime updates", included: true }
      ],
      onSelect: () => window.location.href = '/checkout?plan=starter'
    },
    {
      title: "Full Package",
      price: "297",
      originalPrice: "347",
      period: "/ lifetime",
      description: "Everything in Starter + advanced integrations",
      features: [
        { name: "Everything in Starter", included: true },
        { name: "N8n Integration", included: true },
        { name: "Make integration", included: true },
        { name: "Invoice generation tool", included: true },
        { name: "Docker container", included: true },
        { name: "Waiting list", included: true },
        { name: "Discord founders community", included: true },
        { name: "Priority support", included: true }
      ],
      popular: true,
      onSelect: () => window.location.href = '/checkout?plan=full'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-12 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzYjgyZjYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNC0yIDQtMiA0LTItMi0yLTQiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-8">
              <span className="text-blue-300 text-sm font-medium">🚀 New: MicroSaaS Fast v2 is now available</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
              Launch Your SaaS Startup in 
              <span className="text-gradient">3 Days</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-description">
              This Next.js boilerplate and SaaS starter kit with pre-built modules is all you need to ship your SaaS, AI tool or startup in 25 minutes and start making money FAST
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="gradient-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                data-testid="button-get-started"
              >
                Get MicroSaaS Fast - $247
              </Button>
              <Link href="/pricing">
                <Button 
                  variant="outline" 
                  className="border-gray-600 text-gray-300 px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-800 transition-colors"
                  data-testid="button-view-demo"
                >
                  View Demo
                </Button>
              </Link>
            </div>
            
            <div className="text-sm text-gray-400 mb-8">
              For Developers | Entrepreneurs | No-code lovers
            </div>
            
            <div className="flex items-center justify-center space-x-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>60+ makers ship faster</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4" data-testid="text-features-title">Ship SaaS Fast</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">No need to write the SaaS wrapper code anymore, just add your idea, script, no-code tool inside and go live now</p>
          </div>

          {/* Time Comparison */}
          <div className="bg-gradient-to-r from-red-50 to-blue-50 rounded-2xl p-8 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Software development</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Auth & User Profile</span>
                    <span className="text-red-600 font-semibold">+ 15 hrs</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Email setup & design</span>
                    <span className="text-red-600 font-semibold">+ 3 hrs</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Stripe, Payments, Webhooks</span>
                    <span className="text-red-600 font-semibold">+ 8 hrs</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">SEO</span>
                    <span className="text-red-600 font-semibold">+ 4 hrs</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">SEO Blog CMS</span>
                    <span className="text-red-600 font-semibold">+ 12 hrs</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Dashboard</span>
                    <span className="text-red-600 font-semibold">+ 2 hrs</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-700">DB setup</span>
                    <span className="text-red-600 font-semibold">+ 2 hrs</span>
                  </div>
                  <div className="pt-4 border-t-2 border-red-200">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">= 55 hours of PROBLEMS</span>
                      <span className="text-2xl font-bold text-red-600">😤</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-6xl font-bold text-gray-400 mb-4">VS</div>
              </div>
            </div>
            
            <div className="mt-8 bg-white rounded-xl p-6 border-2 border-blue-200">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center mr-3">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">MicroSaaS Fast</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {['Auth & Profile', 'Email Setup', 'Stripe Setup', 'SEO & Blog'].map((item) => (
                  <div key={item} className="text-center">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <span className="text-2xl font-bold text-green-600">= 17 min Setup</span>
                <span className="text-3xl ml-2">🚀</span>
              </div>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center`}>
                      <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
                    </div>
                    <span className="ml-3 font-semibold text-lg">{feature.title}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <ul className="text-sm text-gray-600 space-y-1 mb-4">
                    {feature.features.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-bold">{feature.hours}</span>
                    <div className={`text-xs bg-${feature.color}-100 text-${feature.color}-800 px-2 py-1 rounded`}>
                      {feature.tech}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Dashboard System</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Professional user dashboards and admin panels with modern components</p>
          </div>

          <Card className="overflow-hidden shadow-2xl">
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center text-white font-semibold">
                    JD
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">John Doe</h3>
                    <p className="text-sm text-gray-600">john@example.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Pro Plan
                  </span>
                </div>
              </div>
            </div>

            <div className="flex">
              <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
                <nav className="space-y-2">
                  {['Dashboard', 'Profile', 'Billing', 'Analytics', 'Settings'].map((item, index) => (
                    <div key={item} className={`px-3 py-2 rounded-md text-sm font-medium ${index === 0 ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}`}>
                      {item}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="flex-1 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <Card className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900">2,847</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">$24,567</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Growth</p>
                        <p className="text-2xl font-bold text-gray-900">+23.4%</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Shield className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Conversions</p>
                        <p className="text-2xl font-bold text-gray-900">156</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM4YjVjZjYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNC0yIDQtMiA0LTItMi0yLTQiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Save Hours of Boring Code, Ship Startup Fast, Start Earning $$$!</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">Spend 1 hour to run your Micro SaaS startup and start making MONEY NOW!</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
                {...plan}
                testId={plan.title.toLowerCase()}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest from our Blog</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Learn how to build and launch your SaaS faster with our expert guides</p>
          </div>

          {blogPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {blogPosts.slice(0, 3).map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No blog posts yet</h3>
                <p className="text-gray-600">Check back soon for expert guides and tutorials!</p>
              </CardContent>
            </Card>
          )}

          <div className="text-center">
            <Link href="/blog">
              <Button variant="outline" size="lg" data-testid="button-view-all-posts">
                View All Posts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Join the Waitlist</h2>
          <p className="text-xl text-gray-600 mb-8">Be the first to know when we launch new features and get exclusive early access.</p>
          
          <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto flex gap-4" data-testid="form-waitlist">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
              data-testid="input-email"
            />
            <Button 
              type="submit" 
              disabled={waitlistMutation.isPending}
              className="gradient-primary text-white"
              data-testid="button-join-waitlist"
            >
              {waitlistMutation.isPending ? "Joining..." : "Join Waitlist"}
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="ml-3 text-xl font-bold">MicroSaaS Fast</span>
              </div>
              <p className="text-gray-400 mb-4">Launch your SaaS startup in days, not months. Save hundreds of hours with our complete boilerplate.</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
                <li><Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Discord Community</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Email Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">&copy; 2024 MicroSaaS Fast. All rights reserved.</p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <span className="text-gray-400 text-sm">Built with ❤️ by Dennis Babych</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
