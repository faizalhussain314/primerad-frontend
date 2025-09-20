'use client';

import { useState } from "react";
import { useRouter } from 'next/navigation';
import { 
  CreditCard, 
  Check, 
  Star,
  Crown,
  Zap,
  Users,
  Clock,
  Award,
  X,
  Calendar,
  AlertTriangle,
  Gift,
  Wallet,
  Copy,
  Download,
  Eye,
  RefreshCw,
  DollarSign,
  TrendingUp,
  Share,
  Phone,
  Mail,
  ExternalLink,
  ArrowRight,
  Receipt,
  FileText
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

export default function SubscriptionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [referralCode] = useState("PRIME2024MSK");
  const [copiedCode, setCopiedCode] = useState(false);

  // Mock payment/purchase data
  const paymentHistory = [
    {
      id: 1,
      fellowshipName: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
      category: "Consultants",
      totalAmount: 250000,
      paidAmount: 250000,
      paymentType: "full" as const,
      status: "completed" as const,
      purchaseDate: "2024-01-15",
      nextInstallmentDate: null,
      paymentId: "pay_123456789",
      orderId: "order_987654321"
    },
    {
      id: 2,
      fellowshipName: "PrimeRad Spine Imaging Fellowship | Batch 1",
      category: "Students",
      totalAmount: 200000,
      paidAmount: 150000,
      paymentType: "installment" as const,
      status: "active" as const,
      purchaseDate: "2024-02-01",
      nextInstallmentDate: "2024-03-01",
      remainingAmount: 50000,
      paymentId: "pay_234567890",
      orderId: "order_876543210",
      installmentNumber: 1,
      totalInstallments: 2
    },
    {
      id: 3,
      fellowshipName: "PrimeRad Cardiac MRI Interpretation",
      category: "Students",
      totalAmount: 180000,
      paidAmount: 100000,
      paymentType: "installment" as const,
      status: "overdue" as const,
      purchaseDate: "2024-01-01",
      nextInstallmentDate: "2024-02-15",
      remainingAmount: 80000,
      paymentId: "pay_345678901",
      orderId: "order_765432109",
      installmentNumber: 1,
      totalInstallments: 2,
      overdueBy: 15
    }
  ];

  const walletData = {
    balance: 5000,
    transactions: [
      {
        id: 1,
        type: "credit" as const,
        amount: 10000,
        description: "Wallet top-up by support team",
        date: "2024-01-20",
        reference: "TOP001"
      },
      {
        id: 2,
        type: "debit" as const,
        amount: 5000,
        description: "Used for Fellowship enrollment",
        date: "2024-01-22",
        reference: "USE001"
      }
    ]
  };

  const referralData = {
    totalReferred: 5,
    totalEarned: 12500,
    pendingAmount: 2500,
    referrals: [
      {
        id: 1,
        friendName: "Dr. John Doe",
        enrolledCourse: "MSK MRI Fellowship",
        status: "completed" as const,
        rewardAmount: 2500,
        dateReferred: "2024-01-10",
        dateCompleted: "2024-01-15"
      },
      {
        id: 2,
        friendName: "Dr. Jane Smith",
        enrolledCourse: "Spine Imaging Fellowship",
        status: "completed" as const,
        rewardAmount: 2500,
        dateReferred: "2024-01-20",
        dateCompleted: "2024-01-25"
      },
      {
        id: 3,
        friendName: "Dr. Mike Johnson",
        enrolledCourse: "Cardiac MRI Fellowship",
        status: "pending" as const,
        rewardAmount: 2500,
        dateReferred: "2024-02-01",
        dateCompleted: null
      }
    ]
  };

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopiedCode(true);
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard",
      });
      setTimeout(() => setCopiedCode(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the code manually",
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'active':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'overdue':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const formatAmount = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handlePayNow = (purchaseId: number) => {
    // Navigate to payment page or handle payment
    router.push(`/payment/${purchaseId}`);
  };

  const handleViewDetails = (purchaseId: number) => {
    router.push(`/subscription/purchase/${purchaseId}`);
  };

  const handleDownloadReceipt = (purchaseId: number) => {
    toast({
      title: "Downloading receipt",
      description: "Your receipt will be downloaded shortly.",
    });
    // Implement download logic
  };

  const handleShareReferral = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join PrimeRad Academy',
        text: `Join PrimeRad Academy with my referral code: ${referralCode}`,
        url: `${window.location.origin}/fellowship?ref=${referralCode}`
      });
    } else {
      copyReferralCode();
    }
  };

  const handleContactSupport = () => {
    router.push('/support');
  };

  return (
    <div className="min-h-screen w-full bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 space-y-4 sm:space-y-6 lg:space-y-8">
        
        {/* Page Header */}
        <div className="text-center space-y-3 sm:space-y-4">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground leading-tight">
            Payment Dashboard
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            Manage your payments, track purchases, and earn rewards through referrals
          </p>
        </div>

        {/* Quick Stats - Mobile Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <Card className="w-full">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0">
                  <Award className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Active Fellowships</p>
                  <p className="text-xl sm:text-2xl font-bold">
                    {paymentHistory.filter(p => p.status === 'active' || p.status === 'completed').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0">
                  <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Overdue Payments</p>
                  <p className="text-xl sm:text-2xl font-bold text-amber-600">
                    {paymentHistory.filter(p => p.status === 'overdue').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0">
                  <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Wallet Balance</p>
                  <p className="text-xl sm:text-2xl font-bold text-green-600">
                    {formatAmount(walletData.balance)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0">
                  <Gift className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Referral Earnings</p>
                  <p className="text-xl sm:text-2xl font-bold text-purple-600">
                    {formatAmount(referralData.totalEarned)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="purchases" className="space-y-4 sm:space-y-6">
          {/* Mobile-Responsive Tab Navigation */}
          <div className="bg-white rounded-lg border border-slate-200 p-1 sm:p-2">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-slate-50 gap-1 h-auto">
              <TabsTrigger 
                value="purchases" 
                className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2 sm:py-3"
              >
                <span className="hidden sm:inline">My Purchases</span>
                <span className="sm:hidden">Purchases</span>
              </TabsTrigger>
              <TabsTrigger 
                value="installments" 
                className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2 sm:py-3"
              >
                Installments
              </TabsTrigger>
              <TabsTrigger 
                value="wallet" 
                className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2 sm:py-3"
              >
                Wallet
              </TabsTrigger>
              <TabsTrigger 
                value="referrals" 
                className="data-[state=active]:bg-white text-xs sm:text-sm px-2 sm:px-4 py-2 sm:py-3"
              >
                Referrals
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Purchases Tab */}
          <TabsContent value="purchases">
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
                  Purchase History
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  {paymentHistory.map((purchase) => (
                    <div key={purchase.id} className="border rounded-lg p-4 space-y-3 sm:space-y-4">
                      {/* Header Section */}
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-base sm:text-lg mb-2 leading-tight">
                            {purchase.fellowshipName}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                            <span>Category: {purchase.category}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>Purchased: {formatDate(purchase.purchaseDate)}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>Payment: {purchase.paymentType === 'full' ? 'Full Payment' : 'Installment'}</span>
                          </div>
                        </div>
                        <Badge className={`${getStatusColor(purchase.status)} shrink-0 text-xs`}>
                          {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                        </Badge>
                      </div>

                      {/* Amount Details */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                        <div>
                          <p className="text-xs sm:text-sm text-muted-foreground mb-1">Total Amount</p>
                          <p className="font-semibold text-sm sm:text-base">{formatAmount(purchase.totalAmount)}</p>
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm text-muted-foreground mb-1">Paid Amount</p>
                          <p className="font-semibold text-success text-sm sm:text-base">{formatAmount(purchase.paidAmount)}</p>
                        </div>
                        {purchase.remainingAmount && (
                          <div className="col-span-2 sm:col-span-1">
                            <p className="text-xs sm:text-sm text-muted-foreground mb-1">Remaining</p>
                            <p className="font-semibold text-amber-600 text-sm sm:text-base">{formatAmount(purchase.remainingAmount)}</p>
                          </div>
                        )}
                      </div>

                      {/* Progress Bar for Installments */}
                      {purchase.paymentType === 'installment' && (
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs sm:text-sm text-muted-foreground">Payment Progress</span>
                            <span className="text-xs sm:text-sm font-medium">
                              {purchase.installmentNumber}/{purchase.totalInstallments} installments
                            </span>
                          </div>
                          <Progress 
                            value={(purchase.installmentNumber! / purchase.totalInstallments!) * 100} 
                            className="h-2"
                          />
                        </div>
                      )}

                      {/* Footer with IDs and Actions */}
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
                          <p>Payment ID: <span className="font-mono">{purchase.paymentId}</span></p>
                          <p>Order ID: <span className="font-mono">{purchase.orderId}</span></p>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs px-2 sm:px-3"
                            onClick={() => handleDownloadReceipt(purchase.id)}
                          >
                            <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Receipt</span>
                            <span className="sm:hidden">PDF</span>
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs px-2 sm:px-3"
                            onClick={() => handleViewDetails(purchase.id)}
                          >
                            <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">View Details</span>
                            <span className="sm:hidden">Details</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Installments Tab */}
          <TabsContent value="installments">
            <div className="space-y-4 sm:space-y-6">
              {/* Overdue Installments */}
              {paymentHistory.filter(p => p.status === 'overdue').length > 0 && (
                <Card className="border-destructive/20 bg-destructive/5">
                  <CardHeader className="p-4 sm:p-6">
                    <CardTitle className="flex items-center gap-2 text-destructive text-lg sm:text-xl">
                      <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5" />
                      Overdue Installments
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6">
                    {paymentHistory.filter(p => p.status === 'overdue').map((installment) => (
                      <div key={installment.id} className="border rounded-lg p-4 bg-white">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-base leading-tight mb-2">{installment.fellowshipName}</h4>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              Due: {formatDate(installment.nextInstallmentDate!)} 
                              <span className="text-destructive ml-2">
                                (Overdue by {installment.overdueBy} days)
                              </span>
                            </p>
                          </div>
                          <div className="text-right sm:text-right">
                            <p className="font-bold text-lg sm:text-xl text-destructive mb-2">
                              {formatAmount(installment.remainingAmount!)}
                            </p>
                            <Button 
                              size="sm" 
                              className="w-full sm:w-auto"
                              onClick={() => handlePayNow(installment.id)}
                            >
                              Pay Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Upcoming Installments */}
              <Card>
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                    Upcoming Installments
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  {paymentHistory.filter(p => p.status === 'active' && p.nextInstallmentDate).map((installment) => (
                    <div key={installment.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold text-base leading-tight mb-2">{installment.fellowshipName}</h4>
                          <p className="text-xs sm:text-sm text-muted-foreground">
                            Next payment due: {formatDate(installment.nextInstallmentDate!)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg sm:text-xl mb-2">
                            {formatAmount(installment.remainingAmount!)}
                          </p>
                          <Button size="sm" variant="outline" className="w-full sm:w-auto text-xs">
                            Schedule Payment
                          </Button>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          Installment {installment.installmentNumber! + 1} of {installment.totalInstallments}
                        </span>
                        <Button 
                          size="sm" 
                          className="w-full sm:w-auto"
                          onClick={() => handlePayNow(installment.id)}
                        >
                          Pay Early
                        </Button>
                      </div>
                    </div>
                  ))}

                  {paymentHistory.filter(p => p.status === 'active' && p.nextInstallmentDate).length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="text-sm">No upcoming installments</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Wallet Balance */}
              <Card>
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Wallet className="h-4 w-4 sm:h-5 sm:w-5" />
                    Wallet Balance
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                  <div className="text-center">
                    <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                      {formatAmount(walletData.balance)}
                    </p>
                    <p className="text-sm text-muted-foreground">Available Balance</p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-amber-800 mb-1 text-sm sm:text-base">Add Funds</h4>
                        <p className="text-xs sm:text-sm text-amber-700 mb-3 leading-relaxed">
                          To add funds to your wallet, contact our support team with your payment details.
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Phone className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                            <span>+91 98765 43210</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Mail className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                            <span>support@primerad.com</span>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="mt-3 w-full sm:w-auto"
                          onClick={handleContactSupport}
                        >
                          Contact Support
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Transaction History */}
              <Card>
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="text-lg sm:text-xl">Transaction History</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-3">
                    {walletData.transactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 ${
                          transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {transaction.type === 'credit' ? (
                            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                          ) : (
                            <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-red-600" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-xs sm:text-sm leading-tight mb-1">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(transaction.date)} • Ref: {transaction.reference}
                          </p>
                        </div>
                        <div className={`font-semibold text-sm sm:text-base shrink-0 ${
                          transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'credit' ? '+' : '-'}{formatAmount(transaction.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals">
            <div className="space-y-4 sm:space-y-6">
              {/* Referral Program Info */}
              <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                    <div className="bg-purple-100 p-3 sm:p-4 rounded-xl shrink-0 w-fit">
                      <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-2">
                        Refer a Friend & Earn ₹2,500
                      </h3>
                      <p className="text-sm sm:text-base text-purple-700 mb-4 leading-relaxed">
                        Share your referral code and earn rewards when your friends enroll in any fellowship program!
                      </p>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <div className="flex items-center bg-white border-2 border-purple-200 rounded-lg px-3 sm:px-4 py-2">
                          <span className="font-mono font-bold text-purple-800 text-sm sm:text-base mr-2 sm:mr-3">{referralCode}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={copyReferralCode}
                            className="p-1 h-5 w-5 sm:h-6 sm:w-6"
                          >
                            <Copy className="h-3 w-3 sm:h-4 sm:w-4" />
                          </Button>
                        </div>
                        {copiedCode && (
                          <span className="text-xs sm:text-sm text-green-600">Copied!</span>
                        )}
                      </div>
                    </div>
                    <Button 
                      className="bg-purple-600 hover:bg-purple-700 w-full sm:w-auto"
                      onClick={handleShareReferral}
                    >
                      <Share className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Share Code</span>
                      <span className="sm:hidden">Share</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Referral Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <Card>
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="bg-blue-100 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    </div>
                    <p className="text-xl sm:text-2xl font-bold mb-1">{referralData.totalReferred}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Friends Referred</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="bg-green-100 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                    </div>
                    <p className="text-xl sm:text-2xl font-bold mb-1">{formatAmount(referralData.totalEarned)}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Total Earned</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="bg-amber-100 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
                    </div>
                    <p className="text-xl sm:text-2xl font-bold mb-1">{formatAmount(referralData.pendingAmount)}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Pending Rewards</p>
                  </CardContent>
                </Card>
              </div>

              {/* Referral History */}
              <Card>
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="text-lg sm:text-xl">Referral History</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-4">
                    {referralData.referrals.map((referral) => (
                      <div key={referral.id} className="border rounded-lg p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-sm sm:text-base truncate">{referral.friendName}</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                Enrolled in {referral.enrolledCourse}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-base sm:text-lg">{formatAmount(referral.rewardAmount)}</p>
                            <Badge className={`${getStatusColor(referral.status)} text-xs mt-1`}>
                              {referral.status.charAt(0).toUpperCase() + referral.status.slice(1)}
                            </Badge>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t flex flex-col gap-1 sm:flex-row sm:justify-between text-xs sm:text-sm text-muted-foreground">
                          <span>Referred: {formatDate(referral.dateReferred)}</span>
                          {referral.dateCompleted && (
                            <span>Completed: {formatDate(referral.dateCompleted)}</span>
                          )}
                        </div>
                      </div>
                    ))}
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
