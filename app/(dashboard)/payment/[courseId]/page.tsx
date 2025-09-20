'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { 
  ArrowLeft, 
  Shield, 
  CreditCard, 
  Smartphone,
  Building,
  Wallet,
  Lock,
  Check,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";

// Define interface for enrollment data
interface EnrollmentData {
  courseId: string;
  courseName: string;
  category: string;
  plan: string;
  amount: number;
  originalAmount: number;
  isInstallment: boolean;
  fellowshipType?: string;
}

// Define interface for form data
interface FormData {
  email: string;
  phone: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

// Define interface for payment method
interface PaymentMethod {
  id: string;
  name: string;
  icon: any;
  description: string;
}

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const courseId = params.courseId as string;
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [enrollmentData, setEnrollmentData] = useState<EnrollmentData | null>(null);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: ""
  });

  // Extract enrollment data from URL parameters
  useEffect(() => {
    const courseIdParam = searchParams.get('courseId');
    const courseName = searchParams.get('courseName');
    const category = searchParams.get('category');
    const plan = searchParams.get('plan');
    const amount = searchParams.get('amount');
    const originalAmount = searchParams.get('originalAmount');
    const isInstallment = searchParams.get('isInstallment');
    const fellowshipType = searchParams.get('fellowshipType');

    if (courseIdParam && courseName && category && plan && amount && originalAmount) {
      setEnrollmentData({
        courseId: courseIdParam,
        courseName,
        category,
        plan,
        amount: parseInt(amount),
        originalAmount: parseInt(originalAmount),
        isInstallment: isInstallment === 'true',
        fellowshipType: fellowshipType || undefined
      });
    } else {
      // Redirect back to fellowship page if no enrollment data
      router.push('/fellowship');
    }
  }, [searchParams, router]);

  const paymentMethods: PaymentMethod[] = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: CreditCard,
      description: "Visa, Mastercard, American Express"
    },
    {
      id: "upi",
      name: "UPI",
      icon: Smartphone,
      description: "Pay using UPI ID or QR code"
    },
    {
      id: "netbanking",
      name: "Net Banking",
      icon: Building,
      description: "All major banks supported"
    },
    {
      id: "wallet",
      name: "Wallets",
      icon: Wallet,
      description: "Paytm, PhonePe, Google Pay"
    }
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const mockRazorpayPayment = () => {
    if (!enrollmentData) return;

    setIsProcessing(true);
    
    // Mock Razorpay payment
    setTimeout(() => {
      const options = {
        key: "rzp_test_mock_key", // Mock key
        amount: enrollmentData.amount * 100, // Amount in paise (INR smallest unit)
        currency: "INR",
        name: "PrimeRad",
        description: enrollmentData.courseName,
        order_id: `order_${Date.now()}`, // Mock order ID
        handler: function (response: any) {
          // Payment successful - redirect to success page with payment data
          const paymentData = {
            ...enrollmentData,
            paymentId: response.razorpay_payment_id || `pay_${Date.now()}`,
            orderId: response.razorpay_order_id || `order_${Date.now()}`,
            signature: response.razorpay_signature || "mock_signature"
          };

          // Convert to query params for Next.js navigation
          const successParams = new URLSearchParams({
            courseId: paymentData.courseId,
            courseName: paymentData.courseName,
            category: paymentData.category,
            plan: paymentData.plan,
            amount: paymentData.amount.toString(),
            originalAmount: paymentData.originalAmount.toString(),
            isInstallment: paymentData.isInstallment.toString(),
            paymentId: paymentData.paymentId,
            orderId: paymentData.orderId,
            signature: paymentData.signature,
            ...(paymentData.fellowshipType && { fellowshipType: paymentData.fellowshipType })
          });

          router.push(`/payment/success/${courseId}?${successParams.toString()}`);
        },
        prefill: {
          name: formData.cardholderName,
          email: formData.email,
          contact: formData.phone
        },
        theme: {
          color: "#3B82F6"
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          }
        }
      };

      // Mock Razorpay behavior
      console.log("Razorpay Options:", options);
      
      // Simulate successful payment after 2 seconds
      setTimeout(() => {
        options.handler({
          razorpay_payment_id: `pay_${Date.now()}`,
          razorpay_order_id: `order_${Date.now()}`,
          razorpay_signature: "mock_signature"
        });
      }, 2000);
      
    }, 1000);
  };

  const handlePayment = () => {
    if (!formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in your email and phone number",
        variant: "destructive"
      });
      return;
    }

    if (selectedPaymentMethod === "card") {
      if (!formData.cardNumber || !formData.expiryDate || !formData.cvv || !formData.cardholderName) {
        toast({
          title: "Missing Card Details",
          description: "Please fill in all card details",
          variant: "destructive"
        });
        return;
      }
    }

    mockRazorpayPayment();
  };

  const handleBack = () => {
    router.back();
  };

  // Show loading state while enrollment data is being processed
  if (!enrollmentData) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading payment details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Complete Your Payment</h1>
          <p className="text-muted-foreground">Secure checkout powered by Razorpay</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payment Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div key={method.id}>
                        <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                          <RadioGroupItem value={method.id} id={method.id} />
                          <Icon className="h-5 w-5" />
                          <div className="flex-1">
                            <div className="font-medium">{method.name}</div>
                            <div className="text-sm text-muted-foreground">{method.description}</div>
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </RadioGroup>

              {/* Card Details Form */}
              {selectedPaymentMethod === "card" && (
                <div className="mt-6 space-y-4 p-4 border rounded-lg bg-muted/20">
                  <h4 className="font-semibold">Card Details</h4>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label htmlFor="cardholderName">Cardholder Name</Label>
                      <Input
                        id="cardholderName"
                        placeholder="Dr. John Doe"
                        value={formData.cardholderName}
                        onChange={(e) => handleInputChange("cardholderName", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange("cardNumber", formatCardNumber(e.target.value))}
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input
                          id="expiryDate"
                          placeholder="MM/YY"
                          value={formData.expiryDate}
                          onChange={(e) => handleInputChange("expiryDate", formatExpiryDate(e.target.value))}
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={(e) => handleInputChange("cvv", e.target.value.replace(/\D/g, ''))}
                          maxLength={4}
                          type="password"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* UPI Form */}
              {selectedPaymentMethod === "upi" && (
                <div className="mt-6 space-y-4 p-4 border rounded-lg bg-muted/20">
                  <h4 className="font-semibold">UPI Details</h4>
                  <div>
                    <Label htmlFor="upiId">UPI ID</Label>
                    <Input
                      id="upiId"
                      placeholder="yourname@paytm"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Security Notice */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-primary">Secure Payment</h4>
                  <p className="text-sm text-primary/80">
                    Your payment information is encrypted and secure. We don't store your card details.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium line-clamp-2">{enrollmentData.courseName}</h4>
                <p className="text-sm text-muted-foreground">
                  {enrollmentData.fellowshipType && `${enrollmentData.fellowshipType.charAt(0).toUpperCase()}${enrollmentData.fellowshipType.slice(1)} Fellowship`}
                </p>
                <p className="text-sm text-muted-foreground">
                  Category: {enrollmentData.category === "consultants" ? "Consultants" : "Students"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {enrollmentData.isInstallment ? "First installment" : "Full course access"}
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Course Price</span>
                  <span className="line-through text-muted-foreground">₹{enrollmentData.originalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discounted Price</span>
                  <span>₹{enrollmentData.amount.toLocaleString('en-IN')}</span>
                </div>
                {enrollmentData.isInstallment && (
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Remaining Amount</span>
                    <span>₹{(enrollmentData.originalAmount - enrollmentData.amount).toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>₹{enrollmentData.amount.toLocaleString('en-IN')}</span>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : `Pay ₹${enrollmentData.amount.toLocaleString('en-IN')}`}
              </Button>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>30-day money-back guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Instant access after payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Lifetime course access</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
