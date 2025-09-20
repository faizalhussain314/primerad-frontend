import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, Users, Award, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/hero-medical.jpg';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Medical Technology"
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>
      
      {/* Content - Compact Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        {/* Compact Badge */}
        <Badge className="mb-4 bg-white/20 text-white border-none px-3 py-1">
          <Users className="h-3 w-3 mr-1" />
          5,000+ Students
        </Badge>
        
        {/* Compact Headline */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Master Advanced
          <span className="block text-blue-400">Radiology</span>
        </h1>
        
        {/* Compact Description */}
        <p className="text-lg md:text-xl mb-6 opacity-90 max-w-2xl mx-auto">
          Expert-led fellowship programs in MSK MRI and Spine Imaging with real patient cases.
        </p>
        
        {/* Compact Stats */}
        <div className="flex justify-center gap-4 mb-8 text-sm">
          <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1">
            <Clock className="h-3 w-3" />
            <span>500+ Hours</span>
          </div>
          <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1">
            <Award className="h-3 w-3" />
            <span>Expert Faculty</span>
          </div>
        </div>
        
        {/* Compact CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/fellowship">
              <Play className="h-4 w-4 mr-2" />
              Start Learning
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
            <Link href="/free-resources">
              Free Preview
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
