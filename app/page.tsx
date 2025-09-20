import type { Metadata } from 'next';
import HeroSection from '@/components/static/HomePage/HeroSection';
import FeaturesSection from '@/components/static/HomePage/FeaturesSection';
import AboutSection from '@/components/static/HomePage/AboutSection';
import Header from './components/static/Layout/Header';

export const metadata: Metadata = {
  title: 'PrimeRad Academy - Advanced Radiology Fellowship Programs',
  description: 'Master radiology with comprehensive fellowship programs in MSK MRI, Spine Imaging, and advanced diagnostic techniques. Join thousands of radiologists advancing their careers.',
  keywords: 'radiology fellowship, MSK MRI, spine imaging, medical education, diagnostic imaging',
  openGraph: {
    title: 'PrimeRad Academy - Advanced Radiology Fellowship',
    description: 'Comprehensive radiology fellowship programs with expert faculty and real patient cases.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Section 1: Hero Section */}
       <Header />
      <HeroSection />
      
      {/* Section 2: Features/Programs Section */}
      <FeaturesSection />
      
      {/* Section 3: About/Why Choose Us Section */}
      <AboutSection />
    </main>
  );
}
