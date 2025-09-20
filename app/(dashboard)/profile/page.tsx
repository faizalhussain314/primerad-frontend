'use client';

import { useState, useMemo } from "react";
import { useRouter } from 'next/navigation';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building, 
  Calendar,
  Save,
  Edit,
  Camera,
  Shield,
  Award,
  BookOpen,
  Clock,
  Star,
  Eye,
  EyeOff,
  Upload,
  X,
  Gift,
  CheckCircle2,
  AlertCircle,
  Coins,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string>("");

  const [formData, setFormData] = useState({
    // Personal Information
    salutation: "Dr",
    firstName: "Bhagyasri",
    lastName: "Reddy",
    email: "bhagyasri@vidocto.com",
    mobileNumber: "9505641553",
    designation: "Consultant",
    institution: "Apollo Hospitals",
    medicalBoard: "Medical Council of India",
    medicalRegistrationNumber: "MCI12345678",
    country: "India",
    state: "Andhra Pradesh",
    city: "Hyderabad",
    pincode: "500032",
    address: "Jubilee Hills, Hyderabad",
    
    // Professional Information
    specialization: "Radiology",
    experience: "5-10 years",
    currentPosition: "Senior Radiologist",
    workingHospital: "Apollo Hospitals",
    
    // Additional Information
    bio: "Experienced radiologist specializing in musculoskeletal imaging with focus on MRI interpretation.",
    interests: ["MSK Imaging", "Spine Radiology", "Sports Medicine"],
    
    // Privacy Settings
    profileVisibility: "public",
    showEmail: true,
    showPhone: false,
    
    // Account Settings
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Calculate profile completion percentage
  const profileCompletion = useMemo(() => {
    const totalFields = 20;
    const requiredFields = [
      'salutation', 'firstName', 'lastName', 'email', 'mobileNumber',
      'designation', 'institution', 'medicalBoard', 'medicalRegistrationNumber',
      'country', 'state', 'city', 'pincode', 'address',
      'specialization', 'experience', 'currentPosition', 'workingHospital',
      'bio'
    ];
    
    const filledFields = requiredFields.filter(field => {
      const value = formData[field as keyof typeof formData];
      return value && value.toString().trim() !== "";
    }).length;
    
    const percentage = Math.round((filledFields / totalFields) * 100);
    const rewardPoints = percentage === 100 ? 500 : 0;
    
    return { percentage, filledFields, totalFields, rewardPoints };
  }, [formData]);

  const salutationOptions = ["Dr", "Prof", "Mr", "Ms", "Mrs"];
  const countryOptions = ["India", "United States", "United Kingdom", "Canada", "Australia"];
  const stateOptions = ["Andhra Pradesh", "Karnataka", "Tamil Nadu", "Telangana", "Kerala"];
  const designationOptions = ["Consultant", "Resident", "Fellow", "Professor", "Associate Professor"];
  const experienceOptions = ["0-2 years", "2-5 years", "5-10 years", "10-15 years", "15+ years"];

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = "Please enter a valid 10-digit mobile number";
    }

    if (formData.newPassword) {
      if (!formData.currentPassword) {
        newErrors.currentPassword = "Current password is required";
      }
      if (formData.newPassword.length < 6) {
        newErrors.newPassword = "New password must be at least 6 characters";
      }
      if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsEditing(false);
      
      if (profileCompletion.percentage === 100 && profileCompletion.rewardPoints > 0) {
        toast({
          title: "🎉 Profile Complete!",
          description: `Congratulations! You've earned ${profileCompletion.rewardPoints} reward points for completing your profile.`,
        });
      } else {
        toast({
          title: "Profile Updated",
          description: "Your profile has been successfully updated.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setErrors({});
  };

  const handleBooleanChange = (name: string, value: boolean) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen w-full bg-slate-50/50 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 space-y-4 sm:space-y-6 lg:space-y-8">
        {/* Header Section */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col space-y-4 lg:space-y-0 lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              {/* Profile Avatar */}
              <div className="relative shrink-0">
                <Avatar className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 border-4 border-white shadow-lg">
                  <AvatarImage src={profileImage} />
                  <AvatarFallback className="text-base sm:text-lg lg:text-xl bg-primary/10 text-primary font-semibold">
                    {formData.firstName.charAt(0)}{formData.lastName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <label className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-primary text-primary-foreground p-1.5 sm:p-2 rounded-full cursor-pointer hover:bg-primary/90 transition-colors shadow-lg">
                    <Camera className="h-3 w-3 sm:h-4 sm:w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Profile Info */}
              <div className="min-w-0 flex-1">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 leading-tight">
                  {formData.salutation} {formData.firstName} {formData.lastName}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 mt-1">{formData.designation}</p>
                <p className="text-sm sm:text-base text-slate-500">{formData.workingHospital}</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-2 sm:mt-2">
                  <Badge variant="outline" className="text-xs w-fit">
                    <Mail className="h-3 w-3 mr-1" />
                    <span className="truncate max-w-[200px]">{formData.email}</span>
                  </Badge>
                  <Badge variant="outline" className="text-xs w-fit">
                    <Phone className="h-3 w-3 mr-1" />
                    {formData.mobileNumber}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 sm:gap-3 shrink-0">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={handleCancel} disabled={isLoading} className="text-sm px-3 sm:px-4">
                    Cancel
                  </Button>
                  <Button onClick={handleSave} disabled={isLoading} className="text-sm px-3 sm:px-4 lg:px-6">
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span className="hidden sm:inline">Saving...</span>
                      </div>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">Save Changes</span>
                        <span className="sm:hidden">Save</span>
                      </>
                    )}
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)} className="text-sm px-3 sm:px-4 lg:px-6">
                  <Edit className="h-4 w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Edit Profile</span>
                  <span className="sm:hidden">Edit</span>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Profile Completion Reward Card */}
        <Card className={`border-2 ${profileCompletion.percentage === 100 ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'}`}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <div className={`p-2 sm:p-3 rounded-full shrink-0 ${profileCompletion.percentage === 100 ? 'bg-green-100' : 'bg-amber-100'}`}>
                  {profileCompletion.percentage === 100 ? (
                    <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                  ) : (
                    <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-base sm:text-lg leading-tight">
                    {profileCompletion.percentage === 100 ? '🎉 Profile Complete!' : 'Complete Your Profile'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {profileCompletion.percentage === 100 
                      ? `Congratulations! You've earned ${profileCompletion.rewardPoints} reward points!`
                      : `Complete your profile to earn ${500} reward points in your wallet`
                    }
                  </p>
                </div>
              </div>
              <div className="text-center sm:text-right shrink-0">
                <div className="text-xl sm:text-2xl font-bold text-primary">
                  {profileCompletion.percentage}%
                </div>
                <p className="text-xs sm:text-sm text-slate-500">
                  {profileCompletion.filledFields}/{profileCompletion.totalFields} fields
                </p>
              </div>
            </div>
            <div className="mt-3 sm:mt-4">
              <Progress value={profileCompletion.percentage} className="h-2 sm:h-3" />
            </div>
            {profileCompletion.rewardPoints > 0 && (
              <div className="mt-3 sm:mt-4 flex items-center gap-2 text-green-700">
                <Coins className="h-4 w-4 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">
                  Reward: {profileCompletion.rewardPoints} points added to your wallet!
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="personal" className="space-y-4 sm:space-y-6">
          <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 p-1 sm:p-2">
            <TabsList className="grid w-full h-full grid-cols-2 lg:grid-cols-4 bg-slate-50 gap-1 sm:gap-0">
              <TabsTrigger value="personal" className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2">
                <span className="hidden sm:inline">Personal Info</span>
                <span className="sm:hidden">Personal</span>
              </TabsTrigger>
              <TabsTrigger value="professional" className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2">
                <span className="hidden sm:inline">Professional</span>
                <span className="sm:hidden">Work</span>
              </TabsTrigger>
              <TabsTrigger value="privacy" className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2">Privacy</TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2">Security</TabsTrigger>
            </TabsList>
          </div>

          {/* Personal Information Tab */}
          <TabsContent value="personal">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="bg-slate-50/50 rounded-t-xl p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <User className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Personal Information
                </CardTitle>
                <p className="text-xs sm:text-sm text-slate-600">Update your personal details and contact information</p>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  {/* Salutation */}
                  <div className="space-y-2">
                    <Label htmlFor="salutation" className="text-sm font-medium">Salutation *</Label>
                    {isEditing ? (
                      <Select
                        value={formData.salutation}
                        onValueChange={(value) => handleInputChange('salutation', value)}
                      >
                        <SelectTrigger className="border-slate-300 focus:border-primary text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {salutationOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.salutation}</div>
                    )}
                  </div>

                  {/* First Name */}
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm font-medium">First Name *</Label>
                    {isEditing ? (
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className={`border-slate-300 focus:border-primary text-sm ${errors.firstName ? 'border-destructive' : ''}`}
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.firstName}</div>
                    )}
                    {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
                  </div>

                  {/* Last Name */}
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm font-medium">Last Name *</Label>
                    {isEditing ? (
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className={`border-slate-300 focus:border-primary text-sm ${errors.lastName ? 'border-destructive' : ''}`}
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.lastName}</div>
                    )}
                    {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`border-slate-300 focus:border-primary text-sm ${errors.email ? 'border-destructive' : ''}`}
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm truncate">{formData.email}</div>
                    )}
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-2">
                    <Label htmlFor="mobileNumber" className="text-sm font-medium">Mobile Number *</Label>
                    {isEditing ? (
                      <Input
                        id="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                        className={`border-slate-300 focus:border-primary text-sm ${errors.mobileNumber ? 'border-destructive' : ''}`}
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.mobileNumber}</div>
                    )}
                    {errors.mobileNumber && <p className="text-xs text-destructive">{errors.mobileNumber}</p>}
                  </div>
                </div>

                {/* Professional Fields */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="space-y-2">
                    <Label htmlFor="designation" className="text-sm font-medium">Designation</Label>
                    {isEditing ? (
                      <Select
                        value={formData.designation}
                        onValueChange={(value) => handleInputChange('designation', value)}
                      >
                        <SelectTrigger className="border-slate-300 focus:border-primary text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {designationOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.designation}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="institution" className="text-sm font-medium">Institution / Clinic</Label>
                    {isEditing ? (
                      <Input
                        id="institution"
                        value={formData.institution}
                        onChange={(e) => handleInputChange('institution', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter your institution name"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">
                        {formData.institution || (
                          <span className="text-slate-400 italic">Not specified</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Medical Registration */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="space-y-2">
                    <Label htmlFor="medicalBoard" className="text-sm font-medium">Medical Board</Label>
                    {isEditing ? (
                      <Input
                        id="medicalBoard"
                        value={formData.medicalBoard}
                        onChange={(e) => handleInputChange('medicalBoard', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="e.g., Medical Council of India"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">
                        {formData.medicalBoard || (
                          <span className="text-slate-400 italic">Not specified</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="medicalRegistrationNumber" className="text-sm font-medium">Medical Registration Number</Label>
                    {isEditing ? (
                      <Input
                        id="medicalRegistrationNumber"
                        value={formData.medicalRegistrationNumber}
                        onChange={(e) => handleInputChange('medicalRegistrationNumber', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter your registration number"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm font-mono">
                        {formData.medicalRegistrationNumber || (
                          <span className="text-slate-400 italic font-sans">Not specified</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Location Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-sm font-medium">Country</Label>
                    {isEditing ? (
                      <Select
                        value={formData.country}
                        onValueChange={(value) => handleInputChange('country', value)}
                      >
                        <SelectTrigger className="border-slate-300 focus:border-primary text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {countryOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.country}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state" className="text-sm font-medium">State</Label>
                    {isEditing ? (
                      <Select
                        value={formData.state}
                        onValueChange={(value) => handleInputChange('state', value)}
                      >
                        <SelectTrigger className="border-slate-300 focus:border-primary text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {stateOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.state}</div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-sm font-medium">City</Label>
                    {isEditing ? (
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter your city"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">
                        {formData.city || (
                          <span className="text-slate-400 italic">Not specified</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pincode" className="text-sm font-medium">Pincode / Zipcode</Label>
                    {isEditing ? (
                      <Input
                        id="pincode"
                        value={formData.pincode}
                        onChange={(e) => handleInputChange('pincode', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter pincode"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">
                        {formData.pincode || (
                          <span className="text-slate-400 italic">Not specified</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="text-sm font-medium">Address</Label>
                  {isEditing ? (
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      rows={3}
                      className="border-slate-300 focus:border-primary text-sm"
                      placeholder="Enter your complete address"
                    />
                  ) : (
                    <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 min-h-[60px] sm:min-h-[80px] text-sm">
                      {formData.address || (
                        <span className="text-slate-400 italic">Not specified</span>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Professional Information Tab */}
          <TabsContent value="professional">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="bg-slate-50/50 rounded-t-xl p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Building className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Professional Information
                </CardTitle>
                <p className="text-xs sm:text-sm text-slate-600">Share your professional background and expertise</p>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="space-y-2">
                    <Label htmlFor="specialization" className="text-sm font-medium">Specialization</Label>
                    {isEditing ? (
                      <Input
                        id="specialization"
                        value={formData.specialization}
                        onChange={(e) => handleInputChange('specialization', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter your specialization"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.specialization}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-sm font-medium">Experience</Label>
                    {isEditing ? (
                      <Select
                        value={formData.experience}
                        onValueChange={(value) => handleInputChange('experience', value)}
                      >
                        <SelectTrigger className="border-slate-300 focus:border-primary text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.experience}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentPosition" className="text-sm font-medium">Current Position</Label>
                    {isEditing ? (
                      <Input
                        id="currentPosition"
                        value={formData.currentPosition}
                        onChange={(e) => handleInputChange('currentPosition', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter your current position"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.currentPosition}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workingHospital" className="text-sm font-medium">Current Hospital/Clinic</Label>
                    {isEditing ? (
                      <Input
                        id="workingHospital"
                        value={formData.workingHospital}
                        onChange={(e) => handleInputChange('workingHospital', e.target.value)}
                        className="border-slate-300 focus:border-primary text-sm"
                        placeholder="Enter your current workplace"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 text-sm">{formData.workingHospital}</div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio" className="text-sm font-medium">Professional Bio</Label>
                  {isEditing ? (
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={4}
                      className="border-slate-300 focus:border-primary text-sm"
                      placeholder="Tell us about your professional background, achievements, and expertise..."
                    />
                  ) : (
                    <div className="px-3 py-2 bg-slate-50 rounded-md border border-slate-200 min-h-[100px] sm:min-h-[120px] text-sm">
                      {formData.bio || (
                        <span className="text-slate-400 italic">Not specified</span>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="bg-slate-50/50 rounded-t-xl p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Privacy Settings
                </CardTitle>
                <p className="text-xs sm:text-sm text-slate-600">Control who can see your information</p>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 rounded-lg">
                    <div className="min-w-0">
                      <Label className="text-sm font-medium">Profile Visibility</Label>
                      <p className="text-xs sm:text-sm text-slate-600">Who can see your profile</p>
                    </div>
                    {isEditing ? (
                      <Select
                        value={formData.profileVisibility}
                        onValueChange={(value) => handleInputChange('profileVisibility', value)}
                      >
                        <SelectTrigger className="w-full sm:w-40 border-slate-300 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Everyone</SelectItem>
                          <SelectItem value="members">Members Only</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Badge variant="outline" className="capitalize text-xs">{formData.profileVisibility}</Badge>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-3 sm:space-y-4">
                    <h4 className="font-medium text-sm sm:text-base">Contact Information Visibility</h4>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 rounded-lg">
                      <div className="min-w-0">
                        <Label className="text-sm font-medium">Show Email Address</Label>
                        <p className="text-xs sm:text-sm text-slate-600">Allow others to see your email</p>
                      </div>
                      {isEditing ? (
                        <Button
                          variant={formData.showEmail ? "default" : "outline"}
                          size="sm"
                          className="text-xs px-3 py-2 w-full sm:w-auto"
                          onClick={() => handleBooleanChange('showEmail', !formData.showEmail)}
                        >
                          {formData.showEmail ? "Visible" : "Hidden"}
                        </Button>
                      ) : (
                        <Badge variant={formData.showEmail ? "default" : "secondary"} className="text-xs">
                          {formData.showEmail ? "Visible" : "Hidden"}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 rounded-lg">
                      <div className="min-w-0">
                        <Label className="text-sm font-medium">Show Phone Number</Label>
                        <p className="text-xs sm:text-sm text-slate-600">Allow others to see your phone number</p>
                      </div>
                      {isEditing ? (
                        <Button
                          variant={formData.showPhone ? "default" : "outline"}
                          size="sm"
                          className="text-xs px-3 py-2 w-full sm:w-auto"
                          onClick={() => handleBooleanChange('showPhone', !formData.showPhone)}
                        >
                          {formData.showPhone ? "Visible" : "Hidden"}
                        </Button>
                      ) : (
                        <Badge variant={formData.showPhone ? "default" : "secondary"} className="text-xs">
                          {formData.showPhone ? "Visible" : "Hidden"}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <div className="space-y-4 sm:space-y-6">
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="bg-slate-50/50 rounded-t-xl p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Change Password
                  </CardTitle>
                  <p className="text-xs sm:text-sm text-slate-600">Update your account password</p>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 lg:p-8">
                  {isEditing ? (
                    <div className="space-y-4 sm:space-y-6 max-w-md">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword" className="text-sm font-medium">Current Password</Label>
                        <Input
                          id="currentPassword"
                          type="password"
                          value={formData.currentPassword}
                          onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                          className={`border-slate-300 focus:border-primary text-sm ${errors.currentPassword ? 'border-destructive' : ''}`}
                        />
                        {errors.currentPassword && <p className="text-xs text-destructive">{errors.currentPassword}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="newPassword" className="text-sm font-medium">New Password</Label>
                        <Input
                          id="newPassword"
                          type="password"
                          value={formData.newPassword}
                          onChange={(e) => handleInputChange('newPassword', e.target.value)}
                          className={`border-slate-300 focus:border-primary text-sm ${errors.newPassword ? 'border-destructive' : ''}`}
                        />
                        {errors.newPassword && <p className="text-xs text-destructive">{errors.newPassword}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirm New Password</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className={`border-slate-300 focus:border-primary text-sm ${errors.confirmPassword ? 'border-destructive' : ''}`}
                        />
                        {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword}</p>}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 sm:py-12">
                      <Shield className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 text-slate-300" />
                      <p className="text-sm text-slate-500">Click "Edit Profile" to change your password</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="bg-slate-50/50 rounded-t-xl p-4 sm:p-6">
                  <CardTitle className="text-lg sm:text-xl">Account Security</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 lg:p-8">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start sm:items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5 sm:mt-0" />
                        <div>
                          <p className="font-medium text-green-800 text-sm">Account Security Status</p>
                          <p className="text-xs sm:text-sm text-green-600">Your account is secure</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200 text-xs w-fit">Verified</Badge>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-600 space-y-1">
                      <p>Last password change: January 15, 2024</p>
                      <p>Last login: {new Date().toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
