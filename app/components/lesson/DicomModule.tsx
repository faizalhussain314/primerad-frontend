'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { 
  Eye, FolderOpen, GitBranch, FileText, UserCheck, Save, Lightbulb, 
  Minimize2, X, Menu, CheckCircle, PlayCircle, ArrowLeft 
} from "lucide-react";
import { Course, CourseImage } from "@/types/dicom";
import { kneeObservationSections, ObservationSection, ObservationSubsection } from "@/const/sampledata";
import { getLessonData } from '@/lib/mockData';
import { LessonInfoAndQA } from './LessonInfoAndQA';

interface DicomModuleProps {
  courseId: string;
  onBack: () => void;
}

export const DicomModule: React.FC<DicomModuleProps> = ({ courseId, onBack }) => {
  const [selectedImage, setSelectedImage] = useState<CourseImage | null>(null);
  const [observations, setObservations] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showExpertComparison, setShowExpertComparison] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isCompareExpanded, setIsCompareExpanded] = useState<boolean>(false);
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState<boolean>(false);

  // Refs for synchronized scrolling
  const studentScrollRef = useRef<HTMLDivElement>(null);
  const expertScrollRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef<boolean>(false);

  // Mock data
  const [courseData, setCourseData] = useState<Course>({
    id: 1,
    title: "Knee Meniscal Tears - Advanced Diagnosis",
    category: "Knee",
    progress: 75,
    duration: "3.5 hours",
    completedLessons: 6,
    totalLessons: 8,
    images: [
      {
        id: "img1",
        title: "Normal Knee MRI - Baseline Study",
        description: "High-resolution sagittal T2-weighted image showing normal meniscal and ligamentous anatomy",
        dicomId: "Anonymized00098",
        completed: true,
        lessonNumber: 1
      },
      {
        id: "img2", 
        title: "Grade 2 Medial Meniscal Tear",
        description: "Coronal proton density fat-saturated image demonstrating grade 2 meniscal tear",
        dicomId: "Anonymized00099",
        completed: true,
        lessonNumber: 2
      },
      {
        id: "img3",
        title: "Complex ACL Tear with Bone Contusion",
        description: "Sagittal T1-weighted image showing complete ACL rupture with associated bone marrow edema",
        dicomId: "Anonymized00100",
        completed: false,
        lessonNumber: 3
      }
    ]
  });

  const mockExpertObservations: Record<string, Record<string, string>> = {
    "img1": {
      medialMeniscus: "Medial meniscus shows normal bow-tie appearance with no signal abnormality.",
      lateralMeniscus: "Lateral meniscus demonstrates normal C-shaped morphology.",
      acl: "ACL shows continuous low signal fibers with normal course and thickness.",
    },
    "img2": {
      medialMeniscus: "Horizontal cleavage tear in posterior horn of medial meniscus.",
      lateralMeniscus: "Lateral meniscus appears normal.",
      cartilage: "Articular cartilage shows early degenerative changes."
    }
  };

  // Auto-select next unsubmitted case
  useEffect(() => {
    if (courseId && !selectedImage) {
      const nextCase = courseData.images.find((image: CourseImage) => !image.completed);
      if (nextCase) {
        setSelectedImage(nextCase);
      } else if (courseData.images.length > 0) {
        setSelectedImage(courseData.images[0]);
      }
    }
  }, [courseId, courseData.images, selectedImage]);

  // Memoized handlers to prevent unnecessary re-renders
  const handleObservationChange = useCallback((key: string, value: string): void => {
    setObservations(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  const handleImageSelect = useCallback((image: CourseImage): void => {
    setSelectedImage(image);
    setObservations({});
    setIsSubmitted(false);
    setShowExpertComparison(false);
    setIsCompareExpanded(false);
  }, []);

  const handleImageComplete = useCallback((imageId: string): void => {
    setCourseData(prevData => {
      const updatedImages = prevData.images.map((img: CourseImage) => 
        img.id === imageId ? { ...img, completed: true } : img
      );
      const completedCount = updatedImages.filter((img: CourseImage) => img.completed).length;
      const newProgress = Math.round((completedCount / updatedImages.length) * 100);
      return {
        ...prevData,
        images: updatedImages,
        progress: newProgress,
        completedLessons: completedCount
      };
    });
  }, []);

  const handleSubmitObservations = useCallback((): void => {
    if (!selectedImage) return;
    
    console.log('Submitting observations:', observations);
    setIsSubmitted(true);
    handleImageComplete(selectedImage.id);
    
    setTimeout(() => {
      setShowExpertComparison(true);
    }, 1000);
  }, [selectedImage, observations, handleImageComplete]);

  const handleCompareWithExpert = useCallback((): void => {
    setIsCompareExpanded(true);
    setIsSidebarOpen(false);
  }, []);

  const handleCloseComparison = useCallback((): void => {
    setIsCompareExpanded(false);
  }, []);

  const toggleSidebar = useCallback((): void => {
    if (!isCompareExpanded) {
      setIsSidebarOpen(!isSidebarOpen);
    }
  }, [isCompareExpanded, isSidebarOpen]);

  // Synchronized scrolling
  const handleStudentScroll = useCallback(() => {
    if (isScrollingRef.current) return;
    
    isScrollingRef.current = true;
    const studentElement = studentScrollRef.current;
    const expertElement = expertScrollRef.current;
    
    if (studentElement && expertElement) {
      expertElement.scrollTop = studentElement.scrollTop;
    }
    
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 10);
  }, []);

  const handleExpertScroll = useCallback(() => {
    if (isScrollingRef.current) return;
    
    isScrollingRef.current = true;
    const studentElement = studentScrollRef.current;
    const expertElement = expertScrollRef.current;
    
    if (studentElement && expertElement) {
      studentElement.scrollTop = expertElement.scrollTop;
    }
    
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 10);
  }, []);

  const expertObservations = selectedImage ? mockExpertObservations[selectedImage.id] || {} : {};
  const lessonData = getLessonData('1', 'dicom');

  // Calculate flex ratios
  const getFlexRatios = () => {
    if (isCompareExpanded) {
      return {
        sidebar: 'hidden',
        dicom: 'w-[30%]',
        panel: 'w-[70%]'
      };
    } else if (isSidebarOpen) {
      return {
        sidebar: 'w-[30%]',
        dicom: 'w-[45%]',
        panel: 'w-[25%]'
      };
    } else {
      return {
        sidebar: 'hidden',
        dicom: 'w-[70%]',
        panel: 'w-[30%]'
      };
    }
  };

  const ratios = getFlexRatios();

  // Enhanced DICOM Viewer Component with real medical imaging features
  const EnhancedDicomViewer: React.FC<{ image: CourseImage }> = ({ image }) => {
    const [currentSlice, setCurrentSlice] = useState(50);
    const [zoom, setZoom] = useState(100);
    const [windowLevel, setWindowLevel] = useState(50);
    const [windowWidth, setWindowWidth] = useState(400);
    const [brightness, setBrightness] = useState(50);
    const [contrast, setContrast] = useState(50);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      // Simulate DICOM loading
      const timer = setTimeout(() => setIsLoading(false), 1500);
      return () => clearTimeout(timer);
    }, [image.id]);

    if (isLoading) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-black">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-lg font-medium">Loading DICOM Image...</p>
            <p className="text-sm text-gray-300 mt-2">Processing medical imaging data...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="relative w-full h-full bg-black flex">
        {/* Main DICOM Display */}
        <div className="flex-1 relative p-4">
          <div className="w-full h-full flex items-center justify-center">
            {/* Enhanced DICOM Image Container */}
            <div className="relative bg-gray-900 rounded-lg border border-gray-600 overflow-hidden shadow-2xl">
              {/* Sample Medical Image - Replace with actual DICOM viewer */}
              <div 
                className="w-96 h-96 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 relative"
                style={{
                  filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(1.2)`,
                  transform: `scale(${zoom / 100})`
                }}
              >
                {/* Simulated MRI Knee Image */}
                <div className="absolute inset-8">
                  {/* Outer bone structure */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 opacity-90"></div>
                  
                  {/* Inner joint space */}
                  <div className="absolute inset-12 rounded-full bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 opacity-80"></div>
                  
                  {/* Meniscus structures */}
                  <div className="absolute top-1/3 left-1/4 w-16 h-8 bg-gray-200 opacity-70 rounded-full transform rotate-12"></div>
                  <div className="absolute top-1/2 right-1/4 w-12 h-6 bg-gray-300 opacity-60 rounded-full transform -rotate-12"></div>
                  
                  {/* Cruciate ligaments */}
                  <div className="absolute top-1/2 left-1/2 w-2 h-20 bg-gray-100 opacity-50 transform -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                  <div className="absolute top-1/2 left-1/2 w-2 h-16 bg-gray-200 opacity-60 transform -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>
                  
                  {/* Bone marrow edema (for pathological cases) */}
                  {image.id === 'img3' && (
                    <div className="absolute bottom-1/4 left-1/3 w-8 h-8 bg-white opacity-40 rounded blur-sm"></div>
                  )}
                  
                  {/* Tear visualization (for tear cases) */}
                  {image.id === 'img2' && (
                    <div className="absolute top-1/3 left-1/4 w-4 h-1 bg-red-400 opacity-70"></div>
                  )}
                </div>
                
                {/* DICOM Overlays */}
                <div className="absolute top-2 left-2 text-xs text-green-400 bg-black/70 px-2 py-1 rounded">
                  Patient: Anonymous
                </div>
                <div className="absolute top-2 right-2 text-xs text-green-400 bg-black/70 px-2 py-1 rounded">
                  Slice: {currentSlice}/100
                </div>
                <div className="absolute bottom-2 left-2 text-xs text-green-400 bg-black/70 px-2 py-1 rounded">
                  {image.dicomId}
                </div>
                <div className="absolute bottom-2 right-2 text-xs text-green-400 bg-black/70 px-2 py-1 rounded">
                  {zoom}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* FIXED: Main Header with Back Button and Title */}
      <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            {/* Back to Course Button */}
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Course
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{lessonData.title}</h1>
              <p className="text-muted-foreground">{lessonData.courseTitle}</p>
            </div>
          </div>
          <Badge variant="outline" className="capitalize">
            DICOM Lesson
          </Badge>
        </div>
      </div>

      {/* Sub-Header for DICOM Controls */}
      {!isCompareExpanded && (
        <div className="flex-shrink-0 h-16 p-4 bg-gray-50 flex items-center border-b">
          <Button
            variant="outline"
            onClick={toggleSidebar}
            className="flex items-center gap-2 font-medium"
          >
            {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            {isSidebarOpen ? 'Hide Cases' : 'Show Cases'}
          </Button>
        </div>
      )}

      {/* Comparison Mode Header */}
      {isCompareExpanded && (
        <div className="flex-shrink-0 h-16 p-4 bg-white flex items-center justify-between border-b">
          <h2 className="text-2xl font-bold text-foreground flex items-center">
            <GitBranch className="w-6 h-6 mr-3 text-primary" />
            Analysis Comparison View
          </h2>
          <Button
            variant="outline"
            onClick={handleCloseComparison}
            className="flex items-center gap-2 font-medium"
          >
            <Minimize2 className="w-4 h-4" />
            Exit Comparison
          </Button>
        </div>
      )}

      {/* Main Content Area - FIXED: 70vh height, no borders between sections */}
      <div className="flex-1 flex min-h-0 p-4">
        <div className="flex w-full h-[85vh] bg-white rounded-lg shadow-sm overflow-hidden space-x-7">
          
          {/* Cases Sidebar */}
          {isSidebarOpen && !isCompareExpanded && (
            <div className={`${ratios.sidebar} bg-gray-50`}>
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 flex-shrink-0">
                  <div className="flex items-center text-lg font-bold text-foreground">
                    <FolderOpen className="w-5 h-5 mr-2 text-primary" />
                    Teaching Cases
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mt-1">
                    Select a case to begin examination
                  </p>
                </div>
                <div className="p-4 flex-1 overflow-y-auto">
                  <div className="space-y-4">
                    {courseData.images.map((image: CourseImage) => (
                      <div
                        key={image.id}
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md hover:scale-[1.02] ${
                          selectedImage?.id === image.id 
                            ? 'border-primary bg-primary/10 shadow-md' 
                            : 'border-border hover:border-primary/50 hover:bg-white'
                        }`}
                        onClick={() => handleImageSelect(image)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                                Case {image.lessonNumber}
                              </span>
                            </div>
                            <h4 className="font-bold text-sm leading-tight mb-2 text-foreground">
                              {image.title}
                            </h4>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {image.description}
                            </p>
                          </div>
                          {image.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          ) : (
                            <div className="w-5 h-5 border-2 border-muted-foreground rounded-full flex-shrink-0 mt-1" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DICOM Viewer */}
          <div className={`${ratios.dicom} ${isSidebarOpen ? 'border-l border-r border-gray-200' : ''} bg-white`}>
            {selectedImage ? (
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-r from-muted to-primary/10 p-4 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center text-xl font-bold text-foreground">
                        <Eye className="w-5 h-5 mr-2 text-primary" />
                        Case {selectedImage.lessonNumber}: {selectedImage.title}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{selectedImage.description}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-h-0">
                  <EnhancedDicomViewer image={selectedImage} />
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <FolderOpen className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-3 text-foreground">Select a Teaching Case</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed max-w-md">
                    Choose a case from the sidebar to begin your examination and diagnostic analysis
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Observations/Comparison Panel */}
          <div className={`${ratios.panel} bg-gray-50`}>
            {isCompareExpanded ? (
              // Comparison View
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-r from-accent/10 to-secondary/10 p-4 flex-shrink-0">
                  <div className="flex items-center text-lg font-bold text-foreground">
                    <GitBranch className="w-5 h-5 mr-2 text-secondary" />
                    Analysis Comparison
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mt-1">
                    Your submission vs Expert analysis - Scroll synchronizes between both panels
                  </p>
                </div>
                <div className="flex-1 min-h-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    {/* Student's Analysis */}
                    <div className="border-r h-full flex flex-col min-h-0">
                      <div className="p-4 bg-primary/5 border-b flex-shrink-0">
                        <h3 className="text-lg font-bold text-primary flex items-center">
                          <FileText className="w-5 h-5 mr-2" />
                          Your Analysis
                        </h3>
                      </div>
                      <div 
                        ref={studentScrollRef}
                        onScroll={handleStudentScroll}
                        className="p-4 space-y-4 flex-1 overflow-y-auto min-h-0"
                      >
                        {kneeObservationSections.map((section: ObservationSection) => (
                          <div key={section.key} className="space-y-2">
                            <h4 className="text-sm font-bold text-foreground">{section.label}</h4>
                            {section.subsections ? (
                              <div className="space-y-2 pl-3 border-l-2 border-primary/30">
                                {section.subsections.map((subsection: ObservationSubsection) => (
                                  <div key={subsection.key}>
                                    <p className="text-xs font-semibold text-muted-foreground">{subsection.label}</p>
                                    <div className="p-3 bg-primary/10 border border-primary/30 rounded text-sm">
                                      {observations[subsection.key] || "No findings documented"}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="p-3 bg-primary/10 border border-primary/30 rounded text-sm">
                                {observations[section.key] || "No findings documented"}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Expert's Analysis */}
                    <div className="h-full flex flex-col min-h-0">
                      <div className="p-4 bg-gradient-to-r from-accent/10 to-secondary/10 border-b flex-shrink-0">
                        <h3 className="text-lg font-bold text-black flex items-center">
                          <UserCheck className="w-5 h-5 mr-2" />
                          Expert Analysis
                        </h3>
                      </div>
                      <div 
                        ref={expertScrollRef}
                        onScroll={handleExpertScroll}
                        className="p-4 space-y-4 flex-1 overflow-y-auto min-h-0"
                      >
                        {kneeObservationSections.map((section: ObservationSection) => (
                          <div key={section.key} className="space-y-2">
                            <h4 className="text-sm font-bold text-foreground">{section.label}</h4>
                            {section.subsections ? (
                              <div className="space-y-2 pl-3 border-l-2 border-secondary/30">
                                {section.subsections.map((subsection: ObservationSubsection) => (
                                  <div key={subsection.key}>
                                    <p className="text-xs font-semibold text-muted-foreground">{subsection.label}</p>
                                    <div className="p-3 bg-secondary/60 border border-secondary/20 rounded text-sm">
                                      {expertObservations[subsection.key] || "No specific findings noted"}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="p-3 bg-secondary/60 border border-secondary/90 rounded text-sm">
                                {expertObservations[section.key] || "No specific findings noted"}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Observations Panel - FIXED: Proper scrolling for content
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 flex-shrink-0">
                  <div className="flex items-center text-lg font-bold text-foreground">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Your Observations
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mt-1">
                    Document your findings and analysis
                  </p>
                </div>
                <div className="flex-1 overflow-hidden min-h-0">
                  <div className="p-4 h-full flex flex-col min-h-0">
                    {/* FIXED: Scrollable observations section */}
                    <div className="flex-1 overflow-y-auto space-y-4 min-h-0">
                      {isSubmitted && (
                        <Alert className="border-green-200 bg-green-50">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <AlertDescription className="text-green-800 font-medium">
                            Observations submitted successfully! Expert review is now available.
                          </AlertDescription>
                        </Alert>
                      )}

                      {kneeObservationSections.map((section: ObservationSection) => (
                        <div key={section.key} className="space-y-3">
                          <label className="block text-sm font-bold text-foreground leading-relaxed">
                            {section.label}
                          </label>
                          
                          {section.subsections ? (
                            <div className="space-y-3 pl-3 border-l-2 border-border">
                              {section.subsections.map((subsection: ObservationSubsection) => (
                                <div key={subsection.key}>
                                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                                    {subsection.label}
                                  </label>
                                  <Textarea
                                    rows={2}
                                    className="text-sm leading-relaxed resize-none border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-muted transition-all duration-200"
                                    value={observations[subsection.key] || ""}
                                    onChange={(e) => handleObservationChange(subsection.key, e.target.value)}
                                    placeholder="Document your findings..."
                                    disabled={isSubmitted}
                                  />
                                </div>
                              ))}
                            </div>
                          ) : (
                            <Textarea
                              rows={3}
                              className="text-sm leading-relaxed resize-none border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-muted transition-all duration-200"
                              value={observations[section.key] || ""}
                              onChange={(e) => handleObservationChange(section.key, e.target.value)}
                              placeholder="Document your findings..."
                              disabled={isSubmitted}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {/* Fixed bottom section with buttons */}
                    <div className="pt-4 border-t flex-shrink-0 space-y-3">
                      {/* Expert Video Button */}
                      {isSubmitted && (
                        <Dialog open={isVideoDialogOpen} onOpenChange={setIsVideoDialogOpen}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline"
                              className="w-full font-semibold border-orange-500 text-orange-600 hover:text-orange-600 hover:bg-orange-50"
                              size="lg"
                            >
                              <PlayCircle className="w-4 h-4 mr-2" />
                              Watch Expert Explanation Video
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl w-full">
                            <DialogHeader>
                              <DialogTitle className="flex items-center text-2xl font-bold">
                                <PlayCircle className="w-6 h-6 mr-3 text-orange-600" />
                                Expert Explanation Video
                              </DialogTitle>
                            </DialogHeader>
                            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                              <iframe
                                src="https://player.vimeo.com/video/347119375?autoplay=1&loop=0&muted=0"
                                className="absolute top-0 left-0 w-full h-full rounded-lg"
                                frameBorder="0"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                                title="Expert Explanation Video"
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}

                      {/* Submit/Compare buttons */}
                      {!isSubmitted ? (
                        <Button 
                          onClick={handleSubmitObservations}
                          className="w-full font-semibold bg-blue-600 hover:bg-blue-700"
                          size="lg"
                          disabled={!selectedImage || Object.keys(observations).length === 0}
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Submit Analysis
                        </Button>
                      ) : (
                        <Button 
                          variant="outline"
                          className="w-full font-semibold border-blue-500 text-blue-600 hover:text-blue-600 hover:bg-blue-50"
                          size="lg"
                          onClick={handleCompareWithExpert}
                        >
                          <GitBranch className="w-4 h-4 mr-2" />
                          Compare with Expert
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Q&A Section - FIXED: Separate scrollable section */}
      <div className="border-t bg-gray-50 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <LessonInfoAndQA lessonData={lessonData} />
        </div>
      </div>
    </div>
  );
};
