import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingFeature {
  name: string;
  included: boolean;
  badge?: string;
}

interface PricingCardProps {
  title: string;
  price: string;
  originalPrice?: string;
  period: string;
  description: string;
  features: PricingFeature[];
  popular?: boolean;
  onSelect: () => void;
  testId?: string;
}

export default function PricingCard({
  title,
  price,
  originalPrice,
  period,
  description,
  features,
  popular = false,
  onSelect,
  testId
}: PricingCardProps) {
  return (
    <Card 
      className={`relative p-8 ${popular ? 'border-4 border-purple-500' : 'border border-gray-200'} hover:shadow-lg transition-all`}
      data-testid={testId}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="gradient-primary text-white px-6 py-2 rounded-full text-sm font-bold">
            Best Deal
          </div>
        </div>
      )}

      <CardContent className={`text-center ${popular ? 'pt-4' : ''}`}>
        <h3 className="text-2xl font-bold text-gray-900 mb-2" data-testid={`text-title-${testId}`}>
          {title}
        </h3>
        <div className="flex items-center justify-center mb-4">
          {originalPrice && (
            <span className="text-sm text-gray-500 line-through mr-2" data-testid={`text-original-price-${testId}`}>
              ${originalPrice}
            </span>
          )}
          <span className="text-4xl font-bold text-gray-900" data-testid={`text-price-${testId}`}>
            ${price}
          </span>
          <span className="text-gray-600 ml-2" data-testid={`text-period-${testId}`}>
            {period}
          </span>
        </div>
        <p className="text-gray-600 mb-8" data-testid={`text-description-${testId}`}>
          {description}
        </p>

        <ul className="space-y-3 mb-8 text-left">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm" data-testid={`feature-${testId}-${index}`}>
              <Check className="w-4 h-4 text-green-500 mr-3" />
              {feature.name}
              {feature.badge && (
                <span className="ml-auto text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                  {feature.badge}
                </span>
              )}
            </li>
          ))}
        </ul>

        <Button 
          onClick={onSelect}
          className={`w-full py-4 font-semibold hover:shadow-xl transition-all transform hover:scale-[1.02] ${
            popular 
              ? 'gradient-primary text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
          data-testid={`button-select-${testId}`}
        >
          Get MicroSaaS Fast
        </Button>

        <div className="text-center text-sm text-gray-600 mt-4">
          <p>Pay once. Forever access.</p>
          <p className="font-medium">Ship unlimited projects!</p>
        </div>
      </CardContent>
    </Card>
  );
}
