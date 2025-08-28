import { 
  Globe, 
  Brain, 
  Zap, 
  Building, 
  Shield, 
  Users
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Capacity Building & Sustainable Development",
      description: "Our AI-designed training programs align with INetQI objectives by building robust quality infrastructure and driving effective capacity-building initiatives. By promoting Quality Infrastructure activities as a strategic tool for sustainable economic development, we empower professionals and organizations to strengthen competence, trust, and resilience in a rapidly evolving global landscape.",
      color: "from-teal-500 to-blue-500"
    },
    {
      icon: Brain,
      title: "AI & Quality Infrastructure Integration",
      description: "Addressing the emerging risks and complex demands of Artificial Intelligence through our membership in the AIQI Consortium, we deliver AI-designed conformity assessment training that equips professionals to effectively navigate the critical intersection of AI and Quality Infrastructure.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Zap,
      title: "Global Conformity Assessment Programs",
      description: "Our harmonized training programs drive global consistency and competence by promoting standardized practices and methodologies, ensuring that Certification and Validation Bodies worldwide operate to the same high standard.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Building,
      title: "SME Empowerment Through Accreditation",
      description: "Our cutting-edge training reduces costs, boosts productivity, and unlocks new market opportunities—supporting the IAF's World Accreditation Day 2025 theme of helping SMEs achieve and maintain accreditation, thereby empowering them to compete and thrive globally.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Shield,
      title: "Single Worldwide Program",
      description: "The global conformity assessment system's primary function is to develop a single worldwide program of conformity assessment. We offer AI-designed training, directly supporting the dissemination of consistent knowledge across diverse linguistic regions, thereby contributing to the harmonization of standards and practices globally.",
    },
    {
      icon: Users,
      title: "Global Collaboration & Technical Exchange",
      description: "Facilitating the IAF-ILAC Joint Annual Meetings' strategic priorities through AI-designed training methodologies. Enabling worldwide program development and harmonized standards across diverse linguistic regions.",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section id="services" className="relative overflow-hidden py-20">
      {/* Background video layer */}
      <div className="absolute inset-0 z-0">
        <video
          src="https://cdn.pixabay.com/video/2023/11/11/188743-883619745_large.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        {/* Light blue gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/90 via-blue-50/80 to-blue-200/90"></div>
      </div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="animate-pulse">
                <Globe className="w-12 h-12 text-teal-400" />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-800 mb-6">
               <span className="bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent">Our Core Approach</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Strategic AI-powered training solutions aligned with IAF objectives, INetQI initiatives, and AIQI Consortium priorities for global quality infrastructure advancement
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-blue-200 hover:border-teal-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20"
              >
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 animate-pulse`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-teal-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Animated border */}
                <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-teal-400 to-blue-400 transition-all duration-500 rounded-full"></div>
              </div>
            ))}
          </div>


          
          {/* Floating elements for animation */}
          <div className="absolute inset-0 z-30 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-teal-400 rounded-full animate-ping opacity-20"></div>
            <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-blue-400 rounded-full animate-pulse opacity-30"></div>
            <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-bounce opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;