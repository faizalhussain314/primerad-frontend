import Image from 'next/image';
import Link from 'next/link';
import { Users, Award, BookOpen, Globe, ArrowRight, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import aboutImage from '@/assets/hero-medical.jpg';

const AboutSection = () => {
  const stats = [
    { icon: Users, value: "5,000+", label: "Students" },
    { icon: Award, value: "50+", label: "Faculty" },
    { icon: BookOpen, value: "1,000+", label: "Hours" },
    { icon: Globe, value: "75+", label: "Countries" }
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Mayo Clinic",
      content: "The MSK MRI fellowship transformed my diagnostic confidence completely.",
      rating: 5
    },
    {
      name: "Dr. Michael Rodriguez", 
      role: "Johns Hopkins",
      content: "Outstanding content quality and teaching methodology.",
      rating: 5
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Compact Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Leading Radiology Education
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Advancing radiology education through expert-led programs since 2018.
          </p>
        </div>

        {/* Compact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">
                  <stat.icon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Compact About Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 items-center">
          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
            <Image
              src={aboutImage}
              alt="Medical education"
              fill
              className="object-cover"
            />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Expert-Led Learning
            </h3>
            <p className="text-gray-600 mb-4">
              Our programs bridge the gap between academic knowledge and clinical practice 
              through interactive cases and expert mentorship.
            </p>
            <p className="text-gray-600 mb-6">
              Join radiologists from leading institutions who trust our comprehensive 
              fellowship programs to advance their careers.
            </p>
            <Button asChild>
              <Link href="/about">
                Learn More
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Compact Testimonials */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{testimonial.name}</div>
                    <div className="text-gray-600 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Final CTA - Compact */}
        <div className="text-center bg-gray-900 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-2">Start Your Journey</h3>
          <p className="mb-6 opacity-90">
            Explore free resources or enroll in a fellowship program today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/fellowship">
                View Programs
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
