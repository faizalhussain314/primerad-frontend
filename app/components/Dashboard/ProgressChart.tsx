import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const ProgressChart = () => {
  const practiceAreas = [
    { name: "Knee", progress: 78, total: 45, completed: 35 },
    { name: "Shoulder", progress: 34, total: 32, completed: 11 },
    { name: "Hip and Pelvis", progress: 67, total: 28, completed: 19 },
    { name: "Ankle and Foot", progress: 23, total: 26, completed: 6 },
    { name: "Wrist and Elbow", progress: 89, total: 19, completed: 17 },
    { name: "Spine", progress: 45, total: 38, completed: 17 },
  ];

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-success";
    if (progress >= 50) return "bg-primary";
    if (progress >= 30) return "bg-accent";
    return "bg-muted-foreground";
  };

  return (
    <Card className="col-span-1">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Program Completion Status</CardTitle>
        <p className="text-sm text-muted-foreground">Practice Areas Progress</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {practiceAreas.map((area) => (
          <div key={area.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">{area.name}</span>
              <span className="text-sm text-muted-foreground">
                {area.completed}/{area.total}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Progress 
                value={area.progress} 
                className="flex-1"
              />
              <span className="text-sm font-medium text-foreground min-w-[3rem] text-right">
                {area.progress}%
              </span>
            </div>
          </div>
        ))}
        
        <div className="pt-4 border-t border-border/50">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Overall Progress</p>
            <p className="text-2xl font-bold text-foreground">
              {Math.round(practiceAreas.reduce((acc, area) => acc + area.progress, 0) / practiceAreas.length)}%
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProgressChart;