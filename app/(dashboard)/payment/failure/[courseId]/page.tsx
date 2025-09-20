'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { 
  XCircle, 
  RefreshCw, 
  ArrowLeft, 
  MessageSquare,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Define interface for payment data
interface PaymentData {
  courseId: string;
  courseName: string;
  category: string;
  plan: string;
  amount: number;
  originalAmount: number;
  isInstallment: boolean;
  fellowshipType?: string;
  errorCode?: string;
  errorMessage?: string;
}

export default function PaymentFailurePage() {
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
    const fellowshipType = searchParams.get('fellowshipType');
    const errorCode = searchParams.get('errorCode');
    const errorMessage = searchParams.get('errorMessage');

    if (courseIdParam && courseName && category && plan && amount && originalAmount) {
      setPaymentData({
        courseId: courseIdParam,
        courseName,
        category,
        plan,
        amount: parseInt(amount),
        originalAmount: parseInt(originalAmount),
        isInstallment: isInstallment === 'true',
        fellowshipType: fellowshipType || undefined,
        errorCode: errorCode || undefined,
        errorMessage: errorMessage || undefined
      });
    } else {
      // Redirect back to fellowship page if no payment data
      router.push('/fellowship');
    }
  }, [searchParams, router]);

  const commonIssues = [
    "Insufficient funds in your account",
    "Card limit exceeded",
    "Incorrect card details",
    "Network connectivity issues",
    "Bank server temporarily down"
  ];

  const handleRetryPayment = () => {
    if (paymentData) {
      // Reconstruct the payment URL with the original enrollment data
      const paymentParams = new URLSearchParams({
        courseId: paymentData.courseId,
        courseName: paymentData.courseName,
        category: paymentData.category,
        plan: paymentData.plan,
        amount: paymentData.amount.toString(),
        originalAmount: paymentData.originalAmount.toString(),
        isInstallment: paymentData.isInstallment.toString(),
        ...(paymentData.fellowshipType && { fellowshipType: paymentData.fellowshipType })
      });

      router.push(`/payment/${courseId}?${paymentParams.toString()}`);
    } else {
      // Fallback to enrollment page if no payment data
      router.push(`/course/${courseId}/enroll`);
    }
  };

  const handleBackToCourses = () => {
    router.push('/fellowship');
  };

  const handleContactSupport = () => {
    // Open email client with pre-filled support email
    const subject = encodeURIComponent('Payment Issue - Need Assistance');
    const body = encodeURIComponent(
      `Hi Support Team,\n\nI encountered an issue while trying to make a payment for:\n\nCourse: ${paymentData?.courseName || 'N/A'}\nAmount: ₹${paymentData?.amount?.toLocaleString('en-IN') || 'N/A'}\nError Code: ${paymentData?.errorCode || 'N/A'}\nError Message: ${paymentData?.errorMessage || 'N/A'}\nTime: ${new Date().toLocaleString()}\n\nPlease help me resolve this issue.\n\nThank you.`
    );
    
    window.location.href = `mailto:support@primerad.com?subject=${subject}&body=${body}`;
  };

  // Show loading state while payment data is being processed
  if (!paymentData) {
    return (
      <div className="max-w-2xl mx-auto space-y-8 text-center mt-5">
        <div className="space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading payment details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 text-center mt-5">
      {/* Failure Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-destructive/10 rounded-full mb-4">
          <XCircle className="h-8 w-8 text-destructive" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Payment Failed</h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          We couldn't process your payment. Don't worry, no amount has been charged from your account.
        </p>
      </div>

      {/* Error Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Transaction Failed
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-left">
            <h3 className="font-semibold mb-2">{paymentData.courseName}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Amount:</span>
                <div className="font-semibold">₹{paymentData.amount.toLocaleString('en-IN')}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Transaction Time:</span>
                <div>{new Date().toLocaleString('en-IN')}</div>
              </div>
              {paymentData.category && (
                <div>
                  <span className="text-muted-foreground">Category:</span>
                  <div className="font-medium">
                    {paymentData.category === "consultants" ? "Consultants" : "Students"}
                  </div>
                </div>
              )}
              {paymentData.plan && (
                <div>
                  <span className="text-muted-foreground">Payment Plan:</span>
                  <div className="font-medium">
                    {paymentData.isInstallment ? "Installment Plan" : "Full Payment"}
                  </div>
                </div>
              )}
            </div>

            {/* Error Details if available */}
            {(paymentData.errorCode || paymentData.errorMessage) && (
              <div className="mt-4 p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                <div className="space-y-1">
                  {paymentData.errorCode && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Error Code:</span>
                      <span className="font-mono font-medium ml-2 text-destructive">
                        {paymentData.errorCode}
                      </span>
                    </div>
                  )}
                  {paymentData.errorMessage && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Error Message:</span>
                      <span className="ml-2 text-destructive">
                        {paymentData.errorMessage}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Common Issues */}
      <Card>
        <CardHeader>
          <CardTitle>Common Issues & Solutions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-left">
            {commonIssues.map((issue, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-muted-foreground rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm">{issue}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <h4 className="font-semibold text-sm mb-2">Quick Solutions:</h4>
            <div className="text-left space-y-2 text-sm text-muted-foreground">
              <p>• Check your card details and try again</p>
              <p>• Ensure you have sufficient balance</p>
              <p>• Try a different payment method</p>
              <p>• Check your internet connection</p>
              <p>• Contact your bank if the issue persists</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button className="w-full" onClick={handleRetryPayment}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
        <Button variant="outline" className="w-full" onClick={handleBackToCourses}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Courses
        </Button>
      </div>

      {/* Alternative Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
        <Button 
          variant="ghost" 
          onClick={() => router.push(`/course/${courseId}/enroll`)}
        >
          Change Payment Plan
        </Button>
        <Button variant="ghost" onClick={handleContactSupport}>
          Contact Support
        </Button>
      </div>

      {/* Support */}
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <MessageSquare className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-left">
              <h4 className="font-semibold text-amber-800 mb-1">Need Help?</h4>
              <p className="text-amber-700 text-sm">
                If you continue to face issues, please contact our support team at{" "}
                <button 
                  onClick={handleContactSupport}
                  className="underline hover:no-underline font-medium"
                >
                  support@primerad.com
                </button>{" "}
                or call us at{" "}
                <a href="tel:+911234567890" className="underline hover:no-underline font-medium">
                  +91 12345 67890
                </a>
              </p>
              <p className="text-amber-600 text-xs mt-2">
                Our support team is available 24/7 to help you with payment issues.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
