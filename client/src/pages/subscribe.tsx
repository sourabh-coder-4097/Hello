import { useState, useEffect } from "react";
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import Navigation from "@/components/Navigation";
import { CheckCircle, CreditCard, Lock, Zap } from "lucide-react";

// Optional Stripe integration - only initialize if public key is provided
let stripePromise: Promise<any> | null = null;
if (import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
}

const SubscribeForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/?subscription=success`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Subscription Successful",
        description: "Welcome to MicroSaaS Fast Pro! Redirecting...",
      });
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="form-subscribe">
      <div className="mb-6">
        <PaymentElement />
      </div>
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full gradient-primary text-white py-3 text-lg font-semibold"
        data-testid="button-subscribe"
      >
        {isProcessing ? "Processing..." : "Subscribe to Pro"}
      </Button>
    </form>
  );
};

export default function Subscribe() {
  const [clientSecret, setClientSecret] = useState("");
  const [paymentNotConfigured, setPaymentNotConfigured] = useState(false);
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to subscribe to Pro features",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }
  }, [user, isLoading, toast]);

  useEffect(() => {
    if (user) {
      // Create subscription as soon as the page loads
      apiRequest("POST", "/api/get-or-create-subscription")
        .then((res) => res.json())
        .then((data) => {
          if (data.demo) {
            setPaymentNotConfigured(true);
          } else {
            setClientSecret(data.clientSecret);
          }
        })
        .catch((error) => {
          if (isUnauthorizedError(error)) {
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
          
          toast({
            title: "Error",
            description: "Failed to initialize subscription. Please try again.",
            variant: "destructive",
          });
          console.error("Subscription initialization error:", error);
        });
    }
  }, [user, toast]);

  // Show configuration message if payment is not set up
  if (paymentNotConfigured) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12 flex items-center justify-center">
          <Card className="max-w-2xl w-full mx-4">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center">
                <Lock className="w-8 h-8 mr-3 text-yellow-600" />
                Payment Configuration Required
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">
                This is a demo MicroSaaS boilerplate. To accept subscriptions, you'll need to configure Stripe integration.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg text-left">
                <h3 className="font-semibold text-blue-900 mb-2">Setup Instructions:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                  <li>Get your Stripe API keys from <a href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener" className="underline">dashboard.stripe.com/apikeys</a></li>
                  <li>Add STRIPE_SECRET_KEY and VITE_STRIPE_PUBLIC_KEY to your environment</li>
                  <li>Create a subscription product and get the STRIPE_PRICE_ID</li>
                  <li>Restart your application</li>
                </ol>
              </div>
              <Button 
                onClick={() => window.history.back()} 
                variant="outline"
                data-testid="button-go-back"
              >
                Go Back
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="pt-6 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray-600">Loading...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="pt-6 text-center">
              <Lock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Sign In Required</h1>
              <p className="text-gray-600 mb-6">
                Please sign in to your account to subscribe to Pro features
              </p>
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="gradient-primary text-white"
                data-testid="button-signin"
              >
                Sign In
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (user?.subscriptionStatus === 'active') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="pt-6 text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Already Subscribed!</h1>
              <p className="text-gray-600 mb-6">
                You already have an active Pro subscription
              </p>
              <Button 
                onClick={() => window.location.href = '/dashboard'}
                className="gradient-primary text-white"
                data-testid="button-go-dashboard"
              >
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="pt-6 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray-600">Setting up your subscription...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center bg-purple-100 text-purple-800 text-sm font-medium px-4 py-2 rounded-full mb-4">
              <Zap className="w-4 h-4 mr-2" />
              Upgrade to Pro
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-subscribe-title">
              Subscribe to Pro Features
            </h1>
            <p className="text-gray-600">
              Unlock premium features and get priority support
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Subscription Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Pro Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center">
                      <span className="text-sm text-gray-500 line-through mr-2">$347</span>
                      <span className="text-4xl font-bold text-gray-900">$297</span>
                    </div>
                    <p className="text-gray-500">one-time payment</p>
                    <Badge className="mt-2 bg-green-100 text-green-800 hover:bg-green-100">
                      Lifetime Access
                    </Badge>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">What's included:</h4>
                    <ul className="space-y-3">
                      {[
                        "All Starter features",
                        "N8n Workflow Integration",
                        "Make.com Integration",
                        "Automated Invoice Generator", 
                        "Docker Production Setup",
                        "Advanced Analytics Dashboard",
                        "Priority Discord Support",
                        "Founders Community Access",
                        "1-on-1 Setup Call",
                        "Custom Branding Guide",
                        "Launch Strategy Template"
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600" data-testid={`feature-${index}`}>
                          <CheckCircle className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <Zap className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <p className="font-medium text-blue-800">Welcome {user?.firstName || 'there'}!</p>
                        <p className="text-sm text-blue-600">
                          Your subscription will be activated immediately after payment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="w-5 h-5 mr-2" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                {stripePromise ? (
                  <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <SubscribeForm />
                  </Elements>
                ) : (
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <p className="text-gray-600">Payment form would appear here when Stripe is configured</p>
                  </div>
                )}
                
                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Lock className="w-4 h-4 mr-1" />
                      SSL Encrypted
                    </div>
                    <div>•</div>
                    <div>Powered by Stripe</div>
                    <div>•</div>
                    <div>30-day Guarantee</div>
                  </div>
                  
                  <p className="text-xs text-gray-400">
                    By subscribing you agree to our Terms of Service.
                    Cancel anytime with full access retained.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Benefits Highlight */}
          <div className="mt-12">
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <Zap className="w-8 h-8 mx-auto mb-2" />
                    <h3 className="font-semibold">Instant Access</h3>
                    <p className="text-sm text-blue-100">
                      All Pro features activated immediately
                    </p>
                  </div>
                  <div>
                    <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                    <h3 className="font-semibold">Lifetime Updates</h3>
                    <p className="text-sm text-blue-100">
                      Never pay again for new features
                    </p>
                  </div>
                  <div>
                    <CreditCard className="w-8 h-8 mx-auto mb-2" />
                    <h3 className="font-semibold">One-time Payment</h3>
                    <p className="text-sm text-blue-100">
                      No recurring charges or hidden fees
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
