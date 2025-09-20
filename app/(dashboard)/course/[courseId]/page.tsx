'use client';

import { 
  Play, 
  Clock, 
  BookOpen, 
  CheckCircle, 
  Lock,
  Download,
  Star,
  Users,
  ArrowLeft,
  Share,
  BookmarkPlus,
  MessageSquare,
  FileText,
  Video,
  Eye,
  ChevronDown,
  ChevronRight,
  Trophy,
  Target,
  Book,
  Gift,
  ClipboardList,
  Award
} from "lucide-react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/components/ui/use-toast";
import fellowshipMRI from "@/assets/fellowship-mri.jpg";
import { Assessment } from "@/components/lesson/Assessment";

// Define types for better type safety
interface Lesson {
  id: number;
  title: string;
  type: "video" | "pdf" | "dicom";
  duration: number;
  completed: boolean;
  current?: boolean;
  isBonus: boolean;
}

interface AssessmentItem {
  id: number;
  title: string;
  type: "assessment";
  completed: boolean;
  score?: { score: number; total: number };
  completedAt?: string;
}

interface Region {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  locked: boolean;
  current?: boolean;
  totalLessons: number;
  completedLessons: number;
  lessons: Lesson[];
  assessments?: AssessmentItem[];
  assessmentProgress?: { completed: number; total: number };
}

