import { Shield, Zap, Star, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import HeroForm from './HeroForm';

const ServiceAssociationModels = () => {
  const [showForm, setShowForm] = useState(false);
  const models = [
    {
      name: "Content Refinement & Digital Transformation",
      description: "Perfect for organizations with existing content seeking modern delivery",
      icon: Shield,
      color: "from-blue-500 to-teal-500",
      bgColor: "from-blue-50 to-teal-50",
      borderColor: "border-blue-200",
      basic: true,
      features: [
        "Content refinement and modernization",
        "Professional PowerPoint presentations",
        "Animated video conversion",
        "Enhanced visual appeal",
        "Cost-effective transformation",
        "Maintained content integrity"
      ],
      roles: {
        yourRole: "Provide existing content, knowledge, guidelines, and raw materials",
        damnartRole: "AI-driven design, professional PPT development, animated video creation",
        advantage: "Lite on engagement and price - accessible initial content modernization"
      }
    },
    {
      name: "Custom Standard-Aligned Curriculum",
      description: "Complete custom course development while you retain hosting control",
      icon: Zap,
      color: "from-teal-500 to-green-500",
      bgColor: "from-teal-50 to-green-50",
      borderColor: "border-teal-200",
      popular: true,
      features: [
        "Complete custom course development",
        "Standard-specific training (ISO, IEC, ESG, GHG)",
        "AI-driven excellence methodology",
        "Comprehensive video modules",
        "Robust assessment tools",
        "Your brand labelling & copyright",
        "Alignment with IAF objectives"
      ],
      roles: {
        yourRole: "Specify standards and learning objectives (ISO 9001, ISO 14001, etc.)",
        damnartRole: "Full course design with proprietary pedagogy, branded development",
        advantage: "Expert standard-specific content supporting global certificate acceptance"
      }
    },
    {
      name: "Full-Service E-Learning & Hosted Delivery",
      description: "Complete turnkey solution with managed hosting and ongoing support",
      icon: Star,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      borderColor: "border-green-200",
      premium: true,
      features: [
        "Complete course development & hosting",
        "DamnArt proprietary LMS",
        "Progress & reporting dashboard",
        "Online assessment examinations",
        "Downloadable training certificates",
        "Blockchain certificate verification",
        "Anti-fraud protection",
        "24/7 managed hosting",
        "Real-time analytics"
      ],
      roles: {
        yourRole: "Specify conformity standards for training courses",
        damnartRole: "Full development, hosting, LMS management, certificate issuance",
        advantage: "Blockchain verification combats fraud, ensures global trust"
      }
    }
  ];

  return (
    <section id="service-models" className="relative overflow-hidden py-20 bg-gradient-to-br from-blue-100/90 via-blue-50/80 to-blue-200/90">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-teal-600/5"></div>
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 sm:mb-20">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl shadow-lg animate-pulse">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight">
              Three Distinct Service
              <span className="block bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent">
                Association Models
              </span>
            </h2>
            <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-4">
              Allowing Accreditation and Certification Bodies to choose the partnership model 
              that best fits their strategic and operational needs
            </p>
            <div className="flex items-center justify-center space-x-2 text-xs sm:text-sm text-gray-500 px-4">
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Trusted by leading certification bodies worldwide</span>
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-8 mb-16">
            {models.map((model, index) => (
              <div 
                key={index}
                className={`relative bg-white/80 backdrop-blur-sm rounded-2xl border ${model.borderColor} shadow-xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20 ${
                  model.popular ? 'scale-105 ring-2 ring-teal-200' : ''
                }`}
              >
                {model.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg animate-pulse">
                      Most Popular
                    </div>
                  </div>
                )}
                {model.basic && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg animate-pulse">
                      Basic
                    </div>
                  </div>
                )}
                {model.premium && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg animate-pulse">
                      Premium
                    </div>
                  </div>
                )}

                <div className="p-4 sm:p-6 lg:p-10">
                  {/* Header */}
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex p-2 sm:p-3 rounded-2xl bg-gradient-to-r from-blue-500 to-teal-500 mb-3 sm:mb-4 shadow-lg">
                      <model.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{model.name}</h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{model.description}</p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Contact for Pricing</div>
                    <p className="text-xs sm:text-sm text-gray-500">Custom quote based on requirements</p>
                  </div>

                  {/* Features */}
                  <div className="mb-6 sm:mb-8">
                    <h4 className="font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center text-sm sm:text-base">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mr-2">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                      Key Features
                    </h4>
                    <ul className="space-y-2 sm:space-y-3">
                      {model.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mt-0.5 mr-2 sm:mr-3">
                            <CheckCircle className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                          </div>
                          <span className="text-xs sm:text-sm text-gray-600 leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Roles & Benefits */}
                  <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-xl">
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm">Your Role:</h5>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{model.roles.yourRole}</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-blue-50 rounded-xl">
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm">DamnArt's Role:</h5>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{model.roles.damnartRole}</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-teal-50 rounded-xl">
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm">Key Advantage:</h5>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{model.roles.advantage}</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={() => setShowForm(true)}
                    className="w-full py-3 sm:py-4 px-4 sm:px-6 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm sm:text-base font-semibold rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
                  >
                    Get Started
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 py-12 sm:py-16 rounded-3xl mx-4 sm:mx-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
                Ready to Build the Infrastructure of Trust?
              </h3>
              <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8 leading-relaxed">
                Connect with us to explore how DamnArt can become your trusted partner in 
                the global conformity assessment landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setShowForm(true)}
                  className="bg-white text-blue-600 font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center text-sm sm:text-base"
                >
                  Schedule Consultation
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowForm(false)}></div>
          <div className="relative z-10 w-full max-w-3xl mx-4">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-teal-600/40 to-blue-600/40 text-white">
                <h3 className="text-xl font-semibold">Get in Touch</h3>
                <button onClick={() => setShowForm(false)} className="text-white/90 hover:text-white text-2xl leading-none">×</button>
              </div>
              <div className="p-6 sm:p-8 bg-gradient-to-br from-blue-900/30 to-teal-900/30">
                <HeroForm />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServiceAssociationModels;
