'use client';

import React from 'react';
import { CourseImage } from '@/types/dicom';
import { Card, CardContent } from '@/components/ui/card';

interface DicomViewerProps {
  image: CourseImage;
  onComplete: (imageId: string) => void;
}

export const DicomViewer: React.FC<DicomViewerProps> = ({ image, onComplete }) => {
  return (
    <CardContent className="p-4 h-full">
      <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
        <div className="text-white text-center">
          <div className="mb-4">
            <div className="w-16 h-16 bg-primary/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-semibold mb-2">DICOM Image Viewer</h3>
          <p className="text-sm text-gray-300 mb-4">
            DICOM ID: {image.dicomId}
          </p>
          <div className="space-y-2 text-left max-w-sm mx-auto">
            <div className="bg-gray-800 p-2 rounded text-xs">
              <span className="text-gray-400">Patient:</span> Anonymous
            </div>
            <div className="bg-gray-800 p-2 rounded text-xs">
              <span className="text-gray-400">Study:</span> MRI Knee
            </div>
            <div className="bg-gray-800 p-2 rounded text-xs">
              <span className="text-gray-400">Series:</span> T2 Sagittal
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            Placeholder DICOM viewer - Integrate with actual DICOM library
          </div>
        </div>
      </div>
    </CardContent>
  );
};
