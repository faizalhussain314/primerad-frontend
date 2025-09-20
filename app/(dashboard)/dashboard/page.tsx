"use client"
import Image from "next/image";
import { 
  BookOpen, 
  GraduationCap, 
  Clock, 
  TrendingUp, 
  Play, 
  Star, 
  Calendar,
  MessageSquare,
  Users,
  FileText,
  Download,
  Video,
  Eye,
  ArrowRight,
  Heart,
  Reply,
  Award
} from "lucide-react";
// import Layout from "@/components/Layout/Layout";
import StatsCard from "@/components/Dashboard/StatsCard";
import FellowshipCard from "@/components/Dashboard/FellowshipCard";
import RecentActivity from "@/components/Dashboard/RecentActivity";
import ProgressChart from "@/components/Dashboard/ProgressChart";
import QuickActions from "@/components/Dashboard/QuickActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import heroMedical from "@/assets/hero-medical.jpg";
import fellowshipMRI from "@/assets/fellowship-mri.jpg";
import fellowshipSpine from "@/assets/fellowship-spine.jpg";
import HeroBanner from "@/components/Dashboard/HeroBanner";

// Add this import - you'll need to add this image to your assets
import newCoursePromo from "@/assets/hero-medical.jpg";

export default function Dashboard() {


  // User's enrolled courses (1-2 courses)
  const myCourses = [
    {
      title: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
      description: "",
      image: fellowshipMRI,
      duration: "9 months",
      enrolled: 1247,
      modules: 5,
      progress: 78,
      isEnrolled: true,
      status: "in-progress" as const,
      rating: 4.8,
      nextModule: "Knee Pathology Advanced Cases",
      lastAccessed: "2 hours ago"
    },
    {
      title: "PrimeRad Spine Imaging Fellowship | Batch 1", 
      description: "",
      image: fellowshipSpine,
      duration: "6 months",
      enrolled: 892,
      modules: 4,
      progress: 23,
      isEnrolled: true,
      status: "in-progress" as const,
      rating: 4.9,
      nextModule: "Cervical Spine Trauma",
      lastAccessed: "1 day ago"
    },
     {
      title: "PrimeRad Spine Imaging Fellowship | Batch 2", 
      description: "",
      image: fellowshipSpine,
      duration: "6 months",
      enrolled: 892,
      modules: 4,
      progress: 23,
      isEnrolled: true,
      status: "in-progress" as const,
      rating: 4.9,
      nextModule: "Cervical Spine Trauma",
      lastAccessed: "1 day ago"
    }
  ];

  // Add these missing variables
  const hasEnrolledCourses = myCourses.length > 0;
  const isFreeTier = false; // Set to true if you want to test advertisement banner

  // Add these missing handler functions
  const handlePrimaryAction = () => {
    if (isFreeTier) {
      // For free users - navigate to enrollment
      console.log("Navigate to enrollment page");
      // window.location.href = '/fellowship';
    } else {
      // For enrolled users - resume learning
      console.log("Resume learning - navigate to current course");
      // window.location.href = '/courses';
    }
  };

  const handleSecondaryAction = () => {
    if (isFreeTier) {
      // Navigate to free preview
      console.log("Navigate to free preview");
      // window.location.href = '/free-preview';
    } else {
      // Explore resources
      console.log("Explore resources");
      // window.location.href = '/resources';
    }
  };

  // Forum discussions
  const forumPosts = [
    {
      id: 1,
      title: "Challenging case: T2 hyperintense lesion in posterior horn of medial meniscus",
      author: "Dr. Sarah Chen",
      authorType: "Student",
      replies: 12,
      likes: 24,
      timeAgo: "3 hours ago",
      hasAnswerFromFaculty: true,
      category: "MSK MRI"
    },
    {
      id: 2,
      title: "Best approach for evaluating rotator cuff tears in elderly patients?",
      author: "Dr. Michael Rodriguez",
      authorType: "Student", 
      replies: 8,
      likes: 15,
      timeAgo: "6 hours ago",
      hasAnswerFromFaculty: true,
      category: "Shoulder Imaging"
    },
    {
      id: 3,
      title: "Protocol optimization for 3T MRI shoulder arthrography",
      author: "Prof. David Thompson",
      authorType: "Faculty",
      replies: 15,
      likes: 45,
      timeAgo: "1 day ago",
      hasAnswerFromFaculty: false,
      category: "Technical"
    }
  ];

  // Hub resources from admin
  const hubResources = [
    {
      id: 1,
      title: "Updated MSK MRI Protocols 2024",
      description: "Latest protocols and guidelines for musculoskeletal MRI imaging",
      type: "PDF Document",
      downloads: 1245,
      uploadedBy: "Admin",
      timeAgo: "2 days ago",
      size: "2.4 MB"
    },
    {
      id: 2,
      title: "Spine Imaging Quick Reference Guide",
      description: "Comprehensive quick reference for spine imaging interpretation",
      type: "PDF Document", 
      downloads: 892,
      uploadedBy: "Admin",
      timeAgo: "1 week ago",
      size: "1.8 MB"
    },
    {
      id: 3,
      title: "Case Collection: Rare MSK Pathologies",
      description: "Curated collection of rare musculoskeletal pathology cases",
      type: "Case Studies",
      downloads: 567,
      uploadedBy: "Admin",
      timeAgo: "2 weeks ago",
      size: "45 MB"
    }
  ];

  // Free resources
  const freeResources = [
    {
      id: 1,
      title: "Introduction to Knee MRI Anatomy",
      description: "Free comprehensive video  on knee MRI anatomy and normal variants",
      type: "Video ",
      duration: "45 mins",
      views: 12500,
      rating: 4.8,
      thumbnail: fellowshipMRI
    },
    {
      id: 2,
      title: "DICOM Case: Meniscal Tear Analysis",
      description: "Interactive DICOM case study with step-by-step analysis",
      type: "DICOM Case",
      duration: "30 mins",
      views: 8900,
      rating: 4.7,
      thumbnail: fellowshipMRI
    },
    {
      id: 3,
      title: "Shoulder Impingement Syndrome Cases",
      description: "Collection of shoulder impingement cases with detailed explanations",
      type: "Case Series", 
      duration: "60 mins",
      views: 15200,
      rating: 4.9,
      thumbnail: fellowshipSpine
    }
  ];








  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Section */}
      <HeroBanner
        type={isFreeTier ? "advertisement" : "welcome"}
        backgroundImage={isFreeTier ? newCoursePromo : heroMedical}
        userName="Dr. Bhagyasri"
        progress={!isFreeTier ? {
          current: 78,
          total: 100,
          percentage: 78
        } : undefined}
        weekInfo={!isFreeTier ? {
          current: 12,
          total: 36
        } : undefined}
        advertisement={isFreeTier ? {
          title: "New Course Launch!",
          subtitle: "Advanced Cardiac MRI Fellowship",
          description: "Master cardiac MRI interpretation with our comprehensive fellowship program. Join over 2,500+ radiologists advancing their careers.",
          ctaText: "Enroll Now - 30% Off",
          ctaSecondaryText: "View Free Preview",
          badge: "Just Launched",
          features: [
            "100+ Hours of Expert Content",
            "Real Patient Cases",
            "Certificate of Completion",
            "Live Q&A Sessions"
          ],
          price: {
            original: "999",
            discounted: "699",
            currency: "$"
          }
        } : undefined}
        onPrimaryAction={handlePrimaryAction}
        onSecondaryAction={handleSecondaryAction}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatsCard
          title="Enrolled Programs"
          value={myCourses.length}
          icon={BookOpen}
          trend={{ value: 0, label: "Program active" }}
          gradient="from-blue-500 to-blue-600"
        />
        <StatsCard
          title="Avg. Progress"
          value={`${Math.round(myCourses.reduce((acc, course) => acc + course.progress, 0) / myCourses.length)}%`}
          icon={TrendingUp}
          trend={{ value: 5, label: "this week" }}
          gradient="from-emerald-500 to-emerald-600"
        />
        <StatsCard
          title="Study Hours"
          value="124"
          icon={Clock}
          trend={{ value: 15, label: "this week" }}
          gradient="from-purple-500 to-purple-600"
        />
        <StatsCard
          title="Forum Posts"
          value="18"
          icon={MessageSquare}
          trend={{ value: 25, label: "this month" }}
          gradient="from-amber-500 to-amber-600"
        />
      </div>

      {/* My Courses Section */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1 sm:space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">My Enrollments</h2>
            <p className="text-sm sm:text-lg text-muted-foreground">
              Continue your learning journey with your enrolled Programs
            </p>
          </div>
           <Button variant="outline" className="self-start sm:self-auto">
             View all enrolled programs
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {myCourses.map((course, index) => (
            <FellowshipCard key={index} {...course}  />
          ))}
        </div> 
      </section>

      {/* Forum Section */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1 sm:space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
              <MessageSquare className="h-8 w-8 text-primary" />
              Forum Discussions
            </h2>
            <p className="text-sm sm:text-lg text-muted-foreground">
              Join the conversation with fellow radiologists and faculty
            </p>
          </div>
          <Button variant="outline" className="self-start sm:self-auto">
            View All Discussions
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {forumPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <Badge variant={post.category === "Technical" ? "secondary" : "outline"} className="text-xs">
                      {post.category}
                    </Badge>
                    {post.hasAnswerFromFaculty && (
                      <Badge className="bg-success/10 text-success border-success/20 text-xs">
                        Faculty Answered
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {post.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-muted-foreground truncate">
                        {post.author} • {post.timeAgo}
                      </p>
                      <Badge variant={post.authorType === "Faculty" ? "default" : "secondary"} className="text-xs mt-1">
                        {post.authorType}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Reply className="h-4 w-4" />
                      <span>{post.replies}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{post.likes}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Hub Resources Section */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1 sm:space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
              <Users className="h-8 w-8 text-accent" />
              The Hub
            </h2>
            <p className="text-sm sm:text-lg text-muted-foreground">
              Free resources and documents shared by our team
            </p>
          </div>
          <Button variant="outline" className="self-start sm:self-auto">
            Browse All Resources
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {hubResources.map((resource) => (
            <Card key={resource.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {resource.type}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      {resource.size}
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {resource.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Download className="h-4 w-4" />
                      <span>{resource.downloads.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {resource.timeAgo}
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Free Resources Section */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1 sm:space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
              <FileText className="h-8 w-8 text-success" />
              Free Resources
            </h2>
            <p className="text-sm sm:text-lg text-muted-foreground">
              Free videos and DICOM cases to enhance your learning
            </p>
          </div>
          <Button variant="outline" className="self-start sm:self-auto">
            Explore All Free Content
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {freeResources.map((resource) => (
            <Card key={resource.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden">
              <div className="relative h-40">
                <Image 
                  src={resource?.thumbnail} 
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute top-2 left-2">
                  <Badge className="bg-black/60 text-white border-none">
                    {resource.type}
                  </Badge>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-xs">
                  {resource.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {resource.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Eye className="h-4 w-4" />
                      <span>{resource.views.toLocaleString()} views</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{resource.rating}</span>
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full">
                    <Video className="mr-2 h-4 w-4" />
                    Start Learning
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom Grid - Recent Activity and Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
        <div className="xl:col-span-2">
          <RecentActivity />
        </div>
        <div className="space-y-6 sm:space-y-8">
          <ProgressChart />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
