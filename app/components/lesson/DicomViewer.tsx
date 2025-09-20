'use client';

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { AlertCircle, RefreshCw, ZoomIn, ZoomOut, RotateCcw, Maximize } from "lucide-react";
import { CourseImage } from "@/types/dicom";

interface DicomViewerProps {
  image: CourseImage;
  onComplete: (imageId: string) => void;
}

export const DicomViewer: React.FC<DicomViewerProps> = ({ image, onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentSlice, setCurrentSlice] = useState(50);
  const [zoom, setZoom] = useState(100);
  const [windowLevel, setWindowLevel] = useState(50);
  const [windowWidth, setWindowWidth] = useState(400);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (Math.random() > 0.7) {
        setHasError(true);
        setErrorMessage('HTTP error! status: 401');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [image.id]);

  const handleRetry = () => {
    setIsLoading(true);
    setHasError(false);
    
    setTimeout(() => {
      setIsLoading(false);
      if (Math.random() > 0.9) {
        setHasError(true);
        setErrorMessage('HTTP error! status: 401');
      }
    }, 1000);
  };

  const resetView = () => {
    setZoom(100);
    setWindowLevel(50);
    setWindowWidth(400);
    setCurrentSlice(50);
  };

  if (isLoading) {
    return (
      <CardContent className="p-0 h-full">
        <div className="w-full h-full flex items-center justify-center bg-gray-900">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-lg font-medium">Loading DICOM Image...</p>
            <p className="text-sm text-gray-300 mt-2">Please wait while we load the medical image</p>
          </div>
        </div>
      </CardContent>
    );
  }

  if (hasError) {
    return (
      <CardContent className="p-0 h-full">
        <div className="w-full h-full flex items-center justify-center bg-gray-50">
          <div className="text-center max-w-md mx-auto p-8">
            <div className="w-16 h-16 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Error Loading DICOM
            </h3>
            <p className="text-gray-600 mb-6">
              {errorMessage || 'Failed to load the medical image. Please try again.'}
            </p>
            <Button
              onClick={handleRetry}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 mx-auto transition-colors duration-200"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </Button>
          </div>
        </div>
      </CardContent>
    );
  }

  return (
    <CardContent className="p-0 h-full">
      <div className="relative w-full h-full bg-black flex">
        <div className="flex-1 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="w-96 h-96 bg-gray-800 rounded-lg mx-auto mb-4 relative overflow-hidden border border-gray-600">
                <div className="absolute inset-4 bg-gradient-to-br from-gray-300 to-gray-600 rounded">
                  <div className="absolute inset-8 bg-gray-200 rounded-full opacity-20"></div>
                  <div className="absolute inset-12 bg-white rounded-full opacity-10"></div>
                  <div className="absolute top-1/3 left-1/3 w-12 h-8 bg-gray-400 opacity-30 rounded"></div>
                  <div className="absolute top-1/2 left-1/4 w-16 h-6 bg-gray-500 opacity-25 rounded"></div>
                </div>
                
                <div className="absolute top-2 left-2 text-xs">
                  <div className="bg-black/70 px-2 py-1 rounded">
                    Patient: Anonymous
                  </div>
                </div>
                <div className="absolute top-2 right-2 text-xs">
                  <div className="bg-black/70 px-2 py-1 rounded">
                    Slice: {currentSlice}/100
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 text-xs">
                  <div className="bg-black/70 px-2 py-1 rounded">
                    {image.dicomId}
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 text-xs">
                  <div className="bg-black/70 px-2 py-1 rounded">
                    {zoom}%
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-2 mt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                  onClick={() => setZoom(Math.max(50, zoom - 25))}
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                  onClick={() => setZoom(Math.min(300, zoom + 25))}
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                  onClick={resetView}
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                >
                  <Maximize className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="w-64 bg-gray-900 text-white p-4 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Slice Position</label>
              <input
                type="range"
                min="1"
                max="100"
                value={currentSlice}
                onChange={(e) => setCurrentSlice(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs mt-1 text-gray-400">
                <span>1</span>
                <span>{currentSlice}</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Zoom Level</label>
              <input
                type="range"
                min="50"
                max="300"
                value={zoom}
                onChange={(e) => setZoom(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs mt-1 text-gray-400">
                <span>50%</span>
                <span>{zoom}%</span>
                <span>300%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Window Level</label>
              <input
                type="range"
                min="0"
                max="100"
                value={windowLevel}
                onChange={(e) => setWindowLevel(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs mt-1 text-gray-400">
                <span>0</span>
                <span>{windowLevel}</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Window Width</label>
              <input
                type="range"
                min="100"
                max="800"
                value={windowWidth}
                onChange={(e) => setWindowWidth(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs mt-1 text-gray-400">
                <span>100</span>
                <span>{windowWidth}</span>
                <span>800</span>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-700">
              <Button
                variant="secondary"
                size="sm"
                className="w-full bg-gray-700 hover:bg-gray-600 text-white"
                onClick={resetView}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset View
              </Button>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <h4 className="text-sm font-semibold mb-2">Image Information</h4>
              <div className="space-y-1 text-xs text-gray-300">
                <div><span className="text-gray-400">Study:</span> MRI Knee</div>
                <div><span className="text-gray-400">Series:</span> T2 Sagittal</div>
                <div><span className="text-gray-400">TE:</span> 85ms</div>
                <div><span className="text-gray-400">TR:</span> 3500ms</div>
                <div><span className="text-gray-400">Slice:</span> 3mm</div>
                <div><span className="text-gray-400">ID:</span> {image.dicomId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  );
};
