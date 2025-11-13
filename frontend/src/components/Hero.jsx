import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-amber-50">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.15) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      {/* Animated circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        {/* Logo Circle */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-2xl animate-float">
              <div className="text-5xl font-bold text-white">E</div>
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-3 bg-amber-400/30 rounded-full blur-md"></div>
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-emerald-200 shadow-lg mb-8">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-medium text-gray-700">Agence Numérique Congolaise</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="block text-gray-900 mb-2">Transformons vos idées</span>
          <span className="block bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 bg-clip-text text-transparent">en réalité digitale</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
          Nous créons des expériences digitales élégantes qui allient <span className="font-semibold text-emerald-700">savoir-faire africain</span> et <span className="font-semibold text-amber-600">innovation technologique</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            onClick={scrollToContact}
            className="group bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-6 text-lg rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Demander un devis
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
            variant="outline"
            className="px-8 py-6 text-lg rounded-full border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 transition-all duration-300 hover:scale-105"
          >
            Découvrir nos services
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-700 mb-1">50+</div>
            <div className="text-sm text-gray-600">Projets réalisés</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-600 mb-1">98%</div>
            <div className="text-sm text-gray-600">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-700 mb-1">5★</div>
            <div className="text-sm text-gray-600">Note moyenne</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;