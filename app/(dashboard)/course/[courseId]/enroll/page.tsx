'use client';

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  BookOpen, 
  Star, 
  Check,
  Shield,
  Award,
  PlayCircle,
  Calendar,
  Globe,
  Download,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  Video,
  FileText,
  Eye,
  Lock,
  GraduationCap,
  Gift,
  Target,
  Trophy,
  Book
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import fellowshipMRI from "@/assets/fellowship-mri.jpg";

// Define interfaces for type safety
interface Lesson {
  id: number;
  title: string;
  type: string;
  duration: string;
  isBonus: boolean;
  isPreview: boolean;
}

interface Region {
  id: string;
  title: string;
  description: string;
  totalLessons: number;
  bonusLessons: number;
  lessons: Lesson[];
}

interface Track {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedDuration: string;
  totalLessons: number;
  bonusContent: number;
  icon: any;
  color: string;
  isLocked?: boolean;
  regions: Region[];
}

interface PricingOption {
  originalPrice: number;
  discountedPrice: number;
  installmentOption: {
    firstPayment: number;
    secondPayment: number;
  };
}

interface CourseData {
  id: number;
  title: string;
  description: string;
  image: any;
  instructor: {
    name: string;
    title: string;
    institution: string;
    experience: string;
    students: number;
    rating: number;
  };
  pricing: {
    consultants: PricingOption;
    students: PricingOption;
  };
  courseDetails: {
    duration: string;
    totalTracks: number;
    totalRegions: number;
    totalLessons: number;
    bonusContent: number;
    enrolled: number;
    rating: number;
    reviews: number;
    language: string;
    level: string;
    startDate: string;
    nextBatch: string;
  };
  features: string[];
  tracks: Track[];
}

