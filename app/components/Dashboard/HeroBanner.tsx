import type { StaticImageData } from "next/image";
import Image from "next/image";
import { Calendar, Play, ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroBannerProps {
  type: "welcome" | "advertisement";
  backgroundImage: string | StaticImageData;
  userName?: string;
  progress?: {
    current: number;
    total: number;
    percentage: number;
  };
  weekInfo?: {
    current: number;
    total: number;
  };
  advertisement?: {
    title: string;
    subtitle: string;
    description: string;
    ctaText: string;
    ctaSecondaryText?: string;
    badge?: string;
    features?: string[];
    price?: {
      original: string;
      discounted: string;
      currency: string;
    };
  };
  onPrimaryAction: () => void;
  onSecondaryAction?: () => void;
}

// Helper function to check if image is StaticImageData
const isStaticImageData = (image: string | StaticImageData): image is StaticImageData => {
  return typeof image === 'object' && image !== null && 'src' in image;
};

// Helper function to get image source
const getImageSrc = (image: string | StaticImageData): string => {
  return isStaticImageData(image) ? image.src : image;
};

const HeroBanner = ({
  type,
  backgroundImage,
  userName,
  progress,
  weekInfo,
  advertisement,
  onPrimaryAction,
  onSecondaryAction
}: HeroBannerProps) => {
  const renderWelcomeBanner = () => (
    <div className="relative h-full flex items-center p-4 sm:p-8 lg:p-12">
      <div className="text-primary-foreground max-w-full lg:max-w-3xl">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4">
          <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/20 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium">
            Welcome back! 👋
          </div>
          {weekInfo && (
            <div className="flex items-center gap-1 text-xs sm:text-sm bg-white/10 backdrop-blur-sm px-2 py-1 sm:px-3 sm:py-1 rounded-full">
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
              Week {weekInfo.current} of {weekInfo.total}
            </div>
          )}
        </div>
        
        <h1 className="text-2xl sm:text-2xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
          Continue Your Journey,
          <br />
          <span className="text-accent-foreground">{userName}</span>
        </h1>
        
        <p className="text-sm sm:text-lg lg:text-lg opacity-90 mb-2 sm:mb-8 leading-relaxed">
          You're making excellent progress in your radiology fellowship. 
          <br className="hidden sm:block" />Keep up the momentum and master new imaging techniques today!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Button
            onClick={onPrimaryAction}
            className="bg-white text-primary px-6 py-3 sm:px-8 sm:py-4 rounded-sm sm:rounded-xl hover:text-white font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Play className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
            Resume Learning
          </Button>
          
          {onSecondaryAction && (
            <Button
              onClick={onSecondaryAction}
              variant="outline"
              className="border-2 border-none text-white px-6 py-4 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 bg-white/10 backdrop-blur-sm lg:hidden"
            >
              {/* Fixed: Added optional chaining for progress */}
              <div className="text-xl sm:text-2xl lg:text-2xl font-bold text-white mb-1">
                {progress?.percentage ?? 0}%
              </div>
              <div className="text-xs sm:text-sm text-white/80">Overall Progress</div>
            </Button>
          )}
        </div>
      </div>
      
      {/* Progress indicator - Fixed: Added proper conditional check */}
      {progress && (
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 bg-white/10 backdrop-blur-sm rounded-xl lg:rounded-2xl p-3 sm:p-4 lg:p-6 text-center hidden lg:block">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
            {progress.percentage}%
          </div>
          <div className="text-xs sm:text-sm text-white/80">Overall Progress</div>
        </div>
      )}
    </div>
  );

  const renderAdvertisementBanner = () => {
    if (!advertisement) return null;

    return (
      <div className="relative h-full flex items-center p-6 sm:p-8 lg:p-12">
        <div className="text-primary-foreground max-w-full lg:max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4">
            {advertisement.badge && (
              <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium w-fit">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                {advertisement.badge}
              </Badge>
            )}
          </div>
          
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
            {advertisement.title}
            <br />
            <span className="text-accent-foreground">{advertisement.subtitle}</span>
          </h1>
          
          <p className="text-sm sm:text-lg lg:text-xl opacity-90 mb-6 sm:mb-8 leading-relaxed">
            {advertisement.description}
          </p>

          {/* Features list */}
          {advertisement.features && advertisement.features.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6 sm:mb-8">
              {advertisement.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm sm:text-base">
                  <Star className="h-4 w-4 text-accent fill-accent" />
                  <span className="opacity-90">{feature}</span>
                </div>
              ))}
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
            <Button
              onClick={onPrimaryAction}
              className="bg-white text-primary px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {advertisement.ctaText}
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            {advertisement.ctaSecondaryText && onSecondaryAction && (
              <Button
                onClick={onSecondaryAction}
                variant="outline"
                className="border-2 border-white/30 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 bg-transparent"
              >
                {advertisement.ctaSecondaryText}
              </Button>
            )}
          </div>
        </div>
        
        {/* Pricing indicator for advertisements */}
        {advertisement.price && (
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 bg-white/10 backdrop-blur-sm rounded-xl lg:rounded-2xl p-3 sm:p-4 lg:p-6 text-center">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm sm:text-base text-white/60 line-through">
                {advertisement.price.currency}{advertisement.price.original}
              </span>
            </div>
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
              {advertisement.price.currency}{advertisement.price.discounted}
            </div>
            <div className="text-xs sm:text-sm text-white/80">Limited Time</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative min-h-[280px] sm:min-h-[320px] lg:min-h-[360px] rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg lg:shadow-large bg-gradient-to-r from-primary via-primary/90 to-accent mt-4 sm:mt-6">
      <div className="absolute inset-0">
        {/* Option 1: Using Next.js Image component (Recommended) */}
        <Image
          src={backgroundImage}
          alt={type === "welcome" ? "Medical Technology" : "Course Advertisement"}
          fill
          className="object-cover opacity-20"
          priority
        />
        
        {/* Option 2: Using regular img tag with helper function (Alternative) */}
        {/* 
        <img 
          src={getImageSrc(backgroundImage)} 
          alt={type === "welcome" ? "Medical Technology" : "Course Advertisement"}
          className="w-full h-full object-cover opacity-20"
        />
        */}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-accent/90" />
      
      {type === "welcome" ? renderWelcomeBanner() : renderAdvertisementBanner()}
    </div>
  );
};

export default HeroBanner;
