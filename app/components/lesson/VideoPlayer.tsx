import React from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlayCircle, Pause, Volume2, Settings, Maximize } from "lucide-react";

interface VideoPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentTime: number;
  duration: number;
  volume: number;
  formatTime: (seconds: number) => string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  isPlaying,
  setIsPlaying,
  currentTime,
  duration,
  volume,
  formatTime
}) => (
  <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
    <iframe
      src="https://player.vimeo.com/video/347119375?autoplay=0&loop=0&muted=0"
      className="w-full h-full"
      frameBorder="0"
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      title="Lesson Video"
    />
    
    {/* Optional overlay controls */}
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity">
      <div className="flex items-center justify-between text-white text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Volume2 className="h-4 w-4" />
            <span>Vimeo Player</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.open("https://vimeo.com/347119375", "_blank")}
          >
            <Maximize className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  </div>
);
