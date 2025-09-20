'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Eye, 
  FileText, 
  Calendar,
  Search,
  Filter,
  Download,
  Share,
  TrendingUp,
  Clock,
  User
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function HubPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const hubResources = [
    {
      id: 1,
      title: "Updated MSK MRI Protocols 2024",
      description: "Latest protocols and guidelines for musculoskeletal MRI imaging with updated sequences and parameters",
      type: "PDF Document",
      views: 1245,
      downloads: 892,
      uploadedBy: "Admin",
      timeAgo: "2 days ago",
      uploadDate: "2024-03-13",
      size: "2.4 MB",
      url: "https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf",
      category: "pdf",
      tags: ["protocols", "msk", "mri"]
    },
    {
      id: 2,
      title: "Spine Imaging Quick Reference Guide",
      description: "Comprehensive quick reference for spine imaging interpretation with anatomy and pathology correlation",
      type: "PDF Document",
      views: 892,
      downloads: 654,
      uploadedBy: "Admin",
      timeAgo: "1 week ago",
      uploadDate: "2024-03-08",
      size: "1.8 MB",
      url: "https://raw.githubusercontent.com/mozilla/pdf.js/master/examples/learning/helloworld.pdf",
      category: "pdf",
      tags: ["spine", "reference", "anatomy"]
    },
    {
      id: 3,
      title: "Case Collection: Rare MSK Pathologies",
      description: "Curated collection of rare musculoskeletal pathology cases with detailed imaging findings",
      type: "Case Studies",
      views: 567,
      downloads: 423,
      uploadedBy: "Admin",
      timeAgo: "2 weeks ago",
      uploadDate: "2024-02-28",
      size: "45 MB",
      url: "https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf",
      category: "cases",
      tags: ["cases", "pathology", "rare"]
    },
    {
      id: 4,
      title: "Technical Imaging Parameters Guide",
      description: "Complete technical specification guide for MRI sequence optimization and parameter selection",
      type: "Technical Guide",
      views: 2341,
      downloads: 1876,
      uploadedBy: "Admin",
      timeAgo: "1 month ago",
      uploadDate: "2024-02-15",
      size: "3.1 MB",
      url: "https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf",
      category: "technical",
      tags: ["technical", "parameters", "optimization"]
    },
    {
      id: 5,
      title: "Cardiac MRI Reporting Templates",
      description: "Standardized reporting templates for cardiac MRI studies with structured findings format",
      type: "Templates",
      views: 1876,
      downloads: 1234,
      uploadedBy: "Admin",
      timeAgo: "3 weeks ago",
      uploadDate: "2024-02-22",
      size: "1.5 MB",
      url: "https://www.tutorialspoint.com/javascript/javascript_tutorial.pdf",
      category: "templates",
      tags: ["cardiac", "templates", "reporting"]
    },
    {
      id: 6,
      title: "DICOM Viewer Setup Instructions",
      description: "Step-by-step guide for setting up and configuring DICOM viewers for educational purposes",
      type: "Setup Guide",
      views: 1456,
      downloads: 987,
      uploadedBy: "Admin",
      timeAgo: "1 week ago",
      uploadDate: "2024-03-07",
      size: "2.8 MB",
      url: "https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf",
      category: "technical",
      tags: ["dicom", "setup", "instructions"]
    }
  ];

  // Filter and sort resources
  const filteredResources = hubResources
    .filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = filterType === 'all' || resource.category === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.views - a.views;
        case 'downloads':
          return b.downloads - a.downloads;
        case 'recent':
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
        case 'size':
          return parseFloat(a.size) - parseFloat(b.size);
        default:
          return 0;
      }
    });

  const handleViewDocument = (url: string, title: string) => {

     const params = new URLSearchParams({
    url: url,
    title: title
  });
  
  router.push(`/pdf-viewer?${params.toString()}`);


    // Navigate to full page PDF viewer
    // router.push(`/pdf-viewer?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`);
  };

  const handleDownload = (resourceId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Download resource ${resourceId}`);
    // Implement download logic
  };

  const handleShare = (resourceId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Share resource ${resourceId}`);
    // Implement share logic
  };

  // Calculate statistics
  const totalViews = hubResources.reduce((acc, resource) => acc + resource.views, 0);
  const totalDownloads = hubResources.reduce((acc, resource) => acc + resource.downloads, 0);

  return (
    <div className="space-y-6 sm:space-y-8 mt-5">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <Users className="h-16 w-16 text-accent mb-4" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground">The Hub</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Access free resources, documents, and materials shared by our team and community
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {hubResources.length}
            </div>
            <div className="text-sm text-muted-foreground">Total Resources</div>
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
            <div className="text-3xl font-bold text-primary mb-2">
              {totalDownloads.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Downloads</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {hubResources.filter(r => r.uploadDate >= '2024-03-01').length}
            </div>
            <div className="text-sm text-muted-foreground">This Month</div>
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
                placeholder="Search hub resources..." 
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
                <SelectItem value="pdf">PDF Documents</SelectItem>
                <SelectItem value="cases">Case Studies</SelectItem>
                <SelectItem value="technical">Technical Guides</SelectItem>
                <SelectItem value="templates">Templates</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <TrendingUp className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="downloads">Most Downloaded</SelectItem>
                <SelectItem value="size">Smallest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Filter Results Info */}
          {(searchQuery || filterType !== 'all') && (
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredResources.length} of {hubResources.length} resources
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <Card 
            key={resource.id} 
            className="hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => handleViewDocument(resource.url, resource.title)}
          >
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Header with type and size */}
                <div className="flex items-start justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {resource.type}
                  </Badge>
                  <div className="text-xs text-muted-foreground font-medium">
                    {resource.size}
                  </div>
                </div>
                
                {/* Title and description */}
                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {resource.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {resource.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Eye className="h-4 w-4" />
                      <span>{resource.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Download className="h-4 w-4" />
                      <span>{resource.downloads.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Upload info */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{resource.uploadedBy}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{resource.timeAgo}</span>
                  </div>
                </div>
                
                {/* Action buttons */}
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDocument(resource.url, resource.title);
                    }}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={(e) => handleDownload(resource.id, e)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={(e) => handleShare(resource.id, e)}
                  >
                    <Share className="h-4 w-4" />
                  </Button>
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
              setSortBy('recent');
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Resource Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Resource Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">PDF Documents</div>
              <div className="text-sm text-muted-foreground">
                {hubResources.filter(r => r.category === 'pdf').length} files
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Case Studies</div>
              <div className="text-sm text-muted-foreground">
                {hubResources.filter(r => r.category === 'cases').length} cases
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Technical</div>
              <div className="text-sm text-muted-foreground">
                {hubResources.filter(r => r.category === 'technical').length} guides
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Templates</div>
              <div className="text-sm text-muted-foreground">
                {hubResources.filter(r => r.category === 'templates').length} templates
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Eye className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="font-medium">Total Views</div>
              <div className="text-sm text-muted-foreground">
                {totalViews.toLocaleString()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {hubResources
              .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
              .slice(0, 3)
              .map((resource) => (
                <div key={resource.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-sm">{resource.title}</div>
                      <div className="text-xs text-muted-foreground">
                        Uploaded {resource.timeAgo} by {resource.uploadedBy}
                      </div>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleViewDocument(resource.url, resource.title)}
                  >
                    View
                  </Button>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