export default function CourseEnrollmentPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;
  
  const [selectedPlan, setSelectedPlan] = useState("full");
  const [selectedCategory, setSelectedCategory] = useState("consultants");
  const [openTracks, setOpenTracks] = useState<number[]>([1]); // Track 1 open by default
  const [openRegions, setOpenRegions] = useState<string[]>(["track-1-knee"]); // First region open

  // Enhanced course data with track-based structure
  const courseData: CourseData = {
    id: 1,
    title: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
    description: "Comprehensive musculoskeletal MRI radiology program covering anatomy, biomechanics, and pathology diagnosis. Master advanced MSK imaging techniques with expert guidance and hands-on case studies.",
    image: fellowshipMRI,
    instructor: {
      name: "Dr. Sarah Martinez",
      title: "Chief of Musculoskeletal Radiology",
      institution: "Harvard Medical School",
      experience: "15+ years",
      students: 15420,
      rating: 4.9,
    },
    pricing: {
      consultants: {
        originalPrice: 400000,
        discountedPrice: 250000,
        installmentOption: {
          firstPayment: 150000,
          secondPayment: 137500
        }
      },
      students: {
        originalPrice: 400000,
        discountedPrice: 200000,
        installmentOption: {
          firstPayment: 150000,
          secondPayment: 137500
        }
      }
    },
    courseDetails: {
      duration: "9 months",
      totalTracks: 3,
      totalRegions: 9,
      totalLessons: 156,
      bonusContent: 45,
      enrolled: 1247,
      rating: 4.8,
      reviews: 342,
      language: "English",
      level: "Advanced",
      startDate: "January 15, 2025",
      nextBatch: "March 1, 2025"
    },
    features: [
      "100+ Real Patient Cases",
      "Live Q&A Sessions with Faculty",
      "Expert Mentorship Program",
      "Downloadable Resources",
      "Certificate of Completion",
      "Lifetime Access",
      "Mobile App Access",
      "Community Forum Access"
    ],
    // New track-based curriculum structure
    tracks: [
      {
        id: 1,
        title: "Fundamentals Track",
        subtitle: "Foundation & Basic Concepts",
        description: "Master the fundamentals of MSK MRI imaging across all major anatomical regions",
        estimatedDuration: "6-8 weeks",
        totalLessons: 45,
        bonusContent: 12,
        icon: Book,
        color: "bg-blue-500",
        regions: [
          {
            id: "knee",
            title: "Knee",
            description: "Basic knee anatomy and pathology fundamentals",
            totalLessons: 15,
            bonusLessons: 4,
            lessons: [
              { id: 1, title: "Knee Anatomy Basics", type: "video", duration: "25 min", isBonus: false, isPreview: true },
              { id: 2, title: "Normal Variants Recognition", type: "video", duration: "20 min", isBonus: false, isPreview: false },
              { id: 3, title: "Basic Meniscal Tears", type: "dicom", duration: "30 min", isBonus: false, isPreview: false },
              { id: 4, title: "Bonus: Pediatric Knee Variants", type: "video", duration: "15 min", isBonus: true, isPreview: false },
              { id: 5, title: "Bonus: Athlete Knee Injuries", type: "dicom", duration: "20 min", isBonus: true, isPreview: false }
            ]
          },
          {
            id: "shoulder",
            title: "Shoulder",
            description: "Shoulder complex anatomy and basic pathology",
            totalLessons: 15,
            bonusLessons: 4,
            lessons: [
              { id: 6, title: "Shoulder Anatomy Overview", type: "video", duration: "30 min", isBonus: false, isPreview: true },
              { id: 7, title: "Rotator Cuff Basics", type: "pdf", duration: "25 min", isBonus: false, isPreview: false },
              { id: 8, title: "Basic Impingement Cases", type: "dicom", duration: "35 min", isBonus: false, isPreview: false },
              { id: 9, title: "Bonus: Athletic Shoulder Injuries", type: "video", duration: "20 min", isBonus: true, isPreview: false },
              { id: 10, title: "Bonus: Post-Surgical Changes", type: "dicom", duration: "25 min", isBonus: true, isPreview: false }
            ]
          },
          {
            id: "hip-pelvis",
            title: "Hip & Pelvis",
            description: "Hip joint and pelvic anatomy fundamentals",
            totalLessons: 15,
            bonusLessons: 4,
            lessons: [
              { id: 11, title: "Hip Anatomy & Biomechanics", type: "video", duration: "35 min", isBonus: false, isPreview: true },
              { id: 12, title: "Basic FAI Concepts", type: "pdf", duration: "20 min", isBonus: false, isPreview: false },
              { id: 13, title: "Hip Labral Pathology", type: "dicom", duration: "40 min", isBonus: false, isPreview: false },
              { id: 14, title: "Bonus: Hip Dysplasia Cases", type: "video", duration: "30 min", isBonus: true, isPreview: false }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Advanced Interpretation Track",
        subtitle: "Complex Cases & Advanced Techniques",
        description: "Advanced pathology recognition and complex case interpretation",
        estimatedDuration: "10-12 weeks",
        totalLessons: 66,
        bonusContent: 18,
        icon: Target,
        color: "bg-purple-500",
        regions: [
          {
            id: "knee",
            title: "Knee",
            description: "Advanced knee pathology and complex cases",
            totalLessons: 22,
            bonusLessons: 6,
            lessons: [
              { id: 15, title: "Complex Meniscal Tears", type: "video", duration: "35 min", isBonus: false, isPreview: false },
              { id: 16, title: "Bucket Handle Tears", type: "dicom", duration: "40 min", isBonus: false, isPreview: false },
              { id: 17, title: "Root Tear Recognition", type: "video", duration: "30 min", isBonus: false, isPreview: false },
              { id: 18, title: "Bonus: Meniscal Repair Assessment", type: "dicom", duration: "25 min", isBonus: true, isPreview: false },
              { id: 19, title: "Bonus: Complex Ligament Injuries", type: "video", duration: "35 min", isBonus: true, isPreview: false }
            ]
          },
          {
            id: "shoulder",
            title: "Shoulder",
            description: "Advanced shoulder pathology and surgical cases",
            totalLessons: 22,
            bonusLessons: 6,
            lessons: [
              { id: 20, title: "SLAP Lesions Advanced", type: "video", duration: "40 min", isBonus: false, isPreview: false },
              { id: 21, title: "Massive Rotator Cuff Tears", type: "dicom", duration: "45 min", isBonus: false, isPreview: false },
              { id: 22, title: "Bonus: Post-Surgical Changes", type: "video", duration: "30 min", isBonus: true, isPreview: false }
            ]
          },
          {
            id: "hip-pelvis",
            title: "Hip & Pelvis",
            description: "Advanced hip pathology and surgical planning",
            totalLessons: 22,
            bonusLessons: 6,
            lessons: [
              { id: 23, title: "Complex FAI Cases", type: "dicom", duration: "50 min", isBonus: false, isPreview: false },
              { id: 24, title: "Hip Dysplasia Assessment", type: "video", duration: "35 min", isBonus: false, isPreview: false },
              { id: 25, title: "Bonus: Hip Arthroplasty Imaging", type: "dicom", duration: "40 min", isBonus: true, isPreview: false }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "Expert Mastery Track",
        subtitle: "Specialized Cases & Research",
        description: "Master-level interpretation and cutting-edge research applications",
        estimatedDuration: "8-10 weeks",
        totalLessons: 45,
        bonusContent: 15,
        icon: Trophy,
        color: "bg-amber-500",
        isLocked: true,
        regions: [
          {
            id: "knee",
            title: "Knee",
            description: "Expert-level knee cases and research applications",
            totalLessons: 15,
            bonusLessons: 5,
            lessons: []
          },
          {
            id: "shoulder",
            title: "Shoulder", 
            description: "Expert shoulder interpretation and research",
            totalLessons: 15,
            bonusLessons: 5,
            lessons: []
          },
          {
            id: "hip-pelvis",
            title: "Hip & Pelvis",
            description: "Advanced hip research and complex cases",
            totalLessons: 15,
            bonusLessons: 5,
            lessons: []
          }
        ]
      }
    ]
  };

  const getCurrentPricing = () => {
    return courseData.pricing[selectedCategory as keyof typeof courseData.pricing];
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

  const handleEnrollment = () => {
    const currentPricing = getCurrentPricing();
    const enrollmentData = {
      courseId: courseData.id,
      courseName: courseData.title,
      category: selectedCategory,
      plan: selectedPlan,
      amount: selectedPlan === "full" ? currentPricing.discountedPrice : currentPricing.installmentOption.firstPayment,
      originalAmount: currentPricing.originalPrice,
      isInstallment: selectedPlan === "installment"
    };
    
    // Convert to query params for Next.js navigation
    const searchParams = new URLSearchParams({
      courseId: courseData.id.toString(),
      courseName: courseData.title,
      category: selectedCategory,
      plan: selectedPlan,
      amount: (selectedPlan === "full" ? currentPricing.discountedPrice : currentPricing.installmentOption.firstPayment).toString(),
      originalAmount: currentPricing.originalPrice.toString(),
      isInstallment: (selectedPlan === "installment").toString()
    });
    
    router.push(`/payment/${courseId}?${searchParams.toString()}`);
  };

  const handleBackToCourses = () => {
    router.push('/fellowship');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={handleBackToCourses}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Programs
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Hero */}
          <Card className="overflow-hidden">
            <div className="relative h-64">
              <Image 
                src={courseData.image} 
                alt={courseData.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-success">Enrolling Now</Badge>
                  <Badge variant="secondary">Advanced Level</Badge>
                  <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {courseData.courseDetails.rating}
                  </div>
                </div>
                <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  {courseData.title}
                </h1>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4">
                {courseData.description}
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{courseData.courseDetails.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <span>{courseData.courseDetails.totalLessons} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4 text-primary" />
                  <span>{courseData.courseDetails.bonusContent} bonus content</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Starts {courseData.courseDetails.startDate}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Category Selection */}
          <Card className="border-2 border-primary/20">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl">Select Your Enrollment Category</CardTitle>
              <p className="text-muted-foreground">Choose the category that best describes your professional status</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className={`relative flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedCategory === "consultants" 
                    ? "border-primary bg-primary/10 shadow-lg transform scale-105" 
                    : "border-muted hover:border-primary/50 hover:bg-muted/50"
                }`}>
                  <input 
                    type="radio" 
                    name="category" 
                    value="consultants"
                    checked={selectedCategory === "consultants"}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="sr-only"
                  />
                  {selectedCategory === "consultants" && (
                    <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-1">
                      <Check className="h-4 w-4" />
                    </div>
                  )}
                  <Award className="h-12 w-12 text-primary mb-3" />
                  <h3 className="font-bold text-lg mb-2">CONSULTANTS</h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">For practicing radiologists and consultants</p>
                  <div className="mt-auto">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">₹2,50,000</div>
                      <div className="text-sm text-muted-foreground line-through">₹4,00,000</div>
                      <Badge className="bg-success/10 text-success border-success/20 mt-1">37% OFF</Badge>
                    </div>
                  </div>
                </label>

                <label className={`relative flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedCategory === "students" 
                    ? "border-primary bg-primary/10 shadow-lg transform scale-105" 
                    : "border-muted hover:border-primary/50 hover:bg-muted/50"
                }`}>
                  <input 
                    type="radio" 
                    name="category" 
                    value="students"
                    checked={selectedCategory === "students"}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="sr-only"
                  />
                  {selectedCategory === "students" && (
                    <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-1">
                      <Check className="h-4 w-4" />
                    </div>
                  )}
                  <GraduationCap className="h-12 w-12 text-primary mb-3" />
                  <h3 className="font-bold text-lg mb-2">STUDENTS</h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">For medical students, residents & fellows</p>
                  <div className="mt-auto">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">₹2,00,000</div>
                      <div className="text-sm text-muted-foreground line-through">₹4,00,000</div>
                      <Badge className="bg-success/10 text-success border-success/20 mt-1">50% OFF</Badge>
                    </div>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Program Curriculum Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-5 w-5" />
                Program Curriculum
              </CardTitle>
              <p className="text-muted-foreground">
                {courseData.courseDetails.totalTracks} learning tracks • {courseData.courseDetails.totalRegions} anatomical regions • {courseData.courseDetails.totalLessons} lessons • {courseData.courseDetails.bonusContent} bonus content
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
                                  track.isLocked ? 'opacity-50' : ''
                                }`}>
                                  {track.isLocked ? <Lock className="h-5 w-5" /> : 
                                   <IconComponent className="h-5 w-5" />}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-1">
                                    <h3 className="text-lg font-semibold">{track.title}</h3>
                                    {track.isLocked && <Badge variant="secondary">Locked</Badge>}
                                  </div>
                                  <p className="text-sm text-muted-foreground">{track.subtitle}</p>
                                  <p className="text-xs text-muted-foreground mt-1">{track.description}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right text-sm">
                                  <div className="text-muted-foreground">
                                    {track.totalLessons} lessons + {track.bonusContent} bonus
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    ~{track.estimatedDuration}
                                  </div>
                                </div>
                                {isTrackOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                              </div>
                            </div>
                          </div>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <div className="px-4 pb-4">
                            <div className="pl-14 space-y-3">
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
                                              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
                                                {region.id.charAt(0).toUpperCase()}
                                              </div>
                                              <div>
                                                <h4 className="font-semibold text-base">{region.title}</h4>
                                                <p className="text-xs text-muted-foreground">{region.description}</p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                              <div className="text-right text-xs text-muted-foreground">
                                                <div>{region.totalLessons} lessons + {region.bonusLessons} bonus</div>
                                              </div>
                                              {isRegionOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                            </div>
                                          </div>
                                        </div>
                                      </CollapsibleTrigger>

                                      <CollapsibleContent>
                                        <div className="px-3 pb-3">
                                          <div className="ml-9 space-y-2">
                                            {region.lessons.length > 0 ? (
                                              region.lessons.slice(0, 5).map((lesson) => (
                                                <div 
                                                  key={lesson.id}
                                                  className={`flex items-center justify-between p-2 rounded-lg border ${
                                                    lesson.isBonus ? 'border-amber-200 bg-amber-50/50' : 'bg-white'
                                                  }`}
                                                >
                                                  <div className="flex items-center gap-3">
                                                    <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                                                      {getTypeIcon(lesson.type)}
                                                    </div>
                                                    <div>
                                                      <div className="flex items-center gap-2">
                                                        <p className="font-medium text-sm">{lesson.title}</p>
                                                        {lesson.isBonus && (
                                                          <div className="flex items-center gap-1">
                                                            <Gift className="h-3 w-3 text-amber-500" />
                                                            <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                                                              Bonus
                                                            </Badge>
                                                          </div>
                                                        )}
                                                        {lesson.isPreview && (
                                                          <Badge variant="outline" className="text-xs">
                                                            Preview
                                                          </Badge>
                                                        )}
                                                      </div>
                                                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                        <span className="capitalize">{lesson.type}</span>
                                                        <span>•</span>
                                                        <span>{lesson.duration}</span>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  {lesson.isPreview ? (
                                                    <PlayCircle className="h-4 w-4 text-primary" />
                                                  ) : (
                                                    <Lock className="h-4 w-4 text-muted-foreground" />
                                                  )}
                                                </div>
                                              ))
                                            ) : (
                                              <div className="text-center py-4 text-muted-foreground">
                                                <Lock className="h-6 w-6 mx-auto mb-2" />
                                                <p className="text-sm">Content available after enrollment</p>
                                              </div>
                                            )}
                                            
                                            {region.lessons.length > 5 && (
                                              <div className="text-center py-2">
                                                <span className="text-sm text-muted-foreground">
                                                  +{region.lessons.length - 5} more lessons
                                                </span>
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
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* What You'll Learn */}
          <Card>
            <CardHeader>
              <CardTitle>What You'll Learn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {courseData.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Instructor */}
          <Card>
            <CardHeader>
              <CardTitle>Your Instructor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg bg-primary/10 text-primary">
                    {courseData.instructor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{courseData.instructor.name}</h3>
                  <p className="text-muted-foreground">{courseData.instructor.title}</p>
                  <p className="text-muted-foreground text-sm">{courseData.instructor.institution}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span>{courseData.instructor.rating} rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{courseData.instructor.students.toLocaleString()} students</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      <span>{courseData.instructor.experience} experience</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enrollment Sidebar */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Dynamic Pricing Display */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-3xl font-bold text-primary">
                      ₹{getCurrentPricing().discountedPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      ₹{getCurrentPricing().originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <Badge className="bg-success/10 text-success border-success/20">
                    Save ₹{(getCurrentPricing().originalPrice - getCurrentPricing().discountedPrice).toLocaleString('en-IN')} 
                    ({Math.round(((getCurrentPricing().originalPrice - getCurrentPricing().discountedPrice) / getCurrentPricing().originalPrice) * 100)}% OFF)
                  </Badge>
                </div>

                <Separator />

                {/* Payment Options */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Payment Options</h4>
                  
                  <div className="space-y-2">
                    <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${selectedPlan === "full" ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}>
                      <input 
                        type="radio" 
                        name="payment-plan" 
                        value="full"
                        checked={selectedPlan === "full"}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                        className="text-primary"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Pay in Full</span>
                          <Badge variant="outline" className="text-xs">Best Value</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          One-time payment of ₹{getCurrentPricing().discountedPrice.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </label>

                    <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${selectedPlan === "installment" ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}>
                      <input 
                        type="radio" 
                        name="payment-plan" 
                        value="installment"
                        checked={selectedPlan === "installment"}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                        className="text-primary"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Pay in Installments</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          First: ₹{getCurrentPricing().installmentOption.firstPayment.toLocaleString('en-IN')}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Second: ₹{getCurrentPricing().installmentOption.secondPayment.toLocaleString('en-IN')} (after 30 days)
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Course Features */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Download className="h-4 w-4 text-primary" />
                    <span>Lifetime access</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-primary" />
                    <span>Access on mobile and desktop</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="h-4 w-4 text-primary" />
                    <span>Certificate of completion</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    <span>Expert mentorship support</span>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleEnrollment}
                >
                  Enroll Now - ₹{selectedPlan === "full" ? getCurrentPricing().discountedPrice.toLocaleString('en-IN') : getCurrentPricing().installmentOption.firstPayment.toLocaleString('en-IN')}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Secure payment powered by Razorpay
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
