import React from 'react';
import { companyInfo } from '../data/mock';
import { Target, Heart, Lightbulb, Award } from 'lucide-react';

const About = () => {
  const valueIcons = {
    'Professionnalisme': Award,
    'Innovation': Lightbulb,
    'Élégance': Heart,
    'Impact Positif': Target
  };

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-semibold text-sm mb-4">
            À propos de nous
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Qui sommes-nous ?
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=800&fit=crop" 
                alt="E-Page Congo Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/40 to-transparent"></div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="text-4xl font-bold text-emerald-700 mb-1">2025</div>
              <div className="text-sm text-gray-600">Fondée avec passion</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">{companyInfo.name}</h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl p-6 border border-emerald-200">
              <h4 className="font-bold text-emerald-800 mb-3 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Notre Mission
              </h4>
              <p className="text-gray-700 leading-relaxed">
                {companyInfo.mission}
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Nos Valeurs</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyInfo.values.map((value, index) => {
              const Icon = valueIcons[value];
              return (
                <div 
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-100 to-amber-100 rounded-bl-full opacity-50"></div>
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{value}</h4>
                    <p className="text-sm text-gray-600">Au cœur de tout ce que nous créons</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;