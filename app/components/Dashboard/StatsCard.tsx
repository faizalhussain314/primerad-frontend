import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  gradient?: string;
  className?: string;
}

const StatsCard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  gradient = "from-primary to-primary/80",
  className 
}: StatsCardProps) => {
  return (
    <Card className={cn(
      "overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm border-border/50", 
      className
    )}>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 sm:mb-2 truncate">{title}</p>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-1">{value}</p>
            {trend && (
              <div className="flex items-center gap-1">
                <span className={cn(
                  "text-xs sm:text-sm font-semibold",
                  trend.value > 0 ? "text-success" : "text-destructive"
                )}>
                  {trend.value > 0 ? "+" : ""}{trend.value}%
                </span>
                <span className="text-xs text-muted-foreground truncate">{trend.label}</span>
              </div>
            )}
          </div>
          <div className={cn(
            "bg-gradient-to-br p-3 sm:p-4 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-medium flex-shrink-0",
            gradient
          )}>
            <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
