'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { 
  CheckCircle, 
  Download, 
  Mail, 
  Calendar,
  BookOpen,
  ArrowRight,
  Share,
  MessageSquare
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Define interface for payment data
interface PaymentData {
  courseId: string;
  courseName: string;
  category: string;
  plan: string;
  amount: number;
  originalAmount: number;
  isInstallment: boolean;
  paymentId: string;
  orderId: string;
  signature: string;
  fellowshipType?: string;
}

export default function PaymentSuccessPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const courseId = params.courseId as string;
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);

  // Extract payment data from URL parameters
  useEffect(() => {
    const courseIdParam = searchParams.get('courseId');
    const courseName = searchParams.get('courseName');
    const category = searchParams.get('category');
    const plan = searchParams.get('plan');
    const amount = searchParams.get('amount');
    const originalAmount = searchParams.get('originalAmount');
    const isInstallment = searchParams.get('isInstallment');
    const paymentId = searchParams.get('paymentId');
    const orderId = searchParams.get('orderId');
    const signature = searchParams.get('signature');
    const fellowshipType = searchParams.get('fellowshipType');

    if (courseIdParam && courseName && category && plan && amount && originalAmount && paymentId && orderId && signature) {
      setPaymentData({
        courseId: courseIdParam,
        courseName,
        category,
        plan,
        amount: parseInt(amount),
        originalAmount: parseInt(originalAmount),
        isInstallment: isInstallment === 'true',
        paymentId,
        orderId,
        signature,
        fellowshipType: fellowshipType || undefined
      });
    } else {
      // Redirect back to fellowship page if no payment data
      router.push('/fellowship');
    }
  }, [searchParams, router]);

  const handleStartLearning = () => {
    router.push(`/course/${courseId}`);
  };

  const handleViewCourses = () => {
    router.push('/courses');
  };

  const handleDownloadReceipt = () => {
    // Mock receipt download functionality
    console.log('Downloading receipt for payment:', paymentData?.paymentId);
    // You can implement actual receipt generation/download here
  };

  const handleJoinCommunity = () => {
    // Mock community join functionality
    console.log('Joining community for course:', courseId);
    // You can implement actual community navigation here
  };

  const handleShareAchievement = () => {
    // Mock share functionality
    if (navigator.share && paymentData) {
      navigator.share({
        title: `I just enrolled in ${paymentData.courseName}!`,
        text: `I'm excited to start my journey with PrimeRad's ${paymentData.courseName}`,
        url: window.location.origin
      }).catch((error) => console.log('Error sharing:', error));
    } else {
      // Fallback for browsers that don't support Web Share API
      if (paymentData) {
        const shareText = `I just enrolled in ${paymentData.courseName} at PrimeRad!`;
        navigator.clipboard.writeText(shareText);
        // You could show a toast notification here
      }
    }
  };

  // Show loading state while payment data is being processed
  if (!paymentData) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 text-center mt-5">
        <div className="space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Processing payment confirmation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 text-center mt-5">
      {/* Success Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Payment Successful!</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Congratulations! You've successfully enrolled in the course. Welcome to PrimeRad!
        </p>
      </div>

      {/* Payment Details Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2">
            <Mail className="h-5 w-5" />
            Enrollment Confirmation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Course Info */}
          <div className="text-left">
            <h3 className="font-semibold text-lg mb-2">{paymentData.courseName}</h3>
            {/* Show category and fellowship type if available */}
            {paymentData.category && (
              <p className="text-sm text-muted-foreground mb-2">
                Category: {paymentData.category === "consultants" ? "Consultants" : "Students"}
              </p>
            )}
            {paymentData.fellowshipType && (
              <p className="text-sm text-muted-foreground mb-4">
                Fellowship: {paymentData.fellowshipType.charAt(0).toUpperCase() + paymentData.fellowshipType.slice(1)}
              </p>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Payment ID:</span>
                <div className="font-mono font-medium">{paymentData.paymentId}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Order ID:</span>
                <div className="font-mono font-medium">{paymentData.orderId}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Amount Paid:</span>
                <div className="font-semibold">₹{paymentData.amount.toLocaleString('en-IN')}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Payment Date:</span>
                <div>{new Date().toLocaleDateString('en-IN')}</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Enrollment Status */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Badge className="bg-success/10 text-success border-success/20">
                Enrolled Successfully
              </Badge>
              {paymentData.isInstallment && (
                <Badge variant="outline">
                  Installment 1 of 2 Paid
                </Badge>
              )}
            </div>

            {paymentData.isInstallment && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <h4 className="font-semibold text-amber-800">Next Payment Due</h4>
                    <p className="text-amber-700 text-sm">
                      Your second installment of ₹{(paymentData.originalAmount - paymentData.amount).toLocaleString('en-IN')} is due in 30 days.
                      We'll send you a reminder before the due date.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Separator />

          {/* Next Steps */}
          <div className="text-left space-y-4">
            <h4 className="font-semibold">What's Next?</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </div>
                <div>
                  <p className="font-medium">Check your email</p>
                  <p className="text-sm text-muted-foreground">
                    We've sent a confirmation email with your course details and access instructions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <div>
                  <p className="font-medium">Access your course</p>
                  <p className="text-sm text-muted-foreground">
                    Your course is now available in your dashboard. Start learning immediately!
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <div>
                  <p className="font-medium">Join the community</p>
                  <p className="text-sm text-muted-foreground">
                    Connect with fellow students and instructors in our exclusive forum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Button 
          className="w-full"
          onClick={handleStartLearning}
        >
          <BookOpen className="mr-2 h-4 w-4" />
          Start Learning
        </Button>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={handleDownloadReceipt}
        >
          <Download className="mr-2 h-4 w-4" />
          Download Receipt
        </Button>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={handleJoinCommunity}
        >
          <MessageSquare className="mr-2 h-4 w-4" />
          Join Community
        </Button>
      </div>

      {/* Additional Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
        <Button variant="ghost" onClick={handleViewCourses}>
          View My Courses
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <Button variant="ghost" onClick={handleShareAchievement}>
          <Share className="mr-2 h-4 w-4" />
          Share Achievement
        </Button>
      </div>

      {/* Support */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <p className="text-sm text-primary">
            Need help? Contact our support team at{" "}
            <a href="mailto:support@primerad.com" className="underline hover:no-underline">
              support@primerad.com
            </a>{" "}
            or visit our help center.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
