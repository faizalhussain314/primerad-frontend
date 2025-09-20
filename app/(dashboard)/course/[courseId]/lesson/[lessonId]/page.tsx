'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Star, MessageSquare, Send, ThumbsUp, Reply, Award, CheckCircle, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { VideoPlayer } from "@/components/lesson/VideoPlayer";
import { PDFViewer } from "@/components/lesson/PDFViewer";
import { DicomModule } from "@/components/lesson/DicomModule";

interface QAAuthor {
  name: string;
  role: "student" | "faculty";
  avatar: string;
  institution: string;
  title?: string;
}

interface QAAnswer {
  id: number;
  content: string;
  author: QAAuthor;
  timestamp: string;
  likes: number;
  isBestAnswer?: boolean;
}

interface QAQuestion {
  id: number;
  question: string;
  author: QAAuthor;
  timestamp: string;
  likes: number;
  answers: QAAnswer[];
}

export default function LessonViewerPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Extract parameters properly for Next.js
  const courseId = params.courseId as string;
  const lessonId = params.lessonId as string;
  const lessonType = searchParams.get('type') || 'video';

  // Video player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(1800);
  const [volume, setVolume] = useState(100);

  // Q&A states
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [activeReply, setActiveReply] = useState<number | null>(null);
  const [expandedQuestions, setExpandedQuestions] = useState<number[]>([]);
  const [showAssessment, setShowAssessment] = useState(false);
