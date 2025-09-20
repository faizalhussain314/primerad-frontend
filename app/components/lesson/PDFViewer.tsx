import React from 'react';
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ZoomIn, ZoomOut, Download } from "lucide-react";

export const PDFViewer: React.FC = () => (
  <div className="bg-gray-100 rounded-lg p-4 min-h-[600px]">
    <div className="bg-white rounded shadow-lg mx-auto max-w-4xl p-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Lesson Notes: Complex Meniscal Tears</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm">100%</span>
          <Button variant="outline" size="sm">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Separator className="mb-6" />
      <div className="prose max-w-none">
        <h3>Introduction</h3>
        <p>Complex meniscal tears represent advanced pathology that requires careful evaluation and interpretation on MRI...</p>
        
        <h3>Classification</h3>
        <ul>
          <li>Bucket handle tears</li>
          <li>Root tears (anterior and posterior)</li>
          <li>Radial tears</li>
          <li>Complex degenerative tears</li>
        </ul>

        <h3>MRI Findings</h3>
        <p>Key imaging features to identify include:</p>
        <ul>
          <li>Displaced meniscal fragments</li>
          <li>Fluid-filled gaps</li>
          <li>Associated secondary signs</li>
        </ul>
      </div>
    </div>
  </div>
);
