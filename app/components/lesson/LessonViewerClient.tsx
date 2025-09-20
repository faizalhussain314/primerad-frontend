'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { VideoPlayer } from "./VideoPlayer";
import { PDFViewer } from "./PDFViewer";
import { DicomModule } from "./DicomModule";
import { LessonInfoAndQA } from "./LessonInfoAndQA";
import { getLessonData, formatTime } from "@/lib/mockData";

interface LessonViewerClientProps {
  courseId: string;
  lessonId: string;
  lessonType: string;
  moduleId?: string;
}

export function LessonViewerClient({ 
  courseId, 
  lessonId, 
  lessonType, 
  moduleId 
}: LessonViewerClientProps) {
  const router = useRouter();

  // Video player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(1800);
  const [volume, setVolume] = useState(100);

  // Get lesson data based on lesson type
  const lessonData = getLessonData(lessonId, lessonType);

  const handleBack = () => {
    router.push(`/course/${courseId}`);
  };

  const renderViewer = () => {
    switch (lessonType) {
      case 'video':
        return (
          <>
          <VideoPlayer
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            formatTime={formatTime}
          />
      
          </>
          
        );
      case 'pdf':
        return <PDFViewer />;
      case 'dicom':
        return <DicomModule courseId={courseId} onBack={handleBack} />;
      default:
        return (
          <VideoPlayer
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            formatTime={formatTime}
          />
        );
    }
  };

  // For DICOM, render the full-screen module
  if (lessonType === 'dicom') {
    return <DicomModule courseId={courseId} onBack={handleBack} />;
  }

  // For other lesson types, render with header and Q&A
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Course
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{lessonData.title}</h1>
            <p className="text-muted-foreground">{lessonData.courseTitle}</p>
          </div>
        </div>
        <Badge variant="outline" className="capitalize">
          {lessonType} Lesson
        </Badge>
      </div>

      {/* Main Content */}
      <div className="px-4">
        <div className="max-w-6xl mx-auto">
          {/* Viewer Component */}
          {renderViewer()}
          
          {/* Lesson Info and Q&A Section */}
          <LessonInfoAndQA lessonData={lessonData} />
        </div>
      </div>
    </div>
  );
}
