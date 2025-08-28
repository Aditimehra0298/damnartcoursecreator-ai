import React from 'react';
import { Brain, Globe, Users, Zap, Shield, Target, Sparkles } from 'lucide-react';

// A reusable Card component to keep the main code clean and organized.
const FeatureCard = ({ icon: Icon, title, description, gradient, particleColor1, particleColor2 }) => {
  return (
    <div className={`group relative overflow-hidden ${gradient} backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl sm:shadow-3xl border-2 border-white/40 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 hover:-translate-y-2 sm:hover:-translate-y-3 h-full bg-white/90`}>
      {/* Dynamic Background Elements */}
      <div className={`absolute inset-0 bg-gradient-to-r from-${particleColor1}/10 to-${particleColor2}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      <div className={`absolute -top-4 sm:-top-6 -right-4 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gradient-to-br from-${particleColor1}/20 to-${particleColor2}/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700`}></div>
      
              {/* Icon Container with Enhanced Blue-Teal Visibility */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl sm:rounded-3xl flex items-center justify-center mb-6 sm:mb-8 mx-auto group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl sm:shadow-3xl border-4 border-white/50 backdrop-blur-sm">
          <Icon className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white group-hover:scale-110 transition-transform duration-300 drop-shadow-xl" />
        </div>
      
      {/* Content */}
      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-800 mb-3 sm:mb-4 text-center group-hover:text-blue-700 transition-colors duration-300">{title}</h3>
      <p className="text-sm sm:text-base text-gray-700 text-center leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
        {description}
      </p>
      
      {/* Floating Particles - Hidden on Mobile */}
      <div className={`absolute top-4 sm:top-6 left-4 sm:left-6 w-2 h-2 sm:w-3 sm:h-3 bg-${particleColor1} rounded-full opacity-0 group-hover:opacity-100 animate-pulse`}></div>
      <div className={`absolute bottom-6 sm:bottom-8 right-6 sm:right-8 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-${particleColor2} rounded-full opacity-0 group-hover:opacity-100 animate-ping`}></div>
    </div>
  );
};

// Main component containing the entire section.
const LearningReinvented = () => {
  const features = [
    {
      icon: Brain,
      title: "Redefining Knowledge",
      description: "Blending advanced AI, proven pedagogy, and global expertise to create transformative learning experiences.",
      gradient: "from-blue-50/90 to-teal-50/90",
      particleColor1: "blue-400",
      particleColor2: "teal-400"
    },
    {
      icon: Zap,
      title: "From Standards to Experiences",
      description: "Designed to make standards accessible, memorable, and effective through interactive learning.",
      gradient: "from-blue-50/90 to-teal-50/90",
      particleColor1: "blue-400",
      particleColor2: "teal-400"
    },
    {
      icon: Users,
      title: "For Certification Bodies & Clients",
      description: "Supporting competence, engagement, and harmonization across global markets.",
      gradient: "from-blue-50/90 to-teal-50/90",
      particleColor1: "blue-400",
      particleColor2: "teal-400"
    },
    {
      icon: Target,
      title: "Flexible & Personalized",
      description: "Always aligned with latest compliance requirements in quality, safety, and standards.",
      gradient: "from-blue-50/90 to-teal-50/90",
      particleColor1: "blue-400",
      particleColor2: "teal-400"
    },
    {
      icon: Globe,
      title: "Impactful Global Reach",
      description: "Enabling organizations to achieve practical, impactful results in training worldwide.",
      gradient: "from-blue-50/90 to-teal-50/90",
      particleColor1: "blue-400",
      particleColor2: "teal-400"
    },
    {
      icon: Shield,
      title: "Quality & Compliance",
      description: "Ensuring all content meets international certification requirements and standards.",
      gradient: "from-blue-50/90 to-teal-50/90",
      particleColor1: "blue-400",
      particleColor2: "teal-400"
    }
  ];

  return (
    <section id="learning-reinvented" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden font-inter">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          src="https://www.pexels.com/download/video/7883678/"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      {/* Content Layer */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Single Column Layout - Heading and Grid */}
          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            
            {/* Section Header - Centered */}
            <div className="text-center space-y-4 sm:space-y-6">
              {/* AI-Powered Learning Badge */}
              <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                <span className="font-bold text-xs sm:text-sm">Learning Reinvented</span>
              </div>
              
              {/* Main Heading - Responsive */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                  Evoke AI – Reinventing Learning for the Future
                </span>
              </h2>
              
              {/* Subheading - Responsive */}
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-teal-200 leading-relaxed max-w-2xl mx-auto">
                Revolutionizing Conformity Assessment Training with AI-Driven Excellence
              </h3>
              
              {/* Description - Responsive */}
              <p className="text-base sm:text-lg text-gray-100 leading-relaxed max-w-3xl mx-auto">
                Experience the future of learning where advanced AI meets proven pedagogy, creating engaging, 
                personalized training experiences that transform how professionals master conformity assessment standards.
              </p>
            </div>

            {/* Grid Layout with Features - Show All 6 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
              {features.map((feature, index) => (
                <FeatureCard 
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  gradient={`bg-gradient-to-br ${feature.gradient}`}
                  particleColor1={feature.particleColor1}
                  particleColor2={feature.particleColor2}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <LearningReinvented />
    </div>
  );
};

export default App;

