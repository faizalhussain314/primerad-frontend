'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Award, 
  Play,
  ArrowRight,
  Filter,
  Search,
  Calendar,
  CheckCircle
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import fellowshipMRI from "@/assets/fellowship-mri.jpg";
import fellowshipSpine from "@/assets/fellowship-spine.jpg";
import fellowshipMSK from "@/assets/fellowship-msk.jpg";

export default function FellowshipPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const fellowshipPrograms = [
    {
      id: 1,
      title: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
      description: "Comprehensive musculoskeletal MRI radiology program covering anatomy, biomechanics, and pathology diagnosis",
      image: fellowshipMRI,
      duration: "9 months",
      enrolled: 1247,
      modules: 12,
      rating: 4.8,
      price: 1299,
      discountedPrice: 899,
      instructor: "Dr. Sarah Martinez",
      startDate: "January 15, 2025",
      features: ["100+ Case Studies", "Live Q&A Sessions", "Expert Mentorship", "Certificate"],
      level: "Advanced",
      status: "enrolling" as const,
      category: "msk"
    },
    {
      id: 2,
      title: "PrimeRad Spine Imaging Fellowship | Batch 1",
      description: "Advanced spine imaging techniques and interpretation for complex spinal pathologies and surgical planning",
      image: fellowshipSpine,
      duration: "6 months",
      enrolled: 892,
      modules: 8,
      rating: 4.9,
      price: 999,
      discountedPrice: 699,
      instructor: "Prof. Michael Chen",
      startDate: "February 1, 2025",
      features: ["Advanced Protocols", "Surgical Planning", "Case Reviews", "CME Credits"],
      level: "Intermediate",
      status: "enrolling" as const,
      category: "spine"
    },
    {
      id: 3,
      title: "Advanced Cardiac MRI Interpretation",
      description: "Master cardiac MRI interpretation with comprehensive cases and expert guidance",
      image: fellowshipMSK,
      duration: "4 months",
      enrolled: 456,
      modules: 6,
      rating: 4.7,
      price: 799,
      discountedPrice: 549,
      instructor: "Dr. Jennifer Liu",
      startDate: "March 15, 2025",
      features: ["Cardiac Anatomy", "Function Assessment", "Pathology Cases", "Certification"],
      level: "Intermediate",
      status: "coming-soon" as const,
      category: "cardiac"
    }
  ];

  // Updated enrollment handler to redirect to the enrollment page
  const handleEnrollClick = (programId: number, programStatus: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (programStatus === "enrolling") {
      // Redirect to the enrollment page
      router.push(`/course/${programId}/enroll`);
    } else {
      // Handle "Notify Me" functionality for coming soon programs
      toast({
        title: "Notification Set",
        description: "We'll notify you when enrollment opens for this program.",
      });
    }
  };

  // Updated program details handler
  const handleProgramDetails = (programId: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Redirect to course details page
    router.push(`/course/${programId}`);
  };

  // Filter programs based on search and category
  const filteredPrograms = fellowshipPrograms.filter(program => {
    const matchesSearch = program.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || program.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "enrolling":
        return <Badge className="bg-success text-success-foreground">Enrolling Now</Badge>;
      case "coming-soon":
        return <Badge className="bg-amber-500 text-white">Coming Soon</Badge>;
      default:
        return <Badge variant="secondary">Available</Badge>;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 mt-5">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Fellowship Programs</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Advance your radiology expertise with our comprehensive fellowship programs led by industry experts
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {fellowshipPrograms.length}
            </div>
            <div className="text-sm text-muted-foreground">Active Programs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {fellowshipPrograms.reduce((acc, program) => acc + program.enrolled, 0).toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Total Students</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              {fellowshipPrograms.filter(p => p.status === "enrolling").length}
            </div>
            <div className="text-sm text-muted-foreground">Enrolling Now</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search fellowship programs..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Programs</SelectItem>
                <SelectItem value="msk">MSK Imaging</SelectItem>
                <SelectItem value="spine">Spine Imaging</SelectItem>
                <SelectItem value="cardiac">Cardiac Imaging</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Search Results Info */}
          {(searchQuery || filterCategory !== 'all') && (
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredPrograms.length} of {fellowshipPrograms.length} programs
            </div>
          )}
        </CardContent>
      </Card>

      {/* Programs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredPrograms.map((program) => (
          <Card 
            key={program.id} 
            className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            onClick={() => router.push(`/course/${program.id}`)}
          >
            <div className="relative h-48">
              <Image 
                src={program.image} 
                alt={program.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 left-4">
                {getStatusBadge(program.status)}
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{program.rating}</span>
              </div>
              
              {/* Hover overlay for details */}
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={(e) => handleProgramDetails(program.id, e)}
                >
                  View Details
                </Button>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {program.description}
                  </p>
                </div>

                {/* Program Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{program.enrolled} enrolled</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{program.modules} modules</span>
                  </div>
                </div>

                {/* Program Details */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Instructor</span>
                    <span className="text-sm text-muted-foreground">{program.instructor}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Start Date</span>
                    <span className="text-sm text-muted-foreground">{program.startDate}</span>
                  </div>
                </div>

                {/* Features Preview */}
                <div className="flex flex-wrap gap-1">
                  {program.features.slice(0, 2).map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {program.features.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{program.features.length - 2} more
                    </Badge>
                  )}
                </div>

                {/* Pricing and Level */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">₹{program.discountedPrice}</span>
                    <span className="text-lg text-muted-foreground line-through">₹{program.price}</span>
                    <Badge variant="destructive" className="text-xs">
                      {Math.round(((program.price - program.discountedPrice) / program.price) * 100)}% OFF
                    </Badge>
                  </div>
                  <Badge variant="outline">{program.level}</Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1" 
                    disabled={program.status !== "enrolling"}
                    onClick={(e) => handleEnrollClick(program.id, program.status, e)}
                  >
                    {program.status === "enrolling" ? (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Enroll Now
                      </>
                    ) : (
                      <>
                        <Calendar className="mr-2 h-4 w-4" />
                        Notify Me
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={(e) => handleProgramDetails(program.id, e)}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results Message */}
      {filteredPrograms.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No programs found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or browse all available programs.
          </p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchQuery('');
              setFilterCategory('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-primary to-accent text-white">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Advance Your Career?</h2>
          <p className="text-lg opacity-90 mb-6">
            Join thousands of radiologists who have transformed their practice with our expert-led programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-white bg-white/10">
              <Play className="mr-2 h-5 w-5" />
              Watch Preview
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
