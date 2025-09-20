import { Clock, Users, Award, ArrowRight, Star, Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import type { StaticImageData } from "next/image";

interface FellowshipCardProps {
  title: string;
  description: string;
  image: string | StaticImageData; // Updated to accept both types
  duration: string;
  enrolled: number;
  modules: number;
  progress?: number;
  isEnrolled?: boolean;
  status?: "new" | "in-progress" | "completed";
  rating?: number;
  nextModule?: string; // Add missing optional props
  lastAccessed?: string;
}

const FellowshipCard = ({
  title,
  description,
  image,
  duration,
  enrolled,
  modules,
  progress = 0,
  isEnrolled = false,
  status = "new",
  rating = 4.8,
  nextModule,
  lastAccessed
}: FellowshipCardProps) => {
  const getStatusBadge = () => {
    switch (status) {
      case "new":
        return <Badge variant="default" className="bg-primary text-primary-foreground">New</Badge>;
      case "in-progress":
        return <Badge variant="secondary">In Progress</Badge>;
      case "completed":
        return <Badge variant="default" className="bg-success text-success-foreground">Completed</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="relative h-48">
        {/* Use Next.js Image component for better handling */}
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
        
        {/* Status and Enrolled badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {getStatusBadge()}
          {isEnrolled && (
            <Badge className="bg-success/90 text-white border-none">
              Enrolled
            </Badge>
          )}
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 bg-black/60 text-white px-2 py-1 rounded-full flex items-center gap-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium">{rating}</span>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            {description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            )}
          </div>

          {/* Progress bar for enrolled courses */}
          {isEnrolled && progress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}

          {/* Course details */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{enrolled.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Award className="h-4 w-4" />
              <span>{modules} Modules</span>
            </div>
          </div>

          {/* Next module info for enrolled courses */}
          {isEnrolled && nextModule && (
            <div className="bg-muted/50 rounded-lg p-3 space-y-1">
              <p className="text-xs text-muted-foreground">Next Module:</p>
              <p className="text-sm font-medium">{nextModule}</p>
              {lastAccessed && (
                <p className="text-xs text-muted-foreground">Last accessed: {lastAccessed}</p>
              )}
            </div>
          )}

          {/* Action button */}
          {isEnrolled ? (
            <Button className="w-full">
              <Play className="mr-2 h-4 w-4" />
              Continue Learning
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button className="w-full" variant="default">
              <Award className="mr-2 h-4 w-4" />
              Enroll Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default FellowshipCard;
