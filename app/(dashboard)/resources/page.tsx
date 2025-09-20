'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  FileText, 
  Video, 
  Download, 
  Eye, 
  Star, 
  Play,
  Search,
  Filter,
  BookOpen,
  Clock,
  Users,
  TrendingUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import fellowshipMRI from "@/assets/fellowship-mri.jpg";
import fellowshipSpine from "@/assets/fellowship-spine.jpg";

export default function ResourcesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const freeResources = [
    {
      id: 3,
      title: "Introduction to Knee MRI Anatomy",
      description: "Free comprehensive video course on knee MRI anatomy and normal variants with detailed explanations",
      type: "Video Course",
      duration: "45 mins",
      views: 12500,
      rating: 4.8,
      thumbnail: fellowshipMRI,
      downloadUrl: "#",
      category: "video",
      difficulty: "Beginner",
      publishedDate: "2024-01-15",
      instructor: "Dr. Sarah Martinez"
    },
    {
      id: 2,
      title: "DICOM Case: Meniscal Tear Analysis",
      description: "Interactive DICOM case study with step-by-step analysis and expert interpretation",
      type: "DICOM Case",
      duration: "30 mins",
      views: 8900,
      rating: 4.7,
      thumbnail: fellowshipMRI,
      downloadUrl: "#",
      category: "case",
      difficulty: "Intermediate",
      publishedDate: "2024-02-10",
      instructor: "Prof. Michael Chen"
    },
    {
      id: 1,
      title: "Shoulder Impingement Syndrome Cases",
      description: "Collection of shoulder impingement cases with detailed explanations and diagnostic tips",
      type: "Case Series",
      duration: "60 mins",
      views: 15200,
      rating: 4.9,
      thumbnail: fellowshipSpine,
      downloadUrl: "#",
      category: "case",
      difficulty: "Advanced",
      publishedDate: "2024-01-28",
      instructor: "Dr. Jennifer Liu"
    },
    {
      id: 4,
      title: "MSK MRI Protocols Guide",
      description: "Complete guide to musculoskeletal MRI imaging protocols with technical specifications",
      type: "PDF Document",
      duration: "15 min read",
      views: 9800,
      rating: 4.6,
      thumbnail: fellowshipMRI,
      downloadUrl: "#",
      category: "pdf",
      difficulty: "Intermediate",
      publishedDate: "2024-03-05",
      instructor: "Dr. Sarah Martinez"
    },
    {
      id: 5,
      title: "Spine MRI Interpretation Basics",
      description: "Fundamental concepts of spine MRI interpretation with common pathology examples",
      type: "Video Course",
      duration: "52 mins",
      views: 11200,
      rating: 4.8,
      thumbnail: fellowshipSpine,
      downloadUrl: "#",
      category: "video",
      difficulty: "Beginner",
      publishedDate: "2024-02-20",
      instructor: "Prof. Michael Chen"
    },
    {
      id: 6,
      title: "Advanced Cardiac MRI Cases",
      description: "Complex cardiac MRI cases with detailed pathophysiology and imaging findings",
      type: "Case Series",
      duration: "75 mins",
      views: 7600,
      rating: 4.7,
      thumbnail: fellowshipMRI,
      downloadUrl: "#",
      category: "case",
      difficulty: "Advanced",
      publishedDate: "2024-03-12",
      instructor: "Dr. Jennifer Liu"
    }
  ];

  // Filter and sort resources
  const filteredResources = freeResources
    .filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || resource.category === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.views - a.views;
        case 'rating':
          return b.rating - a.rating;
        case 'recent':
          return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration);
        default:
          return 0;
      }
    });

  const handleResourceClick = (resourceId: number) => {
    router.push(`/resources/${resourceId}`);
  };

  const handleDownload = (resourceId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Download resource ${resourceId}`);
    // Implement download logic
  };

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'video course':
        return <Video className="h-4 w-4" />;
      case 'pdf document':
        return <FileText className="h-4 w-4" />;
      case 'dicom case':
      case 'case series':
        return <BookOpen className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate statistics
  const totalViews = freeResources.reduce((acc, resource) => acc + resource.views, 0);
  const averageRating = freeResources.reduce((acc, resource) => acc + resource.rating, 0) / freeResources.length;

  return (
    <div className="space-y-6 sm:space-y-8 mt-5">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Free Resources</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Access our collection of free educational content including videos, cases, and guides to enhance your radiology knowledge
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {freeResources.length}
            </div>
            <div className="text-sm text-muted-foreground">Free Resources</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {totalViews.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Total Views</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2 flex items-center justify-center gap-1">
              <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              {averageRating.toFixed(1)}
            </div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search free resources..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="video">Video Courses</SelectItem>
                <SelectItem value="case">Cases & Studies</SelectItem>
                <SelectItem value="pdf">PDF Documents</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <TrendingUp className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="duration">Shortest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Filter Results Info */}
          {(searchQuery || filterType !== 'all') && (
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredResources.length} of {freeResources.length} resources
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <Card 
            key={resource.id} 
            className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => handleResourceClick(resource.id)}
          >
            <div className="relative h-48">
              <Image 
                src={resource.thumbnail} 
                alt={resource.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              
              {/* Resource Type Badge */}
              <div className="absolute top-4 left-4">
                <Badge className="bg-black/60 text-white border-none flex items-center gap-1">
                  {getTypeIcon(resource.type)}
                  {resource.type}
                </Badge>
              </div>
              
              {/* Duration Badge */}
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {resource.duration}
              </div>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Difficulty Badge */}
              <div className="absolute top-4 right-4">
                <Badge className={`${getDifficultyColor(resource.difficulty)} border-none`}>
                  {resource.difficulty}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {resource.description}
                  </p>
                </div>

                {/* Instructor */}
                <div className="text-sm text-muted-foreground">
                  By {resource.instructor}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    <span>{resource.views.toLocaleString()} views</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{resource.rating}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleResourceClick(resource.id);
                    }}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Start Learning
                  </Button>
                  {resource.category === 'pdf' && (
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={(e) => handleDownload(resource.id, e)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results Message */}
      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No resources found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or browse all available resources.
          </p>
          <Button 
            variant="outline"
            onClick={() => {
              setSearchQuery('');
              setFilterType('all');
              setSortBy('popular');
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Popular Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Popular Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Video className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Video Courses</div>
              <div className="text-sm text-muted-foreground">
                {freeResources.filter(r => r.category === 'video').length} resources
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Case Studies</div>
              <div className="text-sm text-muted-foreground">
                {freeResources.filter(r => r.category === 'case').length} resources
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">PDF Guides</div>
              <div className="text-sm text-muted-foreground">
                {freeResources.filter(r => r.category === 'pdf').length} resources
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Community</div>
              <div className="text-sm text-muted-foreground">
                {totalViews.toLocaleString()} total views
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-primary to-accent text-white">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Want More Advanced Content?</h2>
          <p className="text-lg opacity-90 mb-6">
            Explore our comprehensive fellowship programs for in-depth learning and expert mentorship.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => router.push('/fellowship')}
          >
            <BookOpen className="mr-2 h-5 w-5" />
            View Fellowship Programs
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
