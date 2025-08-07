import { useState, useEffect } from "react";
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import Navigation from "@/components/Navigation";
import { CheckCircle, CreditCard, Lock } from "lucide-react";

// Optional Stripe integration - only initialize if public key is provided
let stripePromise: Promise<any> | null = null;
if (import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
}

const CheckoutForm = ({ plan }: { plan: string }) => {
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
        return_url: `${window.location.origin}/?payment=success`,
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
        title: "Payment Successful",
        description: "Thank you for your purchase! Redirecting...",
      });
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="form-checkout">
      <div className="mb-6">
        <PaymentElement />
      </div>
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full gradient-primary text-white py-3 text-lg font-semibold"
        data-testid="button-pay"
      >
        {isProcessing ? "Processing..." : `Complete Purchase`}
      </Button>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [plan, setPlan] = useState("starter");
  const [amount, setAmount] = useState(24700); // Default to starter plan in cents
  const [paymentNotConfigured, setPaymentNotConfigured] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Get plan from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const planParam = urlParams.get('plan') || 'starter';
    setPlan(planParam);
    
    const planAmount = planParam === 'full' ? 29700 : 24700; // $297 or $247 in cents
    setAmount(planAmount);

    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-payment-intent", { amount: planAmount / 100 })
      .then((res) => res.json())
      .then((data) => {
        if (data.demo) {
          setPaymentNotConfigured(true);
        } else {
          setClientSecret(data.clientSecret);
        }
      })
      .catch((error) => {
        toast({
          title: "Error",
          description: "Failed to initialize payment. Please try again.",
          variant: "destructive",
        });
        console.error("Payment initialization error:", error);
      });
  }, [toast]);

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
                This is a demo MicroSaaS boilerplate. To accept payments, you'll need to configure Stripe integration.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg text-left">
                <h3 className="font-semibold text-blue-900 mb-2">Setup Instructions:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                  <li>Get your Stripe API keys from <a href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener" className="underline">dashboard.stripe.com/apikeys</a></li>
                  <li>Add STRIPE_SECRET_KEY and VITE_STRIPE_PUBLIC_KEY to your environment</li>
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

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="pt-6 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray-600">Initializing secure payment...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const planDetails = {
    starter: {
      name: "Starter Package",
      price: "$247",
      originalPrice: "$307", 
      features: [
        "NextJS 14 Boilerplate",
        "Authentication System",
        "Stripe Payments",
        "Email Templates",
        "Blog CMS",
        "PostgreSQL Database",
        "User Dashboard",
        "Discord Support",
        "Lifetime Updates"
      ]
    },
    full: {
      name: "Full Package", 
      price: "$297",
      originalPrice: "$347",
      features: [
        "Everything in Starter",
        "N8n Integration",
        "Make.com Integration", 
        "Invoice Generator",
        "Docker Setup",
        "Advanced Analytics",
        "Priority Support",
        "Founders Community",
        "1-on-1 Setup Call"
      ]
    }
  };

  const currentPlan = planDetails[plan as keyof typeof planDetails] || planDetails.starter;

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-checkout-title">
              Complete Your Purchase
            </h1>
            <p className="text-gray-600">
              Secure checkout powered by Stripe. Your information is encrypted and protected.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900" data-testid="text-plan-name">
                        {currentPlan.name}
                      </h3>
                      {plan === 'full' && (
                        <Badge className="mt-1 bg-purple-100 text-purple-800 hover:bg-purple-100">
                          Most Popular
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 line-through mr-2">
                          {currentPlan.originalPrice}
                        </span>
                        <span className="text-2xl font-bold text-gray-900" data-testid="text-plan-price">
                          {currentPlan.price}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">one-time payment</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium text-gray-900 mb-3">What's included:</h4>
                    <ul className="space-y-2">
                      {currentPlan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600" data-testid={`feature-${index}`}>
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-semibold text-gray-900">
                      <span>Total</span>
                      <span data-testid="text-total-price">{currentPlan.price}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Lifetime access • No recurring charges
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="w-5 h-5 mr-2" />
                  Payment Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {stripePromise ? (
                  <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <CheckoutForm plan={plan} />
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
                    By completing this purchase you agree to our Terms of Service and Privacy Policy.
                    You will receive an email confirmation with access instructions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-green-800">30-Day Guarantee</h3>
                    <p className="text-sm text-green-600">Full refund if not satisfied</p>
                  </div>
                  <div>
                    <Lock className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-green-800">Secure Payment</h3>
                    <p className="text-sm text-green-600">256-bit SSL encryption</p>
                  </div>
                  <div>
                    <CreditCard className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-green-800">Instant Access</h3>
                    <p className="text-sm text-green-600">Download immediately after payment</p>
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