const [assessmentCompleted, setAssessmentCompleted] = useState(false);
const [assessmentScore, setAssessmentScore] = useState<{score: number, total: number} | null>(null);


  // Mock Q&A data
  const [qaData, setQaData] = useState<QAQuestion[]>([
    {
      id: 1,
      question: "What's the key difference between a bucket handle tear and a radial tear on MRI?",
      author: {
        name: "Dr. Michael Johnson",
        role: "student",
        avatar: "",
        institution: "Johns Hopkins Radiology Resident"
      },
      timestamp: "2024-01-15T10:30:00Z",
      likes: 5,
      answers: [
        {
          id: 1,
          content: "Great question! The key differences are:\n\n1. **Bucket handle tears**: Show a displaced meniscal fragment that flips into the intercondylar notch, creating the 'double PCL sign' on sagittal images\n2. **Radial tears**: Extend from the free edge toward the capsular attachment, appearing as linear high signal on sagittal views\n\nThe bucket handle tear typically involves the body/posterior horn and shows truncation of the meniscus, while radial tears are more commonly seen in the posterior horn.",
          author: {
            name: "Dr. Sarah Martinez",
            role: "faculty",
            avatar: "",
            title: "Course Instructor",
            institution: "Harvard Medical School"
          },
          timestamp: "2024-01-15T14:20:00Z",
          likes: 12,
          isBestAnswer: true
        },
        {
          id: 2,
          content: "Adding to Dr. Martinez's excellent explanation - I find it helpful to remember that bucket handle tears often cause mechanical symptoms due to the displaced fragment, while radial tears may be more subtle clinically.",
          author: {
            name: "Dr. Emily Chen",
            role: "student",
            avatar: "",
            institution: "Stanford Radiology Fellow"
          },
          timestamp: "2024-01-15T16:45:00Z",
          likes: 3
        }
      ]
    },
    {
      id: 2,
      question: "How can we differentiate between degenerative meniscal changes and true tears in older patients?",
      author: {
        name: "Dr. James Wilson",
        role: "student",
        avatar: "",
        institution: "Mayo Clinic Resident"
      },
      timestamp: "2024-01-16T09:15:00Z",
      likes: 8,
      answers: [
        {
          id: 3,
          content: "This is a common challenge in MSK imaging. Key differentiating features include:\n\n**True tears:**\n- Linear high signal extending to meniscal surface\n- Associated with joint line tenderness\n- May show displaced fragments\n\n**Degenerative changes:**\n- Globular or amorphous high signal\n- Usually doesn't extend to surface\n- Often bilateral and symmetric\n\nCorrelation with clinical symptoms is crucial in older patients.",
          author: {
            name: "Prof. Robert Kim",
            role: "faculty",
            avatar: "",
            title: "Department Chair",
            institution: "UCLA Medical Center"
          },
          timestamp: "2024-01-16T11:30:00Z",
          likes: 15,
          isBestAnswer: true
        }
      ]
    },
    {
      id: 3,
      question: "What are the most important secondary signs of meniscal tears we should look for?",
      author: {
        name: "Dr. Lisa Park",
        role: "student",
        avatar: "",
        institution: "UCSF Radiology Resident"
      },
      timestamp: "2024-01-17T13:20:00Z",
      likes: 3,
      answers: []
    }
  ]);

  // Mock lesson data
  const lessonData = {
    id: parseInt(lessonId || '1'),
    title: "Complex Meniscal Tears - Advanced Interpretation",
    description: "Learn to identify and classify complex meniscal tears using advanced MRI techniques. This lesson covers bucket handle tears, root tears, and degenerative changes.",
    type: lessonType,
    duration: 30,
    moduleTitle: "Advanced Knee Pathology",
    courseTitle: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date.toLocaleDateString();
  };

  const handleBack = () => {
    router.push(`/course/${courseId}`);
  };

  const handleSubmitQuestion = () => {
    if (!newQuestion.trim()) return;
    
    const newQ: QAQuestion = {
      id: qaData.length + 1,
      question: newQuestion,
      author: {
        name: "You",
        role: "student",
        avatar: "",
        institution: "Current Student"
      },
      timestamp: new Date().toISOString(),
      likes: 0,
      answers: []
    };
    
    setQaData([newQ, ...qaData]);
    setNewQuestion("");
  };

  const handleSubmitAnswer = (questionId: number) => {
    if (!newAnswer.trim()) return;
    
    const newAnswerObj: QAAnswer = {
      id: Date.now(),
      content: newAnswer,
      author: {
        name: "You",
        role: "student",
        avatar: "",
        institution: "Current Student"
      },
      timestamp: new Date().toISOString(),
      likes: 0
    };
    
    setQaData(prev => prev.map(q => 
      q.id === questionId 
        ? { ...q, answers: [...q.answers, newAnswerObj] }
        : q
    ));
    
    setNewAnswer("");
    setActiveReply(null);
  };

  const toggleExpanded = (questionId: number) => {
    setExpandedQuestions(prev => 
      prev.includes(questionId) 
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const renderViewer = () => {
    switch (lessonType) {
      case 'video':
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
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
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {/* Viewer Section */}
        <div className="p-4">
          {renderViewer()}
        </div>

        {/* Lesson Info and Q&A Section */}
        <div className="border-t bg-gray-50">
          <div className="p-4 space-y-6">
            {/* Lesson Info */}
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">{lessonData.title}</h2>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">{lessonData.description}</p>
                
                <div className="flex items-center gap-6 text-base text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">Duration:</span>
                    <span>{lessonData.duration} minutes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">Module:</span>
                    <span>{lessonData.moduleTitle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                    <span className="font-semibold">4.8</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Q&A Section */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <MessageSquare className="h-6 w-6" />
                  Lesson Q&A
                  <Badge variant="secondary" className="text-base px-3 py-1">
                    {qaData.length} questions
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Ask New Question */}
                <div className="mb-8">
                  <h3 className="font-bold text-xl mb-4">Ask a Question</h3>
                  <div className="space-y-4">
                    <Textarea
                      placeholder="What would you like to ask about this lesson?"
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      className="min-h-[120px] text-base"
                    />
                    <div className="flex justify-end">
                      <Button 
                        onClick={handleSubmitQuestion} 
                        disabled={!newQuestion.trim()}
                        className="px-6 py-2 text-base"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Post Question
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator className="mb-8" />

                {/* Q&A List */}
                <div className="space-y-6">
                  <h3 className="font-bold text-xl">All Questions ({qaData.length})</h3>
                  
                  {qaData.map((qa) => {
                    const isExpanded = expandedQuestions.includes(qa.id);
                    const hasAnswers = qa.answers.length > 0;
                    const facultyAnswer = qa.answers.find(answer => answer.author.role === 'faculty');
                    
                    return (
                      <div key={qa.id} className="border-2 rounded-xl p-6 hover:shadow-md transition-shadow">
                        {/* Question */}
                        <div className="space-y-4">
                          <div className="flex items-start gap-4">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
                                {qa.author.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <span className="font-bold text-base">{qa.author.name}</span>
                                {qa.author.role === 'faculty' && (
                                  <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                                    <Award className="h-3 w-3 mr-1" />
                                    Faculty
                                  </Badge>
                                )}
                                <span className="text-sm text-muted-foreground">{qa.author.institution}</span>
                                <span className="text-sm text-muted-foreground">•</span>
                                <span className="text-sm text-muted-foreground">{formatTimestamp(qa.timestamp)}</span>
                              </div>
                              <p className="text-base mb-3 leading-relaxed">{qa.question}</p>
                              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <button className="flex items-center gap-2 hover:text-primary font-medium">
                                  <ThumbsUp className="h-4 w-4" />
                                  {qa.likes}
                                </button>
                                <button 
                                  className="flex items-center gap-2 hover:text-primary font-medium"
                                  onClick={() => setActiveReply(activeReply === qa.id ? null : qa.id)}
                                >
                                  <Reply className="h-4 w-4" />
                                  Answer
                                </button>
                                {hasAnswers && (
                                  <button 
                                    className="flex items-center gap-2 hover:text-primary font-medium"
                                    onClick={() => toggleExpanded(qa.id)}
                                  >
                                    {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                    {qa.answers.length} {qa.answers.length === 1 ? 'answer' : 'answers'}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Faculty Answer Preview */}
                          {facultyAnswer && !isExpanded && (
                            <div className="ml-14 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                              <div className="flex items-center gap-3 mb-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback className="bg-amber-100 text-amber-800 text-sm font-bold">
                                    {facultyAnswer.author.name.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-bold text-base">{facultyAnswer.author.name}</span>
                                <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                                  <Award className="h-3 w-3 mr-1" />
                                  Faculty
                                </Badge>
                                {facultyAnswer.isBestAnswer && (
                                  <Badge className="bg-green-100 text-green-800 border-green-300">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Best Answer
                                  </Badge>
                                )}
                              </div>
                              <p className="text-base text-amber-900 line-clamp-3 leading-relaxed">
                                {facultyAnswer.content}
                              </p>
                              <button 
                                className="text-sm text-amber-600 hover:text-amber-800 mt-2 font-medium"
                                onClick={() => toggleExpanded(qa.id)}
                              >
                                Show full answer
                              </button>
                            </div>
                          )}

                          {/* Reply Form */}
                          {activeReply === qa.id && (
                            <div className="ml-14 space-y-4">
                              <Textarea
                                placeholder="Write your answer..."
                                value={newAnswer}
                                onChange={(e) => setNewAnswer(e.target.value)}
                                className="min-h-[100px] text-base"
                              />
                              <div className="flex justify-end gap-3">
                                <Button variant="outline" onClick={() => setActiveReply(null)}>
                                  Cancel
                                </Button>
                                <Button onClick={() => handleSubmitAnswer(qa.id)} disabled={!newAnswer.trim()}>
                                  <Send className="h-3 w-3 mr-2" />
                                  Post Answer
                                </Button>
                              </div>
                            </div>
                          )}

                          {/* All Answers (when expanded) */}
                          {isExpanded && hasAnswers && (
                            <div className="ml-14 space-y-6">
                              {qa.answers.map((answer) => (
                                <div key={answer.id} className={`p-5 rounded-lg border-2 ${
                                  answer.author.role === 'faculty' 
                                    ? 'bg-amber-50 border-amber-200' 
                                    : 'bg-gray-50 border-gray-200'
                                }`}>
                                  <div className="flex items-start gap-4">
                                    <Avatar className="h-9 w-9">
                                      <AvatarFallback className={`text-sm font-bold ${
                                        answer.author.role === 'faculty' 
                                          ? 'bg-amber-100 text-amber-800' 
                                          : 'bg-primary/10 text-primary'
                                      }`}>
                                        {answer.author.name.split(' ').map(n => n[0]).join('')}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                      <div className="flex items-center gap-3 mb-3">
                                        <span className="font-bold text-base">{answer.author.name}</span>
                                        {answer.author.role === 'faculty' && (
                                          <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                                            <Award className="h-3 w-3 mr-1" />
                                            Faculty
                                          </Badge>
                                        )}
                                        {answer.isBestAnswer && (
                                          <Badge className="bg-green-100 text-green-800 border-green-300">
                                            <CheckCircle className="h-3 w-3 mr-1" />
                                            Best Answer
                                          </Badge>
                                        )}
                                        <span className="text-sm text-muted-foreground">
                                          {formatTimestamp(answer.timestamp)}
                                        </span>
                                      </div>
                                      <div className="text-base whitespace-pre-line mb-3 leading-relaxed">
                                        {answer.content}
                                      </div>
                                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <button className="flex items-center gap-2 hover:text-primary font-medium">
                                          <ThumbsUp className="h-4 w-4" />
                                          {answer.likes}
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {qaData.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      <MessageSquare className="h-16 w-16 mx-auto mb-6 opacity-50" />
                      <p className="text-xl font-medium">No questions yet. Be the first to ask!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
