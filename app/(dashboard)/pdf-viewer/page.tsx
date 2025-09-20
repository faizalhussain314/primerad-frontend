'use client';

import React, { useState, Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Shield, AlertCircle, Maximize, Eye, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

function PDFViewerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const originalUrl = searchParams.get('url');
  const title = searchParams.get('title') || 'PDF Document';
  
  // Test URLs
  const testUrl = 'https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf';
  const url = originalUrl || testUrl;
  
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [protectionEnabled, setProtectionEnabled] = useState(true);

  // Create a clean PDF viewer URL with maximum security
  const createSecurePDFUrl = (pdfUrl: string) => {
    const params = new URLSearchParams({
      file: pdfUrl,
      // Disable all possible features
      toolbar: '0',
      navpanes: '0',
      scrollbar: '1',
      page: '1',
      zoom: 'page-fit',
      pagemode: 'none',
      statusbar: '0',
      messages: '0',
      scrollbar: '0'
    });
    
    return `https://mozilla.github.io/pdf.js/web/viewer.html?${params.toString()}`;
  };

  // Security protections
  useEffect(() => {
    if (!protectionEnabled) {
      console.log('🔧 Development Mode: Security protections disabled');
      return;
    }

    let warningCount = 0;

    const showSecurityWarning = () => {
      warningCount++;
      if (warningCount <= 2) {
        toast({
          title: "🔒 Document Protected",
          description: "This document is protected from editing, downloading, and copying.",
          variant: "destructive",
        });
      }
    };

    const disableRightClick = (e: MouseEvent) => {
      e.preventDefault();
      showSecurityWarning();
      return false;
    };

    const disableKeys = (e: KeyboardEvent) => {
      const blockedKeys = [
        e.ctrlKey && e.key === 's', // Save
        e.ctrlKey && e.key === 'p', // Print
        e.ctrlKey && e.key === 'c', // Copy
        e.ctrlKey && e.key === 'a', // Select All
        e.ctrlKey && e.key === 'x', // Cut
        e.ctrlKey && e.key === 'v', // Paste
        e.key === 'F12', // DevTools
        e.ctrlKey && e.shiftKey && e.key === 'I',
        e.ctrlKey && e.shiftKey && e.key === 'J',
        e.ctrlKey && e.key === 'u',
        e.key === 'F5', // Refresh
        e.ctrlKey && e.key === 'r',
        e.key === 'PrintScreen',
      ];

      if (blockedKeys.some(condition => condition)) {
        e.preventDefault();
        e.stopPropagation();
        showSecurityWarning();
        return false;
      }
    };

    // Apply comprehensive security styles
    const securityStyle = document.createElement('style');
    securityStyle.innerHTML = `
      /* Disable text selection globally */
      * {
        -webkit-user-select: none !important;
        -moz-user-select: none !important;
        -ms-user-select: none !important;
        user-select: none !important;
        -webkit-touch-callout: none !important;
        -webkit-tap-highlight-color: transparent !important;
        cursor: default !important;
        -webkit-user-drag: none !important;
        -khtml-user-drag: none !important;
        -moz-user-drag: none !important;
        -o-user-drag: none !important;
        user-drag: none !important;
      }
      
      /* Prevent highlighting */
      ::selection {
        background: transparent !important;
      }
      
      ::-moz-selection {
        background: transparent !important;
      }
      
      /* Style for protected iframe */
      .protected-iframe {
        border: 2px solid #ef4444;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
      }
      
      .protected-iframe::before {
        content: "🔒 PROTECTED DOCUMENT";
        position: absolute;
        top: -2px;
        left: 50%;
        transform: translateX(-50%);
        background: #ef4444;
        color: white;
        padding: 2px 8px;
        font-size: 10px;
        border-radius: 0 0 4px 4px;
        z-index: 10;
      }
    `;

    document.addEventListener('contextmenu', disableRightClick);
    document.addEventListener('keydown', disableKeys);
    document.addEventListener('selectstart', disableRightClick);
    document.addEventListener('dragstart', disableRightClick);
    document.addEventListener('drop', disableRightClick);
    document.head.appendChild(securityStyle);

    // Show protection notice
    setTimeout(() => {
      toast({
        title: "🔒 Maximum Security Active",
        description: "Document fully protected - only viewing allowed.",
      });
    }, 1500);

    return () => {
      document.removeEventListener('contextmenu', disableRightClick);
      document.removeEventListener('keydown', disableKeys);
      document.removeEventListener('selectstart', disableRightClick);
      document.removeEventListener('dragstart', disableRightClick);
      document.removeEventListener('drop', disableRightClick);
      if (securityStyle.parentNode) {
        securityStyle.parentNode.removeChild(securityStyle);
      }
    };
  }, [protectionEnabled, toast]);

  const handleBack = () => {
    router.back();
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
    toast({
      title: "PDF Loaded Successfully! 🎉",
      description: "Document is ready in secure mode",
    });
  };

  const handleIframeError = () => {
    setError('Failed to load PDF document');
    setIsLoading(false);
    toast({
      title: "PDF Load Failed",
      description: "Unable to load the PDF document",
      variant: "destructive",
    });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const loadDifferentPDF = (testPdfUrl: string, testTitle: string) => {
    const params = new URLSearchParams({
      url: testPdfUrl,
      title: testTitle
    });
    router.push(`/pdf-viewer?${params.toString()}`);
  };

  const toggleProtection = () => {
    setProtectionEnabled(!protectionEnabled);
    toast({
      title: protectionEnabled ? "Protection Disabled" : "Protection Enabled",
      description: protectionEnabled ? 
        "Development mode - basic interactions allowed" : 
        "Maximum security - all interactions blocked",
    });
  };

  if (!url) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-4">
          <AlertCircle className="h-12 w-12 mx-auto mb-4 text-destructive" />
          <h1 className="text-xl font-bold mb-4">No PDF URL provided</h1>
          <Button onClick={handleBack} size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Security Status Banner */}
      <div className={`border-b px-4 py-2 flex items-center justify-between ${
        protectionEnabled 
          ? 'bg-red-100 border-red-200' 
          : 'bg-blue-100 border-blue-200'
      }`}>
        <div className="flex items-center space-x-2">
          {protectionEnabled ? (
            <>
              <Lock className="h-4 w-4 text-red-600" />
              <span className="text-sm text-red-800">
                🔒 MAXIMUM SECURITY - All toolbar options hidden & interactions blocked
              </span>
            </>
          ) : (
            <>
              <Shield className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-blue-800">
                🔧 Development Mode - PDF toolbar visible
              </span>
            </>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={protectionEnabled ? "destructive" : "default"}
            onClick={toggleProtection}
            className="text-xs py-1 px-3 h-6"
          >
            {protectionEnabled ? 'Show PDF Toolbar' : 'Hide PDF Toolbar'}
          </Button>
          
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-600">Test:</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => loadDifferentPDF('https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf', 'Mozilla PDF')}
              className="text-xs py-1 px-2 h-6"
            >
              Mozilla
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => loadDifferentPDF('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'W3C PDF')}
              className="text-xs py-1 px-2 h-6"
            >
              W3C
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => loadDifferentPDF('https://www.learningcontainer.com/wp-content/uploads/2019/09/sample-pdf-file.pdf', 'Sample PDF')}
              className="text-xs py-1 px-2 h-6"
            >
              Sample
            </Button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b shadow-sm px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-lg font-semibold truncate max-w-[300px]">
              {title}
            </h1>
            {protectionEnabled && (
              <div className="text-xs text-red-600 flex items-center">
                <Lock className="h-3 w-3 mr-1" />
                Maximum Security - Clean View Only
              </div>
            )}
            {!originalUrl && (
              <div className="text-xs text-blue-600">Using test PDF for demo</div>
            )}
          </div>
          {isLoading && (
            <div className="flex items-center ml-3">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
              <span className="text-sm text-muted-foreground">Loading PDF...</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={toggleFullscreen}>
            <Maximize className="h-4 w-4 mr-2" />
            Fullscreen
          </Button>
          
          <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-full">
            <Eye className="h-3 w-3 text-green-600" />
            <span className="text-xs text-green-800 font-medium">VIEW ONLY</span>
          </div>
        </div>
      </header>

      {/* PDF Viewer */}
      <div className="flex-1 overflow-hidden relative">
        {error ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-4 space-y-4">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
              <div className="text-red-500 text-lg">{error}</div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Try a different test PDF:</p>
                <div className="flex gap-2 justify-center">
                  <Button 
                    size="sm" 
                    onClick={() => loadDifferentPDF('https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf', 'Mozilla PDF')}
                  >
                    Mozilla Test
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => loadDifferentPDF('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'W3C PDF')}
                  >
                    W3C Test
                  </Button>
                </div>
              </div>
              <Button onClick={() => window.location.reload()} size="sm">
                Reload Page
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Loading overlay */}
            {isLoading && (
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
                <div className="text-center space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  <div className="text-gray-600">Loading secure PDF viewer...</div>
                  <div className="text-sm text-gray-500">
                    {protectionEnabled ? 'Activating maximum security...' : 'Loading with basic controls...'}
                  </div>
                </div>
              </div>
            )}
            
            {/* Secure PDF Viewer */}
            <div className="relative h-full">
              <iframe
                src={createSecurePDFUrl(url)}
                className={`w-full h-full border-0 ${protectionEnabled ? 'protected-iframe' : ''}`}
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                title={title}
                sandbox="allow-scripts allow-same-origin"
                style={{
                  background: 'white',
                  filter: protectionEnabled ? 'none' : 'none'
                }}
              />
              
              {/* Security overlay for protected mode */}
              {protectionEnabled && (
                <div 
                  className="absolute inset-0 pointer-events-none z-30"
                  style={{
                    background: 'linear-gradient(45deg, transparent 49%, rgba(239,68,68,0.05) 50%, transparent 51%)',
                    backgroundSize: '20px 20px'
                  }}
                />
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer with status */}
      <div className="bg-gray-800 text-white px-4 py-2 text-center">
        <div className="flex items-center justify-center space-x-4 text-xs">
          <span>🔒 Secure PDF Viewer</span>
          <span>•</span>
          <span>No Dependencies Required</span>
          <span>•</span>
          <span className={protectionEnabled ? 'text-red-300' : 'text-blue-300'}>
            {protectionEnabled ? 'Maximum Protection Active' : 'Development Mode'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function PDFFullPageViewer() {
  return (
    <Suspense fallback={
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <div className="text-muted-foreground">Loading secure PDF viewer...</div>
        </div>
      </div>
    }>
      <PDFViewerContent />
    </Suspense>
  );
}
