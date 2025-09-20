'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import ImageWithFallback from '@/components/ui/ImageWithFallback'; // Import our custom component
import { 
  BookOpen, 
  Clock, 
  Award, 
  Play, 
  Star, 
  Calendar,
  Users,
  CheckCircle,
  ArrowRight,
  Filter,
  Search,
  MoreVertical,
  Download,
  Share,
  BookmarkPlus,
  Gift,
  AlertCircle,
  RefreshCw
} from "lucide-react"; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";
import { useFellowshipStore } from "@/store/fellowship.store";
import { ProgramSkeleton, StatsCardSkeleton } from "@/components/fellowship/program-skeleton";

export default function EnrolledProgramsPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  // Fellowship store
  const {
    programs,
    isLoading,
    error,
    pagination,
    searchQuery,
    filterStatus,
    sortBy,
    fetchPrograms,
    setSearchQuery,
    setFilterStatus,
    setSortBy,
    clearError,
    refreshPrograms
  } = useFellowshipStore();

  const [searchInput, setSearchInput] = useState('');

  // Filter and sort options
  const filterOptions = ["All Programs", "In Progress", "Completed", "Not Started"];
  const sortOptions = ["Recently Accessed", "Progress", "Enrollment Date", "Alphabetical"];

  // Fetch programs on component mount
  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== searchQuery) {
        setSearchQuery(searchInput);
        fetchPrograms({ page: 1 });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, searchQuery, setSearchQuery, fetchPrograms]);

  // Handle filter changes
  const handleFilterChange = useCallback((status: string) => {
    setFilterStatus(status);
    fetchPrograms({ page: 1 });
  }, [setFilterStatus, fetchPrograms]);

  const handleSortChange = useCallback((sort: string) => {
    setSortBy(sort);
    fetchPrograms({ page: 1 });
  }, [setSortBy, fetchPrograms]);

  // Calculate progress for a program
  const calculateProgress = (program: any) => {
    const daysSinceEnrollment = Math.floor(
      (new Date().getTime() - new Date(program.enrolledDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    return Math.min(Math.floor((daysSinceEnrollment / 180) * 100), 100);
  };

  // Get program status based on progress
  const getProgramStatus = (program: any) => {
    const progress = calculateProgress(program);
    if (progress >= 100) return 'completed';
    if (progress > 0) return 'in-progress';
    return 'not-started';
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success/10 text-success border-success/20">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-primary/10 text-primary border-primary/20">In Progress</Badge>;
      case "not-started":
        return <Badge className="bg-muted/10 text-muted-foreground border-muted/20">Not Started</Badge>;
      default:
        return null;
    }
  };

  // Calculate stats from programs
  const stats = {
    totalPrograms: programs.length,
    completedPrograms: programs.filter(p => getProgramStatus(p) === 'completed').length,
    totalStudyHours: programs.length * 45,
    certificates: programs.filter(p => getProgramStatus(p) === 'completed').length,
  };

  const handleViewCertificates = () => {
    router.push('/certificates');
  };

  const handleContinueCourse = (programId: number) => {
    router.push(`/fellowship/${programId}`);
  };

  const handleDownloadCertificate = (programId: number) => {
    toast({
      title: "Certificate Download",
      description: "Your certificate is being prepared for download.",
    });
  };

  const handleBrowsePrograms = () => {
    router.push('/fellowship');
  };

  const handleRetry = () => {
    clearError();
    fetchPrograms();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Enhanced image URL function with better error handling
  const getImageUrl = (imageName: string) => {
    if (!imageName) return '/placeholder-course.jpg';
    
    // If it's already a full URL, clean and return it
    if (imageName.startsWith('http')) {
      // Remove double slashes except after protocol
      return imageName.replace(/([^:]\/)\/+/g, '$1');
    }
    
    // Construct URL with proper error handling
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://primerad-backend-77856193263.europe-west1.run.app';
    const cleanBaseUrl = baseUrl.replace(/\/+$/, ''); // Remove trailing slashes
    return `${cleanBaseUrl}/uploads/programs/${imageName}`;
  };

  // Generate unique key for each program enrollment
  const generateUniqueKey = (program: any, index: number) => {
    return `program-${program.programId}-batch-${program.batchId}-enrolled-${program.enrolledDate}-index-${index}`;
  };

  // Handle image loading errors
  const handleImageError = (programTitle: string) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Failed to load image for: ${programTitle}`);
    }
  };

  const handleImageLoad = (programTitle: string) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Successfully loaded image for: ${programTitle}`);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 mt-5">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Enrolled Programs</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Track your learning progress and continue your radiology journey
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="flex items-center gap-2" onClick={handleBrowsePrograms}>
            <BookmarkPlus className="h-4 w-4" />
            Browse More Programs
          </Button>
          
          <Button 
            className="flex items-center gap-2"
            onClick={handleViewCertificates}
          >
            <Award className="h-4 w-4" />
            View Certificates
          </Button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={handleRetry}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {isLoading ? (
          <>
            <StatsCardSkeleton key="stats-skeleton-0" />
            <StatsCardSkeleton key="stats-skeleton-1" />
            <StatsCardSkeleton key="stats-skeleton-2" />
            <StatsCardSkeleton key="stats-skeleton-3" />
          </>
        ) : (
          <>
            <Card key="stats-card-total">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-500/10 p-3 rounded-xl">
                    <BookOpen className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.totalPrograms}</p>
                    <p className="text-sm text-muted-foreground">Enrolled Programs</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card key="stats-card-completed">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500/10 p-3 rounded-xl">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.completedPrograms}</p>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card key="stats-card-hours">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-500/10 p-3 rounded-xl">
                    <Clock className="h-6 w-6 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.totalStudyHours}</p>
                    <p className="text-sm text-muted-foreground">Study Hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card key="stats-card-certificates">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-500/10 p-3 rounded-xl">
                    <Award className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.certificates}</p>
                    <p className="text-sm text-muted-foreground">Certificates</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Bonus Content Banner */}
      {!isLoading && programs.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/50">
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-between md:flex-row md:justify-between gap-5">
              <div className="flex justify-between items-center gap-5">
                <Gift className="h-12 w-12 text-amber-500" />
                <div>
                  <h3 className="font-semibold text-black mb-1">Bonus Content Available</h3>
                  <p className="text-sm text-muted-foreground">
                    Special bonus materials are available for your enrolled programs
                  </p>
                </div>
              </div>
              <Button className="bg-amber-500 hover:bg-amber-600">
                <Play className="mr-2 h-4 w-4" />
                Access Bonus Content
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search Programs..." 
                className="pl-10"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <Select value={filterStatus} onValueChange={handleFilterChange} disabled={isLoading}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.map((option, index) => (
                  <SelectItem key={`filter-option-${option}-${index}`} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={handleSortChange} disabled={isLoading}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option, index) => (
                  <SelectItem key={`sort-option-${option}-${index}`} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Programs Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <ProgramSkeleton key={`program-skeleton-${index}`} />
          ))
        ) : programs.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Programs Found</h3>
            <p className="text-muted-foreground text-center mb-6">
              {searchQuery || filterStatus !== 'All Programs'
                ? "Try adjusting your search or filters"
                : "You haven't enrolled in any programs yet"
              }
            </p>
            <Button onClick={handleBrowsePrograms}>
              <BookmarkPlus className="h-4 w-4 mr-2" />
              Browse Programs
            </Button>
          </div>
        ) : (
          programs.map((program, index) => {
            const progress = calculateProgress(program);
            const status = getProgramStatus(program);
            const completedModules = Math.floor((progress / 100) * program.moduleCount);
            const uniqueKey = generateUniqueKey(program, index);

            return (
              <Card key={uniqueKey} className="overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative h-48">
                  <ImageWithFallback 
                    src={getImageUrl(program.programImage)} 
                    alt={program.programTitle}
                    fill
                    className="object-cover"
                    priority={index < 3} // Prioritize first 3 images
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    fallbackSrc="/placeholder-course.jpg"
                    onLoad={() => handleImageLoad(program.programTitle)}
                    onError={() => handleImageError(program.programTitle)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {getStatusBadge(status)}
                    <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded text-xs">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      4.8
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="bg-black/50 backdrop-blur-sm text-white hover:bg-black/70">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem key={`share-${uniqueKey}`}>
                          <Share className="h-4 w-4 mr-2" />
                          Share Course
                        </DropdownMenuItem>
                        <DropdownMenuItem key={`bookmark-${uniqueKey}`}>
                          <BookmarkPlus className="h-4 w-4 mr-2" />
                          Add to Favorites
                        </DropdownMenuItem>
                        {status === 'completed' && (
                          <DropdownMenuItem key={`download-${uniqueKey}`} onClick={() => handleDownloadCertificate(program.programId)}>
                            <Download className="h-4 w-4 mr-2" />
                            Download Certificate
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">
                      {program.programTitle}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {program.batchName} • {formatDate(program.batchStart)} - {formatDate(program.batchEnd)}
                    </p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {program.programDescription}
                    </p>

                    {/* Progress Section */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm text-muted-foreground">
                          {completedModules}/{program.moduleCount} modules
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <div className="text-right">
                        <span className="text-sm font-semibold text-primary">{progress}%</span>
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{program.programDuration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{program.batchName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{program.moduleCount} modules</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Enrolled {formatDate(program.enrolledDate)}</span>
                      </div>
                    </div>

                    {/* Batch Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-blue-700">
                        <Calendar className="h-4 w-4" />
                        <span className="font-medium text-sm">Batch Details</span>
                      </div>
                      <p className="text-sm text-blue-600 mt-1">
                        {program.batchName}: {formatDate(program.batchStart)} - {formatDate(program.batchEnd)}
                      </p>
                    </div>

                    {/* Status Section */}
                    {status === "completed" ? (
                      <div className="bg-success/10 border border-success/20 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-success">
                          <CheckCircle className="h-5 w-5" />
                          <span className="font-medium">Program Completed!</span>
                        </div>
                        <p className="text-sm text-success/80 mt-1">
                          Congratulations on completing this program
                        </p>
                      </div>
                    ) : (
                      <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-primary">Continue Learning</p>
                            <p className="text-sm text-primary/80">
                              Module {completedModules + 1} of {program.moduleCount}
                            </p>
                          </div>
                          <Play className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      {status === "completed" ? (
                        <>
                          <Button variant="outline" className="flex-1">
                            Review Program
                          </Button>
                          <Button 
                            className="flex-1"
                            onClick={() => handleDownloadCertificate(program.programId)}
                          >
                            <Award className="h-4 w-4 mr-2" />
                            Certificate
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button 
                            className="flex-1"
                            onClick={() => handleContinueCourse(program.programId)}
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Continue Learning
                          </Button>
                          <Button variant="outline" size="icon">
                            <BookmarkPlus className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <Button
            variant="outline"
            onClick={() => fetchPrograms({ page: pagination.page - 1 })}
            disabled={pagination.page <= 1 || isLoading}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() => fetchPrograms({ page: pagination.page + 1 })}
            disabled={pagination.page >= pagination.totalPages || isLoading}
          >
            Next
          </Button>
        </div>
      )}

      {/* Learning Statistics */}
      {!isLoading && programs.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Learning Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Enrollments</span>
                  <span className="font-semibold">{programs.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">In Progress</span>
                  <span className="font-semibold">
                    {programs.filter(p => getProgramStatus(p) === 'in-progress').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Completed</span>
                  <span className="font-semibold">{stats.completedPrograms}</span>
                </div>
                <div className="pt-2">
                  <div className="text-sm text-muted-foreground mb-2">Overall Progress</div>
                  <Progress value={programs.length > 0 ? (stats.completedPrograms / programs.length) * 100 : 0} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{stats.completedPrograms} of {programs.length} completed</span>
                    <span>{Math.round(programs.length > 0 ? (stats.completedPrograms / programs.length) * 100 : 0)}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {programs.slice(0, 3).map((program, index) => {
                  const activityKey = generateUniqueKey(program, index);
                  return (
                    <div key={`recent-activity-${activityKey}`} className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/10 rounded-lg">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{program.programTitle}</p>
                        <p className="text-xs text-muted-foreground">
                          {program.batchName} • Enrolled {formatDate(program.enrolledDate)}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {program.programShortname}
                      </Badge>
                    </div>
                  );
                })}
                {programs.length === 0 && (
                  <p className="text-center text-muted-foreground text-sm py-4">
                    No recent activity
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
