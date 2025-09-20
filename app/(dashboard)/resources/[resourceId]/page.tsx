'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { 
  ArrowLeft, 
  Play, 
  Pause,
  Volume2,
  Maximize,
  Download,
  Eye,
  Star,
  Clock,
  Share,
  BookmarkPlus,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Move
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import fellowshipMRI from "@/assets/fellowship-mri.jpg";
import type { StaticImageData } from 'next/image';

// Define proper types for different resource types
interface BaseResource {
  id: number;
  title: string;
  description: string;
  duration: string;
  views: number;
  rating: number;
  thumbnail: StaticImageData | string; // Updated to handle both types
  author: string;
  publishedDate: string;
  tags: string[];
}

interface VideoResource extends BaseResource {
  type: "video";
  videoUrl: string;
}

interface DicomResource extends BaseResource {
  type: "dicom";
  dicomSeries: {
    totalSlices: number;
    seriesDescription: string;
  };
}

interface PdfResource extends BaseResource {
  type: "pdf";
  pdfPages: number;
}

type Resource = VideoResource | DicomResource | PdfResource;

export default function ResourceViewerPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const resourceId = params.resourceId as string;
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(2700); // 45 minutes in seconds
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Helper function to get image src string
  const getImageSrc = (image: StaticImageData | string): string => {
    return typeof image === 'string' ? image : image.src;
  };

  // Mock resource data with proper typing
  const resourceData: Record<number, Resource> = {
    1: {
      id: 1,
      title: "Introduction to Knee MRI Anatomy",
      description: "Free comprehensive video course on knee MRI anatomy and normal variants. Learn to identify key anatomical structures and understand normal variations that can mimic pathology.",
      type: "video",
      duration: "45 mins",
      views: 12500,
      rating: 4.8,
      thumbnail: fellowshipMRI, // StaticImageData
      author: "Dr. Sarah Martinez",
      publishedDate: "2024-01-15",
      tags: ["Knee", "MRI", "Anatomy", "Basics"],
      videoUrl: "/path/to/video.mp4"
    },
    2: {
      id: 2,
      title: "DICOM Case: Meniscal Tear Analysis",
      description: "Interactive DICOM case study with step-by-step analysis of a complex meniscal tear. Practice your diagnostic skills with this real patient case.",
      type: "dicom",
      duration: "30 mins",
      views: 8900,
      rating: 4.7,
      thumbnail: fellowshipMRI, // StaticImageData
      author: "Prof. Michael Chen",
      publishedDate: "2024-02-01",
      tags: ["DICOM", "Meniscal Tear", "Case Study"],
      dicomSeries: {
        totalSlices: 120,
        seriesDescription: "Knee MRI T2 Sagittal"
      }
    },
    3: {
      id: 3,
      title: "MSK MRI Protocols Guide",
      description: "Complete guide to musculoskeletal MRI imaging protocols. Essential reference for optimizing scan parameters and sequence selection.",
      type: "pdf",
      duration: "15 min read",
      views: 9800,
      rating: 4.6,
      thumbnail: fellowshipMRI, // StaticImageData
      author: "Dr. Jennifer Liu",
      publishedDate: "2024-01-20",
      tags: ["Protocols", "MSK", "Reference", "Technical"],
      pdfPages: 24
    }
  };

  const resource = resourceData[parseInt(resourceId || '1')];

  // Navigation handlers
  const handleBackToResources = () => {
    router.push('/resources');
  };

  const handleDownloadResource = () => {
    toast({
      title: "Download Started",
      description: `Downloading ${resource.title}...`,
    });
    // Implement actual download functionality here
  };

  const handleSaveToLibrary = () => {
    setIsBookmarked(!isBookmarked);
    toast({
      title: isBookmarked ? "Removed from Library" : "Saved to Library",
      description: isBookmarked ? 
        "Resource removed from your library" : 
        "Resource saved to your personal library",
    });
  };

  const handleShareResource = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: resource.title,
          text: resource.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Resource link copied to clipboard",
      });
    }
  };

  const handleRelatedResourceClick = (relatedResourceId: number) => {
    router.push(`/resources/${relatedResourceId}`);
  };

  // Show 404 if resource not found
  if (!resource) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">Resource Not Found</h1>
        <p className="text-muted-foreground mb-6">The resource you're looking for doesn't exist.</p>
        <Button onClick={handleBackToResources}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Resources
        </Button>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Type guards
  const isVideoResource = (resource: Resource): resource is VideoResource => {
    return resource.type === "video";
  };

  const isDicomResource = (resource: Resource): resource is DicomResource => {
    return resource.type === "dicom";
  };

  const isPdfResource = (resource: Resource): resource is PdfResource => {
    return resource.type === "pdf";
  };

  // Video Player Component
  const VideoPlayer = () => (
    <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
      <video 
        className="w-full h-full"
        poster={getImageSrc(resource.thumbnail)} // Use helper function
        onClick={() => setIsPlaying(!isPlaying)}
      >
        <source src="#" type="video/mp4" />
      </video>
      
      {/* Video Controls Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
        <Button
          variant="secondary"
          size="lg"
          className="rounded-full w-16 h-16"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
        </Button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity">
        <div className="space-y-2">
          <Progress value={(currentTime / duration) * 100} className="h-1" />
          <div className="flex items-center justify-between text-white text-sm">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4" />
                <Progress value={100} className="w-20 h-1" />
              </div>
              <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Maximize className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // PDF Viewer Component
  const PDFViewer = () => {
    const pdfResource = resource as PdfResource;
    
    return (
      <div className="bg-gray-100 rounded-lg min-h-[600px]">
        <div className="flex items-center justify-between p-4 border-b bg-white rounded-t-lg">
          <h3 className="font-semibold">{resource.title}</h3>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm px-2">100%</span>
            <Button variant="outline" size="sm">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownloadResource}>
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="p-8 bg-white mx-4 mt-4 rounded shadow-sm">
          <div className="max-w-4xl mx-auto">
            <div className="prose max-w-none">
              <h2>MSK MRI Protocols Guide</h2>
              <p className="text-gray-600">Complete guide to musculoskeletal MRI imaging protocols...</p>
              
              <h3>1. Knee Protocols</h3>
              <ul>
                <li>T1-weighted sagittal sequences</li>
                <li>T2-weighted sagittal and coronal sequences</li>
                <li>Proton density with fat saturation</li>
                <li>Optional: T1 with contrast for infection/tumor</li>
              </ul>

              <h3>2. Shoulder Protocols</h3>
              <ul>
                <li>T1-weighted oblique coronal and sagittal</li>
                <li>T2-weighted oblique coronal with fat saturation</li>
                <li>T2-weighted axial sequences</li>
              </ul>

              <div className="bg-blue-50 p-4 rounded-lg mt-6">
                <h4 className="font-semibold text-blue-800">Technical Tips</h4>
                <p className="text-blue-700 text-sm">Always review patient history and clinical indication before selecting protocols...</p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center p-4 text-sm text-gray-500">
          Page 1 of {pdfResource.pdfPages} pages
        </div>
      </div>
    );
  };

  // DICOM Viewer Component
  const DICOMViewer = () => {
    const [currentSlice, setCurrentSlice] = useState(50);
    const [zoom, setZoom] = useState(100);
    const dicomResource = resource as DicomResource;

    return (
      <div className="bg-black rounded-lg min-h-[600px]">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-4 h-full">
          {/* DICOM Image Display */}
          <div className="lg:col-span-3 bg-gray-900 rounded relative min-h-[500px]">
            <div className="absolute inset-4 bg-gray-800 rounded flex items-center justify-center">
              <div
                className="max-w-full max-h-full bg-gray-700 rounded flex items-center justify-center text-white"
                style={{ 
                  transform: `scale(${zoom / 100})`,
                  width: '400px',
                  height: '400px'
                }}
              >
                DICOM Image Placeholder
              </div>
            </div>
            
            {/* Image Info Overlay */}
            <div className="absolute top-4 left-4 text-white text-xs font-mono bg-black/50 p-2 rounded">
              <div>Patient: Anonymous</div>
              <div>Study: Knee MRI</div>
              <div>Series: {dicomResource.dicomSeries.seriesDescription}</div>
              <div>Slice: {currentSlice}/{dicomResource.dicomSeries.totalSlices}</div>
            </div>

            {/* Controls Overlay */}
            <div className="absolute top-4 right-4 flex gap-2">
              <Button variant="secondary" size="sm">
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="sm">
                <Move className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="sm">
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* DICOM Controls */}
          <div className="bg-gray-800 rounded p-4 text-white">
            <h3 className="font-semibold mb-4">Image Controls</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Slice Position</label>
                <input 
                  type="range" 
                  min="1" 
                  max={dicomResource.dicomSeries.totalSlices}
                  value={currentSlice}
                  onChange={(e) => setCurrentSlice(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-gray-400">{currentSlice} / {dicomResource.dicomSeries.totalSlices}</div>
              </div>

              <div>
                <label className="block text-sm mb-2">Zoom</label>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  value={zoom}
                  onChange={(e) => setZoom(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-gray-400">{zoom}%</div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-medium text-sm">Key Findings</h4>
                <div className="text-xs space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Meniscal tear</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span>Joint effusion</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                    <span>Cartilage defect</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderViewer = () => {
    switch (resource.type) {
      case 'video':
        return <VideoPlayer />;
      case 'pdf':
        return <PDFViewer />;
      case 'dicom':
        return <DICOMViewer />;
      default:
        return <VideoPlayer />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={handleBackToResources}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Resources
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Viewer Area */}
        <div className="xl:col-span-3">
          {renderViewer()}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Resource Info */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div>
                  <Badge className="mb-2">{resource.type.toUpperCase()}</Badge>
                  <h1 className="text-xl font-bold">{resource.title}</h1>
                  <p className="text-sm text-muted-foreground mt-2">
                    {resource.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{resource.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{resource.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{resource.rating}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(resource.publishedDate).toLocaleDateString()}
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="text-sm font-medium mb-1">Created by</p>
                  <p className="text-sm text-muted-foreground">{resource.author}</p>
                </div>

                {/* Tags */}
                <div>
                  <p className="text-sm font-medium mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1">
                    {resource.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Type-specific information */}
                {isPdfResource(resource) && (
                  <div>
                    <p className="text-sm font-medium mb-1">Pages</p>
                    <p className="text-sm text-muted-foreground">{resource.pdfPages} pages</p>
                  </div>
                )}

                {isDicomResource(resource) && (
                  <div>
                    <p className="text-sm font-medium mb-1">DICOM Series</p>
                    <p className="text-sm text-muted-foreground">{resource.dicomSeries.totalSlices} slices</p>
                    <p className="text-xs text-muted-foreground">{resource.dicomSeries.seriesDescription}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                <Button className="w-full" onClick={handleDownloadResource}>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resource
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleSaveToLibrary}
                >
                  <BookmarkPlus className={`mr-2 h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  {isBookmarked ? 'Saved to Library' : 'Save to Library'}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleShareResource}
                >
                  <Share className="mr-2 h-4 w-4" />
                  Share Resource
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Related Resources */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Related Resources</h3>
              <div className="space-y-3">
                <div 
                  className="flex gap-2 cursor-pointer hover:bg-muted/50 p-2 rounded transition-colors"
                  onClick={() => handleRelatedResourceClick(5)}
                >
                  <Image 
                    src={fellowshipMRI} 
                    alt="Advanced Knee Pathology Cases" 
                    width={48}
                    height={48}
                    className="object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-2">Advanced Knee Pathology Cases</p>
                    <p className="text-xs text-muted-foreground">Video • 35 mins</p>
                  </div>
                </div>
                <div 
                  className="flex gap-2 cursor-pointer hover:bg-muted/50 p-2 rounded transition-colors"
                  onClick={() => handleRelatedResourceClick(6)}
                >
                  <Image 
                    src={fellowshipMRI} 
                    alt="MRI Protocol Optimization" 
                    width={48}
                    height={48}
                    className="object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-2">MRI Protocol Optimization</p>
                    <p className="text-xs text-muted-foreground">PDF • 20 min read</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
