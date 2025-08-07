import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'yellow' | 'purple';
  testId?: string;
}

const colorMap = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  purple: 'bg-purple-100 text-purple-600',
};

export default function StatsCard({ title, value, icon: Icon, color, testId }: StatsCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow" data-testid={testId}>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className={`w-12 h-12 ${colorMap[color]} rounded-xl flex items-center justify-center`}>
              <Icon className="w-6 h-6" />
            </div>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900" data-testid={`text-${testId}-value`}>{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
