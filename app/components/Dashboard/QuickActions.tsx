import { Download, Video, MessageSquare, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const QuickActions = () => {
  const actions = [
    {
      icon: Download,
      label: "Download Certificate",
      description: "Get completion certificate",
      action: "download",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      icon: Video,
      label: "Continue Session", 
      description: "Resume last video",
      action: "continue",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      icon: FileText,
      label: "Browse Resources",
      description: "Access free content", 
      action: "browse",
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      icon: MessageSquare,
      label: "Ask Question",
      description: "Get community help",
      action: "ask",
      color: "bg-orange-500 hover:bg-orange-600",
    },
  ];

  const handleAction = (action: string) => {
    console.log(`Performing action: ${action}`);
    // TODO: Implement actual actions
  };

  return (
    <Card className="h-fit bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.action}
                onClick={() => handleAction(action.action)}
                className={`
                  ${action.color} text-white
                  min-h-[100px] p-4 rounded-lg 
                  flex flex-col items-center justify-center gap-2 
                  text-center group transition-all duration-300
                  hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]
                  focus:outline-none focus:ring-2 focus:ring-primary/50
                  whitespace-normal
                `}
              >
                <Icon className="h-6 w-6 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                <div className="flex flex-col items-center space-y-1 w-full min-w-0">
                  <span className="font-semibold text-xs leading-tight text-center w-full break-words">
                    {action.label}
                  </span>
                  <span className="text-xs opacity-90 leading-tight text-center w-full break-words">
                    {action.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