interface Track {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  completed: boolean;
  locked: boolean;
  current: boolean;
  totalLessons: number;
  completedLessons: number;
  estimatedDuration: string;
  icon: any;
  color: string;
  regions: Region[];
  assessments?: AssessmentItem[];
  assessmentProgress?: { completed: number; total: number };
}

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const courseId = params.courseId as string;
  
  const [openTracks, setOpenTracks] = useState<number[]>([1]); // Track 1 open by default
  const [openRegions, setOpenRegions] = useState<string[]>(["track-1-knee"]); // First region open
  const [openAssessments, setOpenAssessments] = useState<string[]>([]); // Assessment sections
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showAssessment, setShowAssessment] = useState(false);
  const [currentAssessment, setCurrentAssessment] = useState<{ id: number; title: string } | null>(null);

  // Load assessment completion statuses from localStorage
  const [assessmentStatuses, setAssessmentStatuses] = useState<Record<number, { score: number; total: number; completedAt: string }>>({});

  useEffect(() => {
    // Load all assessment statuses on mount
    const statuses: Record<number, { score: number; total: number; completedAt: string }> = {};
    for (let i = 1; i <= 10; i++) { // Assessment IDs 1-10
      const saved = localStorage.getItem(`assessment_${courseId}_${i}`);
      if (saved) {
        statuses[i] = JSON.parse(saved);
      }
    }
    setAssessmentStatuses(statuses);
  }, [courseId]);

  // Enhanced course data with separate assessments sections
  const courseData = {
    id: 1,
    title: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
    description: "Comprehensive musculoskeletal MRI radiology program covering anatomy, biomechanics, and pathology diagnosis. Master the interpretation of MSK MRI with expert guidance and real-world cases.",
    image: fellowshipMRI,
    instructor: {
      name: "Dr. Sarah Martinez",
      title: "Chief of Musculoskeletal Radiology",
      institution: "Harvard Medical School",
      rating: 4.9,
      students: 15420,
      avatar: ""
    },
    stats: {
      duration: "9 months",
      totalTracks: 3,
      totalRegions: 9,
      totalLessons: 156,
      totalBonusContent: 45,
      totalStudents: 1247,
      rating: 4.8,
      reviews: 342,
      language: "English",
      level: "Advanced",
      lastUpdated: "December 2024"
    },
    progress: {
      completedTracks: 1,
      totalTracks: 3,
      completedLessons: 45,
      totalLessons: 156,
      percentage: 29,
      currentTrack: 2,
      currentRegion: "knee",
      totalWatchTime: 1240,
      estimatedTimeLeft: 3960
    },
    tracks: [
      {
        id: 1,
        title: "Fundamentals Track",
        subtitle: "Foundation & Basic Concepts",
        description: "Master the fundamentals of MSK MRI imaging across all major anatomical regions",
        completed: true,
        locked: false,
        current: false,
        totalLessons: 45,
        completedLessons: 45,
        estimatedDuration: "6-8 weeks",
        icon: Book,
        color: "bg-blue-500",
        regions: [
          {
            id: "knee",
            title: "Knee",
            description: "Basic knee anatomy and common pathologies",
            completed: true,
            locked: false,
            totalLessons: 15,
            completedLessons: 15,
            lessons: [
              {
                id: 1,
                title: "Trauma of Cervical spine in adults - Dr. Surabhi Chaudhary",
                type: "video" as const,
                duration: 25,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 2,
                title: "Imaging in Seronegative Spondyloarthropathy - Dr. Harun Gupta",
                type: "video" as const,
                duration: 30,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 3,
                title: "Degenerative disease of spine beyond disc - Dr. Harun Gupta",
                type: "video" as const,
                duration: 28,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 4,
                title: "Common Misses in Spine MRI - Dr. Harun Gupta",
                type: "video" as const,
                duration: 22,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 5,
                title: "Early spine infection - Dr. Harun Gupta",
                type: "video" as const,
                duration: 26,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 6,
                title: "Degenerative disc and stenosis - Dr. Harun Gupta",
                type: "video" as const,
                duration: 24,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 7,
                title: "Spinal Trauma Interesting key cases and concepts - Dr. Harun Gupta",
                type: "video" as const,
                duration: 32,
                completed: true,
                current: false,
                isBonus: false
              }
            ],
            // Assessments section for this region
            assessments: [
              {
                id: 1,
                title: "Evaluation Test 2 - Spine",
                type: "assessment" as const,
                completed: !!assessmentStatuses[1],
                score: assessmentStatuses[1]
              },
              {
                id: 2,
                title: "Evaluation Test 1 - Spine", 
                type: "assessment" as const,
                completed: !!assessmentStatuses[2],
                score: assessmentStatuses[2]
              }
            ],
            assessmentProgress: {
              completed: Object.keys(assessmentStatuses).filter(id => [1, 2].includes(parseInt(id))).length,
              total: 2
            }
          },
          {
            id: "shoulder",
            title: "Shoulder",
            description: "Shoulder complex anatomy and basic pathology",
            completed: true,
            locked: false,
            totalLessons: 15,
            completedLessons: 15,
            lessons: [
              {
                id: 8,
                title: "Shoulder Anatomy Overview",
                type: "video" as const,
                duration: 30,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 9,
                title: "Rotator Cuff Basics",
                type: "pdf" as const,
                duration: 25,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 10,
                title: "Basic Impingement Cases",
                type: "dicom" as const,
                duration: 35,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 11,
                title: "Bonus: Athletic Shoulder Injuries",
                type: "video" as const,
                duration: 20,
                completed: true,
                current: false,
                isBonus: true
              }
            ]
          },
          {
            id: "hip-pelvis",
            title: "Hip & Pelvis",
            description: "Hip joint and pelvic anatomy fundamentals",
            completed: true,
            locked: false,
            totalLessons: 15,
            completedLessons: 15,
            lessons: [
              {
                id: 12,
                title: "Hip Anatomy & Biomechanics",
                type: "video" as const,
                duration: 35,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 13,
                title: "Basic FAI Concepts",
                type: "pdf" as const,
                duration: 20,
                completed: true,
                current: false,
                isBonus: false
              },
              {
                id: 14,
                title: "Hip Labral Pathology",
                type: "dicom" as const,
                duration: 40,
                completed: true,
                current: false,
                isBonus: false
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Advanced Interpretation Track",
        subtitle: "Complex Cases & Advanced Techniques",
        description: "Advanced pathology recognition and complex case interpretation",
        completed: false,
        locked: false,
        current: true,
        totalLessons: 66,
        completedLessons: 12,
        estimatedDuration: "10-12 weeks",
        icon: Target,
        color: "bg-purple-500",
        regions: [
          {
            id: "spine",
            title: "Spine",
            description: "Advanced spine pathology and complex cases",
            completed: false,
            locked: false,
            current: true,
            totalLessons: 1,
            completedLessons: 0,
            lessons: []
          }
        ],
        // Track-level assessments (shown under DICOM Cases in your image)
        assessments: [
          {
            id: 3,
            title: "Hip and Pelvis Case - 4.0025",
            type: "assessment" as const,
            completed: !!assessmentStatuses[3],
            score: assessmentStatuses[3]
          },
          {
            id: 4,
            title: "Hip and Pelvis Case - 4.0026a", 
            type: "assessment" as const,
            completed: !!assessmentStatuses[4],
            score: assessmentStatuses[4]
          },
          {
            id: 5,
            title: "Hip and Pelvis Case - 4.0026b",
            type: "assessment" as const,
            completed: !!assessmentStatuses[5],
            score: assessmentStatuses[5]
          },
          {
            id: 6,
            title: "Hip and Pelvis Case - 4.0026c",
            type: "assessment" as const,
            completed: !!assessmentStatuses[6],
            score: assessmentStatuses[6]
          }
        ],
        assessmentProgress: {
          completed: Object.keys(assessmentStatuses).filter(id => [3, 4, 5, 6].includes(parseInt(id))).length,
          total: 4
        }
      },
      {
        id: 3,
        title: "Expert Mastery Track",
        subtitle: "Specialized Cases & Research",
        description: "Master-level interpretation and cutting-edge research applications",
        completed: false,
        locked: true,
        current: false,
        totalLessons: 45,
        completedLessons: 0,
        estimatedDuration: "8-10 weeks",
        icon: Trophy,
        color: "bg-amber-500",
        regions: [
          {
            id: "knee",
            title: "Knee",
            description: "Expert-level knee cases and research applications",
            completed: false,
            locked: true,
            totalLessons: 15,
            completedLessons: 0,
            lessons: []
          }
        ]
      }
    ] as Track[]
  };

  const toggleTrack = (trackId: number) => {
    setOpenTracks(prev => 
      prev.includes(trackId) 
        ? prev.filter(id => id !== trackId)
        : [...prev, trackId]
    );
  };

  const toggleRegion = (regionKey: string) => {
    setOpenRegions(prev => 
      prev.includes(regionKey) 
        ? prev.filter(key => key !== regionKey)
        : [...prev, regionKey]
    );
  };

  const toggleAssessments = (assessmentKey: string) => {
    setOpenAssessments(prev => 
      prev.includes(assessmentKey) 
        ? prev.filter(key => key !== assessmentKey)
        : [...prev, assessmentKey]
    );
  };

  const handleLessonClick = (trackId: number, regionId: string, lessonId: number, lessonType: string) => {
    router.push(`/course/${courseId}/lesson/${lessonId}?type=${lessonType}&track=${trackId}&region=${regionId}`);
  };

  // Assessment handlers
  const handleAssessmentClick = (assessmentId: number, assessmentTitle: string) => {
    setCurrentAssessment({ id: assessmentId, title: assessmentTitle });
    setShowAssessment(true);
  };

  const handleAssessmentComplete = (score: number, total: number) => {
    if (currentAssessment) {
      const assessmentData = {
        score,
        total,
        completedAt: new Date().toISOString()
      };
      
      // Save to localStorage
      localStorage.setItem(`assessment_${courseId}_${currentAssessment.id}`, JSON.stringify(assessmentData));
      
      // Update state
      setAssessmentStatuses(prev => ({
        ...prev,
        [currentAssessment.id]: assessmentData
      }));
      
      toast({
        title: "Assessment Completed!",
        description: `You scored ${score}/${total} (${Math.round((score/total) * 100)}%)`,
      });
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast({
      title: isBookmarked ? "Removed from favorites" : "Added to favorites",
      description: isBookmarked ? "Course removed from your favorites" : "Course added to your favorites",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: courseData.title,
          text: courseData.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Course link copied to clipboard",
      });
    }
  };

  const handleBackToCourses = () => {
    router.push('/courses');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4 text-blue-500" />;
      case 'pdf':
        return <FileText className="h-4 w-4 text-red-500" />;
      case 'dicom':
        return <Eye className="h-4 w-4 text-green-500" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const getCurrentLesson = () => {
    for (const track of courseData.tracks) {
      for (const region of track.regions) {
        const currentLesson = region.lessons?.find(lesson => lesson.current === true);
        if (currentLesson) {
          return {
            track: track.title,
            region: region.title,
            lesson: currentLesson.title,
            trackId: track.id,
            regionId: region.id,
            lessonId: currentLesson.id,
            type: currentLesson.type
          };
        }
      }
    }
    return null;
  };

  const currentLesson = getCurrentLesson();

  // Assessment full-screen overlay
  if (showAssessment && currentAssessment) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-auto">
        <Assessment
          lessonTitle={currentAssessment.title}
          onComplete={handleAssessmentComplete}
          onBack={() => setShowAssessment(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={handleBackToCourses}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Button>
      </div>

      {/* Course Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-64 lg:h-80 rounded-xl overflow-hidden">
            <Image 
              src={courseData.image} 
              alt={courseData.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <Badge className="bg-primary">Advanced Level</Badge>
                <Badge variant="secondary">{courseData.stats.language}</Badge>
                {currentLesson && (
                  <Badge className="bg-success">
                    Currently: {currentLesson.region} - {currentLesson.lesson}
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                {courseData.title}
              </h1>
              <p className="text-white/90 text-sm lg:text-base">
                {courseData.description}
              </p>
            </div>
          </div>

          {/* Learning Progress */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Your Learning Journey</h3>
                <span className="text-2xl font-bold text-primary">
                  {courseData.progress.percentage}%
                </span>
              </div>
              <Progress value={courseData.progress.percentage} className="h-3 mb-4" />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Track Progress</p>
                  <p className="font-semibold">
                    {courseData.progress.completedTracks}/{courseData.progress.totalTracks} tracks
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Lessons Completed</p>
                  <p className="font-semibold">
                    {courseData.progress.completedLessons}/{courseData.progress.totalLessons}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Study Time</p>
                  <p className="font-semibold">{Math.floor(courseData.progress.totalWatchTime / 60)}h {courseData.progress.totalWatchTime % 60}m</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Current Track</p>
                  <p className="font-semibold">Track {courseData.progress.currentTrack}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Continue */}
          {currentLesson && (
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Continue Learning</h3>
                    <p className="text-sm text-muted-foreground">
                      {currentLesson.track} → {currentLesson.region} → {currentLesson.lesson}
                    </p>
                  </div>
                  <Button 
                    onClick={() => handleLessonClick(
                      currentLesson.trackId, 
                      currentLesson.regionId, 
                      currentLesson.lessonId, 
                      currentLesson.type
                    )}
                  > 
                    <Play className="mr-2 h-4 w-4" />
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Course Info Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{courseData.stats.rating}</span>
                  <span className="text-muted-foreground">({courseData.stats.reviews} reviews)</span>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{courseData.stats.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tracks</span>
                    <span className="font-medium">{courseData.stats.totalTracks}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Regions</span>
                    <span className="font-medium">{courseData.stats.totalRegions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Lessons</span>
                    <span className="font-medium">{courseData.stats.totalLessons}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bonus Content</span>
                    <span className="font-medium">{courseData.stats.totalBonusContent}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Updated</span>
                    <span className="font-medium">{courseData.stats.lastUpdated}</span>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={handleBookmark}>
                    <BookmarkPlus className={`mr-2 h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    {isBookmarked ? 'Favorited' : 'Add to favorites'}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Instructor Info */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Instructor</h3>
              <div className="flex items-start gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {courseData.instructor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold">{courseData.instructor.name}</h4>
                  <p className="text-sm text-muted-foreground">{courseData.instructor.title}</p>
                  <p className="text-sm text-muted-foreground">{courseData.instructor.institution}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      <span>{courseData.instructor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{courseData.instructor.students.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Program Curriculum */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Book className="h-5 w-5" />
            Program Curriculum
          </CardTitle>
          <p className="text-muted-foreground">
            {courseData.stats.totalTracks} learning tracks • {courseData.stats.totalRegions} anatomical regions • {courseData.stats.totalLessons} lessons
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {courseData.tracks.map((track) => {
              const IconComponent = track.icon;
              const isTrackOpen = openTracks.includes(track.id);
              
              return (
                <div key={track.id} className="border rounded-lg">
                  <Collapsible open={isTrackOpen} onOpenChange={() => toggleTrack(track.id)}>
                    <CollapsibleTrigger asChild>
                      <div className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${track.color} ${
                              track.locked ? 'opacity-50' : ''
                            }`}>
                              {track.completed ? <CheckCircle className="h-5 w-5" /> :
                               track.locked ? <Lock className="h-5 w-5" /> : 
                               <IconComponent className="h-5 w-5" />}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-1 flex-wrap">
                                <h3 className="text-lg font-semibold">{track.title}</h3>
                                {track.current && <Badge className="bg-primary">Current</Badge>}
                                {track.completed && <Badge className="bg-success">Completed</Badge>}
                                {track.locked && <Badge variant="secondary">Locked</Badge>}
                              </div>
                              <p className="text-sm text-muted-foreground">{track.subtitle}</p>
                              <p className="text-xs text-muted-foreground mt-1">{track.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right text-sm">
                              <div className="text-muted-foreground">
                                {track.completedLessons}/{track.totalLessons} lessons
                              </div>
                              <div className="text-xs text-muted-foreground">
                                ~{track.estimatedDuration}
                              </div>
                            </div>
                            {isTrackOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                          </div>
                        </div>
                        {!track.locked && (
                          <div className="mt-3">
                            <Progress 
                              value={(track.completedLessons / track.totalLessons) * 100} 
                              className="h-2" 
                            />
                          </div>
                        )}
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="px-4 pb-4">
                        <div className="pl-14 space-y-3">
                          {/* Regions */}
                          {track.regions.map((region) => {
                            const regionKey = `track-${track.id}-${region.id}`;
                            const isRegionOpen = openRegions.includes(regionKey);
                            
                            return (
                              <div key={region.id} className="border rounded-lg">
                                <Collapsible open={isRegionOpen} onOpenChange={() => toggleRegion(regionKey)}>
                                  <CollapsibleTrigger asChild>
                                    <div className="p-3 cursor-pointer hover:bg-muted/30 transition-colors">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                                            region.completed ? 'bg-success text-success-foreground' :
                                            region.current ? 'bg-primary text-primary-foreground' :
                                            region.locked ? 'bg-muted text-muted-foreground' : 'bg-muted text-muted-foreground'
                                          }`}>
                                            {region.completed ? <CheckCircle className="h-3 w-3" /> :
                                             region.locked ? <Lock className="h-3 w-3" /> : 
                                             region.id.charAt(0).toUpperCase()}
                                          </div>
                                          <div>
                                            <h4 className="font-semibold text-base">{region.title}</h4>
                                            <p className="text-xs text-muted-foreground">{region.description}</p>
                                          </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                          <div className="text-right text-xs text-muted-foreground">
                                            <div>{region.completedLessons}/{region.totalLessons} lessons</div>
                                          </div>
                                          {isRegionOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                        </div>
                                      </div>
                                      {!region.locked && region.totalLessons > 0 && (
                                        <div className="mt-2 ml-9">
                                          <Progress 
                                            value={(region.completedLessons / region.totalLessons) * 100} 
                                            className="h-1" 
                                          />
                                        </div>
                                      )}
                                    </div>
                                  </CollapsibleTrigger>

                                  <CollapsibleContent>
                                    <div className="px-3 pb-3">
                                      <div className="ml-9 space-y-2">
                                        {/* Lessons */}
                                        {region.lessons?.map((lesson) => (
                                          <div 
                                            key={lesson.id}
                                            className={`flex items-center justify-between p-2 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors ${
                                              lesson.current ? 'bg-primary/5 border-primary/20' : ''
                                            } ${lesson.isBonus ? 'border-amber-200 bg-amber-50/50' : ''}`}
                                            onClick={() => handleLessonClick(track.id, region.id, lesson.id, lesson.type)}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                                                lesson.completed ? 'bg-success text-success-foreground' :
                                                lesson.current ? 'bg-primary text-primary-foreground' : 'bg-muted'
                                              }`}>
                                                {lesson.completed ? <CheckCircle className="h-3 w-3" /> : 
                                                 getTypeIcon(lesson.type)}
                                              </div>
                                              <div>
                                                <div className="flex items-center gap-2 flex-wrap">
                                                  <p className="font-medium text-sm">{lesson.title}</p>
                                                  {lesson.isBonus && (
                                                    <div className="flex items-center gap-1">
                                                      <Gift className="h-3 w-3 text-amber-500" />
                                                      <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                                                        Bonus
                                                      </Badge>
                                                    </div>
                                                  )}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                  <span className="capitalize">{lesson.type}</span>
                                                  <span>•</span>
                                                  <span>{lesson.duration} min</span>
                                                </div>
                                              </div>
                                            </div>
                                            <Play className="h-4 w-4 text-muted-foreground" />
                                          </div>
                                        ))}

                                        {region.locked && (
                                          <div className="text-center py-4 text-muted-foreground">
                                            <Lock className="h-6 w-6 mx-auto mb-2" />
                                            <p className="text-sm">Complete previous track to unlock</p>
                                          </div>
                                        )}
                                      </div>

                                      {/* Assessments Section for Region */}
                                      {region.assessments && region.assessments.length > 0 && (
                                        <div className="ml-9 mt-4">
                                          <div className="border rounded-lg">
                                            <Collapsible 
                                              open={openAssessments.includes(`${regionKey}-assessments`)}
                                              onOpenChange={() => toggleAssessments(`${regionKey}-assessments`)}
                                            >
                                              <CollapsibleTrigger asChild>
                                                <div className="p-3 cursor-pointer hover:bg-muted/30 transition-colors bg-blue-50/50">
                                                  <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                      <ClipboardList className="h-5 w-5 text-blue-600" />
                                                      <div>
                                                        <h4 className="font-semibold text-base text-blue-800">Assessments</h4>
                                                        <p className="text-xs text-blue-600">
                                                          {region.assessmentProgress?.completed || 0}/{region.assessmentProgress?.total || 0} Complete
                                                        </p>
                                                      </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                      <div className="text-right text-xs text-blue-600">
                                                        {Math.round(((region.assessmentProgress?.completed || 0) / (region.assessmentProgress?.total || 1)) * 100)}% Complete
                                                      </div>
                                                      {openAssessments.includes(`${regionKey}-assessments`) ? 
                                                        <ChevronDown className="h-4 w-4 text-blue-600" /> : 
                                                        <ChevronRight className="h-4 w-4 text-blue-600" />
                                                      }
                                                    </div>
                                                  </div>
                                                </div>
                                              </CollapsibleTrigger>

                                              <CollapsibleContent>
                                                <div className="px-3 pb-3 space-y-2">
                                                  {region.assessments.map((assessment) => (
                                                    <div
                                                      key={assessment.id}
                                                      className="flex items-center justify-between p-3 rounded-lg border border-blue-200 bg-white cursor-pointer hover:bg-blue-50/50 transition-colors"
                                                      onClick={() => handleAssessmentClick(assessment.id, assessment.title)}
                                                    >
                                                      <div className="flex items-center gap-3">
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                                                          assessment.completed ? 'bg-green-500 text-white' : 'bg-blue-100 text-blue-600'
                                                        }`}>
                                                          {assessment.completed ? 
                                                            <CheckCircle className="h-3 w-3" /> : 
                                                            <ClipboardList className="h-3 w-3" />
                                                          }
                                                        </div>
                                                        <div>
                                                          <p className="font-medium text-sm">{assessment.title}</p>
                                                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                            <span>Assessment</span>
                                                            {assessment.completed && assessment.score && (
                                                              <>
                                                                <span>•</span>
                                                                <span className="text-green-600 font-medium">
                                                                  {assessment.score.score}/{assessment.score.total} ({Math.round((assessment.score.score / assessment.score.total) * 100)}%)
                                                                </span>
                                                              </>
                                                            )}
                                                          </div>
                                                        </div>
                                                      </div>
                                                      {assessment.completed ? (
                                                        <Badge className="bg-green-100 text-green-800">
                                                          <CheckCircle className="h-3 w-3 mr-1" />
                                                          Completed
                                                        </Badge>
                                                      ) : (
                                                        <Play className="h-4 w-4 text-blue-600" />
                                                      )}
                                                    </div>
                                                  ))}
                                                </div>
                                              </CollapsibleContent>
                                            </Collapsible>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </CollapsibleContent>
                                </Collapsible>
                              </div>
                            );
                          })}

                          {/* Track-level Assessments (like DICOM Cases) */}
                          {track.assessments && track.assessments.length > 0 && (
                            <div className="border rounded-lg">
                              <Collapsible 
                                open={openAssessments.includes(`track-${track.id}-assessments`)}
                                onOpenChange={() => toggleAssessments(`track-${track.id}-assessments`)}
                              >
                                <CollapsibleTrigger asChild>
                                  <div className="p-3 cursor-pointer hover:bg-muted/30 transition-colors bg-purple-50/50">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <Eye className="h-5 w-5 text-purple-600" />
                                        <div>
                                          <h4 className="font-semibold text-base text-purple-800">DICOM Cases</h4>
                                          <p className="text-xs text-purple-600">
                                            {track.assessmentProgress?.completed || 0}% Complete
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <div className="text-right text-xs text-purple-600">
                                          {track.assessmentProgress?.completed || 0}/{track.assessmentProgress?.total || 0} assessments
                                        </div>
                                        {openAssessments.includes(`track-${track.id}-assessments`) ? 
                                          <ChevronDown className="h-4 w-4 text-purple-600" /> : 
                                          <ChevronRight className="h-4 w-4 text-purple-600" />
                                        }
                                      </div>
                                    </div>
                                  </div>
                                </CollapsibleTrigger>

                                <CollapsibleContent>
                                  <div className="px-3 pb-3 space-y-2">
                                    {track.assessments.map((assessment) => (
                                      <div
                                        key={assessment.id}
                                        className="flex items-center justify-between p-3 rounded-lg border border-purple-200 bg-white cursor-pointer hover:bg-purple-50/50 transition-colors"
                                        onClick={() => handleAssessmentClick(assessment.id, assessment.title)}
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className="flex items-center gap-2">
                                            <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold">
                                              DICOM<br />CASE STUDIES
                                            </div>
                                          </div>
                                          <div>
                                            <p className="font-medium text-sm">{assessment.title}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                              <span>Hip and Pelvis</span>
                                              {assessment.completed && assessment.score && (
                                                <>
                                                  <span>•</span>
                                                  <span className="text-green-600 font-medium">
                                                    {assessment.score.score}/{assessment.score.total} ({Math.round((assessment.score.score / assessment.score.total) * 100)}%)
                                                  </span>
                                                </>
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                        {assessment.completed ? (
                                          <Badge className="bg-green-100 text-green-800">
                                            <CheckCircle className="h-3 w-3 mr-1" />
                                            Completed
                                          </Badge>
                                        ) : (
                                          <div className="h-4 w-4 border-2 border-muted-foreground rounded-full" />
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </CollapsibleContent>
                              </Collapsible>
                            </div>
                          )}
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
