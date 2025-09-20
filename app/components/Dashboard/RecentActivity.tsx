import { PlayCircle, FileText, Award, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: "video",
      title: "Aconeus epitrochlearis elbow",
      category: "Wrist and Elbow",
      time: "2 hours ago",
      status: "completed",
      icon: PlayCircle,
    },
    {
      id: 2,
      type: "case",
      title: "Case - 0006: Acute injury hyperextension",
      category: "Shoulder",
      time: "1 day ago",
      status: "in-progress",
      icon: FileText,
    },
    {
      id: 3,
      type: "video",
      title: "Proximal patellar tendinopathy",
      category: "Knee",
      time: "2 days ago",
      status: "completed",
      icon: PlayCircle,
    },
    {
      id: 4,
      type: "certificate",
      title: "MSK MRI Radiology Fellowship Certificate",
      category: "Achievement",
      time: "1 week ago",
      status: "achieved",
      icon: Award,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success/10 text-success border-success/20">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-primary/10 text-primary border-primary/20">In Progress</Badge>;
      case "achieved":
        return <Badge className="bg-accent/10 text-accent border-accent/20">Achieved</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="col-span-1">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="bg-gradient-primary p-2 rounded-lg flex-shrink-0">
                <Icon className="h-4 w-4 text-primary-foreground" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground line-clamp-1 mb-1">
                  {activity.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  {activity.category}
                </p>
                <div className="flex items-center gap-2">
                  {getStatusBadge(activity.status)}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {activity.time}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default RecentActivity;