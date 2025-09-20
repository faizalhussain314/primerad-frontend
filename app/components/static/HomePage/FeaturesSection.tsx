import Image from 'next/image';
import Link from 'next/link';
import { 
  BookOpen, 
  Users, 
  Award, 
  Clock, 
  Video, 
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import fellowshipMRI from '@/assets/fellowship-mri.jpg';
import fellowshipSpine from '@/assets/fellowship-spine.jpg';

const FeaturesSection = () => {
  const programs = [
    {
      id: 1,
      title: "MSK MRI Fellowship",
      description: "Master musculoskeletal MRI with 200+ real cases and expert mentorship.",
      image: fellowshipMRI,
      duration: "9 months",
      enrolled: 1247,
      rating: 4.9,
      price: "$999"
    },
    {
      id: 2,
      title: "Spine Imaging Fellowship",
      description: "Comprehensive spine imaging from anatomy to complex pathology.",
      image: fellowshipSpine,
      duration: "6 months",
      enrolled: 892,
      rating: 4.8,
      price: "$799"
    }
  ];

  const features = [
    { icon: Video, title: "Interactive Cases", description: "Real patient DICOM studies" },
    { icon: Users, title: "Expert Faculty", description: "Top medical institutions" },
    { icon: Award, title: "Certification", description: "Recognized credentials" },
    { icon: Clock, title: "Flexible Learning", description: "Learn at your pace" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      {/* Compact Container */}
      <div className="max-w-6xl mx-auto px-6">
        {/* Compact Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Fellowship Programs
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Advance your radiology career with our comprehensive fellowship programs.
          </p>
        </div>

        {/* Compact Programs Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {programs.map((program) => (
            <Card key={program.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-3 left-3 text-white">
                  <div className="flex items-center gap-1 text-sm mb-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{program.rating}</span>
                    <span className="opacity-75">• {program.enrolled.toLocaleString()} students</span>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {program.description}
                </p>
                
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{program.duration}</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{program.price}</span>
                </div>
                
                <Button asChild className="w-full">
                  <Link href={`/fellowship/${program.id}`}>
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Compact Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <feature.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-xs">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Compact CTA */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-2">Ready to Start?</h3>
          <p className="mb-6 opacity-90">Join thousands advancing their radiology careers.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Link href="/fellowship">
                Browse Programs
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Link href="/free-resources">
                Free Resources
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
