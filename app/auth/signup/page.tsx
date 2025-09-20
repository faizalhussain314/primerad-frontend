"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ArrowRight,
  CheckCircle,
  Shield,
  Users,
  BookOpen,
  AlertCircle,
  User,
  Phone
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuthStore } from "@/store/auth.store";
import { useToast } from "@/components/ui/use-toast";
import primeradLog from "@/assets/primerad-log.png";
import Image from 'next/image';

const SignupPage = () => {
  const router = useRouter();
  const { toast } = useToast();
  
  // Auth store
  const { signup, isLoading, error, clearError, isAuthenticated } = useAuthStore();
  
  const [formData, setFormData] = useState({
    salutation: "",
    fname: "",
    lname: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    designation: "",
    acceptTerms: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear validation errors when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Clear API error when user makes changes
    if (error) {
      clearError();
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation errors
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (error) {
      clearError();
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    // Salutation validation
    if (!formData.salutation) {
      newErrors.salutation = "Salutation is required";
    }
    
    // First name validation
    if (!formData.fname.trim()) {
      newErrors.fname = "First name is required";
    } else if (formData.fname.trim().length < 2) {
      newErrors.fname = "First name must be at least 2 characters";
    }
    
    // Last name validation
    if (!formData.lname.trim()) {
      newErrors.lname = "Last name is required";
    } else if (formData.lname.trim().length < 2) {
      newErrors.lname = "Last name must be at least 2 characters";
    }
    
    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    // Mobile validation
    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number";
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Password must contain at least one uppercase letter, one lowercase letter, and one number";
    }
    
    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    // Designation validation
    if (!formData.designation) {
      newErrors.designation = "Designation is required";
    }
    
    // Terms acceptance validation
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = "You must accept the terms and conditions";
    }
    
    setValidationErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await signup({
        salutation: formData.salutation,
        fname: formData.fname.trim(),
        lname: formData.lname.trim(),
        email: formData.email.toLowerCase(),
        mobile: formData.mobile ,
        password: formData.password,
        designation: formData.designation,
      });
      
      toast({
        title: "Account Created Successfully! 🎉",
        description: "Your account has been created. Please login to continue.",
      });
      
      // Redirect to login page
      router.push('/auth/login');
      
    } catch (error: any) {
      toast({
        title: "Signup Failed",
        description: error.message || "Please check your information and try again.",
        variant: "destructive",
      });
    }
  };

  // Quick fill for testing
//   const handleQuickFill = () => {
//     setFormData({
//       salutation: "Dr.",
//       fname: "John",
//       lname: "Doe",
//       email: "john.doe@example.com",
//       mobile: "9876543210",
//       password: "Test123456",
//       confirmPassword: "Test123456",
//       designation: "Radiologist",
//       acceptTerms: true
//     });
//   };

  // Don't render if already authenticated
  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const salutations = ["Mr.", "Ms.", "Mrs.", "Dr.", "Prof."];
  const designations = [
    "Radiologist", 
    "Resident", 
    "Fellow", 
    "Consultant", 
    "Professor", 
    "Student", 
    "Technologist",
    "Other"
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Expert-Led Courses",
      description: "Learn from renowned radiologists and medical imaging experts"
    },
    {
      icon: Users,
      title: "Global Community", 
      description: "Connect with medical professionals from around the world"
    },
    {
      icon: Shield,
      title: "Certified Learning",
      description: "Earn recognized certificates and advance your medical career"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Image src={primeradLog} alt="PrimeRad Logo" />
          </div>
          <p className="text-muted-foreground">Advanced Medical Imaging Education Platform</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Side - Signup Form */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md space-y-6">
              <Card className="border-0 shadow-xl">
                <CardHeader className="space-y-1 pb-6">
                  <CardTitle className="text-2xl font-bold text-center">Create Account</CardTitle>
                  <p className="text-muted-foreground text-center">
                    Join the community of medical imaging professionals
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* API Error Alert */}
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {/* Quick Fill for Testing */}
                  {/* <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-blue-700 mb-2">🧪 Testing Helper:</p>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={handleQuickFill}
                      className="text-xs"
                      disabled={isLoading}
                    >
                      Fill Test Data
                    </Button>
                  </div> */}

                  <form onSubmit={handleSignup} className="space-y-4">
                    {/* Salutation Field */}
                    <div className="space-y-2">
                      <Label htmlFor="salutation">Salutation</Label>
                      <Select
                        value={formData.salutation}
                        onValueChange={(value) => handleSelectChange('salutation', value)}
                        disabled={isLoading}
                      >
                        <SelectTrigger className={validationErrors.salutation ? 'border-destructive' : ''}>
                          <SelectValue placeholder="Select salutation" />
                        </SelectTrigger>
                        <SelectContent>
                          {salutations.map((sal) => (
                            <SelectItem key={sal} value={sal}>{sal}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {validationErrors.salutation && (
                        <p className="text-sm text-destructive">{validationErrors.salutation}</p>
                      )}
                    </div>

                    {/* Name Fields - Side by Side */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="fname">First Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="fname"
                            name="fname"
                            type="text"
                            placeholder="John"
                            value={formData.fname}
                            onChange={handleInputChange}
                            className={`pl-10 ${validationErrors.fname ? 'border-destructive' : ''}`}
                            disabled={isLoading}
                          />
                        </div>
                        {validationErrors.fname && (
                          <p className="text-sm text-destructive">{validationErrors.fname}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="lname">Last Name</Label>
                        <Input
                          id="lname"
                          name="lname"
                          type="text"
                          placeholder="Doe"
                          value={formData.lname}
                          onChange={handleInputChange}
                          className={validationErrors.lname ? 'border-destructive' : ''}
                          disabled={isLoading}
                        />
                        {validationErrors.lname && (
                          <p className="text-sm text-destructive">{validationErrors.lname}</p>
                        )}
                      </div>
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john.doe@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`pl-10 ${validationErrors.email ? 'border-destructive' : ''}`}
                          disabled={isLoading}
                        />
                      </div>
                      {validationErrors.email && (
                        <p className="text-sm text-destructive">{validationErrors.email}</p>
                      )}
                    </div>

                    {/* Mobile Field */}
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          placeholder="9876543210"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          className={`pl-10 ${validationErrors.mobile ? 'border-destructive' : ''}`}
                          disabled={isLoading}
                          maxLength={10}
                        />
                      </div>
                      {validationErrors.mobile && (
                        <p className="text-sm text-destructive">{validationErrors.mobile}</p>
                      )}
                    </div>

                    {/* Designation Field */}
                    <div className="space-y-2">
                      <Label htmlFor="designation">Designation</Label>
                      <Select
                        value={formData.designation}
                        onValueChange={(value) => handleSelectChange('designation', value)}
                        disabled={isLoading}
                      >
                        <SelectTrigger className={validationErrors.designation ? 'border-destructive' : ''}>
                          <SelectValue placeholder="Select your designation" />
                        </SelectTrigger>
                        <SelectContent>
                          {designations.map((designation) => (
                            <SelectItem key={designation} value={designation}>{designation}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {validationErrors.designation && (
                        <p className="text-sm text-destructive">{validationErrors.designation}</p>
                      )}
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={handleInputChange}
                          className={`pl-10 pr-10 ${validationErrors.password ? 'border-destructive' : ''}`}
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          disabled={isLoading}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {validationErrors.password && (
                        <p className="text-sm text-destructive">{validationErrors.password}</p>
                      )}
                    </div>

                    {/* Confirm Password Field */}
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className={`pl-10 pr-10 ${validationErrors.confirmPassword ? 'border-destructive' : ''}`}
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          disabled={isLoading}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {validationErrors.confirmPassword && (
                        <p className="text-sm text-destructive">{validationErrors.confirmPassword}</p>
                      )}
                    </div>

                    {/* Terms & Conditions */}
                    <div className="space-y-2">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="acceptTerms"
                          name="acceptTerms"
                          checked={formData.acceptTerms}
                          onCheckedChange={(checked: boolean) => 
                            setFormData(prev => ({ ...prev, acceptTerms: checked as boolean }))
                          }
                          disabled={isLoading}
                          className="mt-1"
                        />
                        <Label htmlFor="acceptTerms" className="text-sm leading-5">
                          I agree to the{" "}
                          <Link href="/terms" className="text-primary hover:underline">
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link href="/privacy" className="text-primary hover:underline">
                            Privacy Policy
                          </Link>
                        </Label>
                      </div>
                      {validationErrors.acceptTerms && (
                        <p className="text-sm text-destructive">{validationErrors.acceptTerms}</p>
                      )}
                    </div>

                    {/* Signup Button */}
                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Creating Account...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          CREATE ACCOUNT
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      )}
                    </Button>
                  </form>

                  <Separator className="my-6" />

                  {/* Social Signup Options */}
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full" disabled={isLoading}>
                      <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Continue with Google
                    </Button>
                  </div>

                  {/* Login Link */}
                  <div className="text-center pt-4">
                    <p className="text-sm text-muted-foreground">
                      Already have an account?{" "}
                      <Link href="/auth/login" className="text-primary hover:underline font-medium">
                        Sign in here
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Indicators */}
              <div className="text-center space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <Shield className="h-4 w-4 text-success" />
                  <span className="text-sm text-muted-foreground">Secure Account Creation</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your personal information is protected with advanced encryption
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Features & Benefits */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-lg space-y-8">
              {/* Hero Section */}
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full flex items-center justify-center mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center">
                      <Users className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                  <div className="absolute bottom-8 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">
                  Join PrimeRad Community
                </h2>
                <p className="text-lg text-muted-foreground">
                  Connect with medical imaging professionals and advance your expertise
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-white/50 rounded-xl border">
                  <div className="text-2xl font-bold text-primary mb-1">15,000+</div>
                  <div className="text-sm text-muted-foreground">Members</div>
                </div>
                <div className="text-center p-6 bg-white/50 rounded-xl border">
                  <div className="text-2xl font-bold text-primary mb-1">50+</div>
                  <div className="text-sm text-muted-foreground">Countries</div>
                </div>
              </div>

              {/* Testimonial */}
              <Card className="bg-white/80 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm italic text-muted-foreground mb-2">
                        &quot;Joining PrimeRad was the best decision for my radiology career. The courses are world-class!&quot;
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">Dr. Sarah Wilson</span>
                        <Badge variant="outline" className="text-xs">Radiologist</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            © 2024 PrimeRad. All rights reserved. | 
            <Link href="/privacy" className="hover:underline ml-1">Privacy Policy</Link> | 
            <Link href="/terms" className="hover:underline ml-1">Terms of Service</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
