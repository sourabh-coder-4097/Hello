import Navigation from "@/components/Navigation";
import PricingCard from "@/components/PricingCard";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Zap } from "lucide-react";

export default function Pricing() {
  const features = [
    {
      title: "Auth & User Profiles",
      description: "Complete authentication system with MFA/2FA support",
      hours: "15 hours saved",
      included: ["starter", "full"]
    },
    {
      title: "Stripe Payments",
      description: "One-time and subscription payment processing",
      hours: "8 hours saved", 
      included: ["starter", "full"]
    },
    {
      title: "Email System",
      description: "Transactional emails with professional templates",
      hours: "3 hours saved",
      included: ["starter", "full"]
    },
    {
      title: "Landing Page",
      description: "Conversion-optimized landing page components",
      hours: "10 hours saved",
      included: ["starter", "full"]
    },
    {
      title: "Blog CMS",
      description: "WordPress integration with SEO optimization",
      hours: "12 hours saved",
      included: ["starter", "full"]
    },
    {
      title: "Database Setup",
      description: "PostgreSQL with Prisma ORM configuration",
      hours: "2 hours saved",
      included: ["starter", "full"]
    },
    {
      title: "N8n Integration",
      description: "Workflow automation platform integration",
      hours: "6 hours saved",
      included: ["full"]
    },
    {
      title: "Make Integration", 
      description: "Visual workflow automation tools",
      hours: "6 hours saved",
      included: ["full"]
    },
    {
      title: "Invoice Generator",
      description: "Automated invoice generation system",
      hours: "4 hours saved",
      included: ["full"]
    },
    {
      title: "Docker Container",
      description: "Production-ready containerization setup",
      hours: "3 hours saved",
      included: ["full"]
    }
  ];

  const pricingPlans = [
    {
      title: "Starter",
      price: "247",
      originalPrice: "307",
      period: "/ lifetime",
      description: "Perfect for indie makers and small teams getting started",
      features: [
        { name: "NextJS 14 Boilerplate", included: true, badge: "Updated 4 days ago" },
        { name: "Authentication System", included: true, badge: "Replit Auth" },
        { name: "Stripe Payment Integration", included: true },
        { name: "Email Templates & Sending", included: true },
        { name: "SEO-Optimized Blog CMS", included: true },
        { name: "PostgreSQL Database", included: true },
        { name: "User Dashboard", included: true },
        { name: "Landing Page Components", included: true },
        { name: "Discord Community Access", included: true },
        { name: "24/7 Email Support", included: true },
        { name: "Lifetime Updates", included: true },
        { name: "Commercial License", included: true }
      ],
      onSelect: () => window.location.href = '/checkout?plan=starter'
    },
    {
      title: "Full Package",
      price: "297", 
      originalPrice: "347",
      period: "/ lifetime",
      description: "Everything you need to build and scale your SaaS business",
      features: [
        { name: "Everything in Starter", included: true },
        { name: "N8n Workflow Integration", included: true },
        { name: "Make.com Integration", included: true }, 
        { name: "Automated Invoice Generator", included: true },
        { name: "Docker Production Setup", included: true },
        { name: "Advanced Waitlist System", included: true },
        { name: "Analytics & Metrics Dashboard", included: true },
        { name: "Priority Discord Support", included: true },
        { name: "Founders Community Access", included: true },
        { name: "1-on-1 Setup Call", included: true },
        { name: "Custom Branding Guide", included: true },
        { name: "Launch Strategy Template", included: true }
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
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM4YjVjZjYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNC0yIDQtMiA0LTItMi0yLTQiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-blue-300 mr-2" />
            <span className="text-blue-300 text-sm font-medium">Save 55+ hours of development</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight" data-testid="text-pricing-title">
            Simple, Transparent Pricing
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            One-time payment. Lifetime access. Start building your SaaS today and launch in days, not months.
          </p>
          
          <div className="text-sm text-gray-400 mb-8">
            No subscriptions • No hidden fees • Commercial license included
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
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

      {/* Feature Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What's Included</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every feature is production-ready and saves you hours of development time
            </p>
          </div>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 border-b border-gray-200">
                      <th className="text-left py-6 px-6 font-semibold text-gray-900">Feature</th>
                      <th className="text-center py-6 px-6 font-semibold text-gray-900">Time Saved</th>
                      <th className="text-center py-6 px-6 font-semibold text-gray-900">Starter</th>
                      <th className="text-center py-6 px-6 font-semibold text-gray-900">Full Package</th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((feature, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50" data-testid={`row-feature-${index}`}>
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-medium text-gray-900">{feature.title}</p>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="inline-flex items-center bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded">
                            {feature.hours}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          {feature.included.includes('starter') ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" data-testid={`check-starter-${index}`} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-center">
                          <Check className="w-5 h-5 text-green-600 mx-auto" data-testid={`check-full-${index}`} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="grid gap-8">
            {[
              {
                question: "What do I get exactly?",
                answer: "MicroSaaSFast is a complete Next.js 14 starter kit with authentication, payments, blog system, dashboard, and all essential SaaS features. You get the full source code with lifetime access and updates."
              },
              {
                question: "Is this a one-time payment?",
                answer: "Yes! Pay once and get lifetime access to the codebase, all future updates, and community support. No recurring subscriptions or hidden fees."
              },
              {
                question: "Can I use this for multiple projects?",
                answer: "Absolutely! The commercial license allows you to use MicroSaaS Fast for unlimited personal and commercial projects."
              },
              {
                question: "Do you provide support?", 
                answer: "Yes, we offer 24/7 support through our Discord community, plus email support for technical issues and setup questions."
              },
              {
                question: "How often do you update the codebase?",
                answer: "We release updates regularly to keep up with the latest Next.js versions, security patches, and new features. All updates are free for lifetime."
              },
              {
                question: "Can I get a refund?",
                answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied for any reason, we'll provide a full refund."
              }
            ].map((faq, index) => (
              <Card key={index} data-testid={`faq-${index}`}>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Launch Your SaaS?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join 60+ makers who are shipping faster with MicroSaaS Fast
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/checkout?plan=starter'}
              className="gradient-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
              data-testid="button-get-starter"
            >
              Get Starter - $247
            </button>
            <button 
              onClick={() => window.location.href = '/checkout?plan=full'}
              className="bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-colors"
              data-testid="button-get-full"
            >
              Get Full Package - $297
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold">MicroSaaS Fast</span>
            </div>
            <p className="text-gray-400">&copy; 2024 MicroSaaS Fast. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
