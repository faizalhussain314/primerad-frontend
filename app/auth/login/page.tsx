"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuthStore } from "@/store/auth.store";
import { useToast } from "@/components/ui/use-toast";
import primeradLog from "@/assets/primerad-log.png";
import Image from 'next/image';

const LoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/dashboard';
  const { toast } = useToast();
  
  // Auth store
  const { login, isLoading, error, clearError, isAuthenticated } = useAuthStore();
  
  const [formData, setFormData] = useState({
    email: "moses.sharma@gmail.com", // Pre-filled for testing
    password: "vidocto@123", // Pre-filled for testing
    rememberMe: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});

  // Redirect if already authenticated
 // In your login component, update this part:

// Redirect if already authenticated
useEffect(() => {
  if (isAuthenticated) {
    const redirectTo = searchParams.get('redirect') || '/dashboard';
    console.log('Already authenticated, redirecting to:', redirectTo);
    router.replace(redirectTo);
  }
}, [isAuthenticated, router, searchParams]);

// And update the login success handler:
// const handleLogin = async (e: React.FormEvent) => {
//   e.preventDefault();
  
//   if (!validateForm()) return;
  
//   try {
//     await login({
//       email: formData.email,
//       password: formData.password,
//     });
    
//     toast({
//       title: "Login Successful",
//       description: "Welcome back!",
//     });
    
//     // Get redirect URL from search params or default to dashboard
//     const redirectTo = searchParams.get('redirect') || '/dashboard';
//     router.replace(redirectTo);
    
//   } catch (error: any) {
//     toast({
//       title: "Login Failed",
//       description: error.message || "Please check your credentials and try again.",
//       variant: "destructive",
//     });
//   }
// };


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

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    setValidationErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await login({
        email: formData.email,
        password: formData.password,
      });
      
      toast({
        title: "Login Successful",
        description: "Welcome back! Redirecting to dashboard...",
      });
      
      // Router will handle redirect via useEffect
      
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Please check your credentials and try again.",
        variant: "destructive",
      });
    }
  };

  // Quick login for testing
  const handleQuickLogin = () => {
    setFormData({
      email: "moses.sharma@gmail.com",
      password: "vidocto@123",
      rememberMe: false
    });
  };

  // Don't render if already authenticated (prevents flash)
  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const features = [
    {
      icon: BookOpen,
      title: "Access Premium Content",
      description: "Unlock exclusive fellowship programs and educational resources"
    },
    {
      icon: Users,
      title: "Expert Community", 
      description: "Connect with leading radiologists and medical professionals"
    },
    {
      icon: Shield,
      title: "Secure Learning",
      description: "Your progress and certificates are safely stored"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
               <Image src={primeradLog} alt="Description" />
          </div>
          <p className="text-muted-foreground">Advanced Medical Imaging Education Platform</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Side - Login Form */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md space-y-6">
              <Card className="border-0 shadow-xl">
                <CardHeader className="space-y-1 pb-6">
                  <CardTitle className="text-2xl font-bold text-center">Welcome Back</CardTitle>
                  <p className="text-muted-foreground text-center">
                    Sign in to continue your learning journey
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

                  {/* Quick Login for Testing */}
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-blue-700 mb-2">🧪 Testing Credentials:</p>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={handleQuickLogin}
                      className="text-xs"
                      disabled={isLoading}
                    >
                      Fill Test Credentials
                    </Button>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4">
                    {/* Email Field */}
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="moses.sharma@gmail.com"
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

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="rememberMe"
                          name="rememberMe"
                          checked={formData.rememberMe}
                          onCheckedChange={(checked: boolean) => 
                            setFormData(prev => ({ ...prev, rememberMe: checked as boolean }))
                          }
                          disabled={isLoading}
                        />
                        <Label htmlFor="rememberMe" className="text-sm">Remember me</Label>
                      </div>
                      <Link 
                        href="/forgot-password" 
                        className="text-sm text-primary hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    {/* Login Button */}
                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Signing In...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          LOG IN
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      )}
                    </Button>
                  </form>

                  <Separator className="my-6" />

                  {/* Social Login Options */}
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

                  {/* Sign Up Link */}
                  <div className="text-center pt-4">
                    <p className="text-sm text-muted-foreground">
                      Don&apos;t have an account?{" "}
                      <Link href="/signup" className="text-primary hover:underline font-medium">
                        Sign up here
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Indicators */}
              <div className="text-center space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <Shield className="h-4 w-4 text-success" />
                  <span className="text-sm text-muted-foreground">Secure SSL Encryption</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your data is protected with industry-standard security measures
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
                      <BookOpen className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                  <div className="absolute bottom-8 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">
                  Master Medical Imaging
                </h2>
                <p className="text-lg text-muted-foreground">
                  Join thousands of medical professionals advancing their careers with PrimeRad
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
                  <div className="text-sm text-muted-foreground">Active Learners</div>
                </div>
                <div className="text-center p-6 bg-white/50 rounded-xl border">
                  <div className="text-2xl font-bold text-primary mb-1">95%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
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
                        &quot;PrimeRad transformed my understanding of MSK imaging. The fellowship program is exceptional!&quot;
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">Dr. Michael Johnson</span>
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

export default LoginPage;
