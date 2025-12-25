import React from 'react';

const AdvantageCard = ({ title, subtitle, description, delay }) => {
  return (
    <div 
      className="group relative bg-white rounded-3xl p-10 overflow-hidden border border-gray-200 hover:border-black transition-all duration-500"
      style={{ 
        animation: `fadeInUp 0.6s ease-out ${delay}s both`,
      }}
    >
      {/* Content */}
      <div className="relative z-10">
        {/* Icon/Visual Element */}
        <div className="mb-8 relative h-48 flex items-center justify-center">
          <div 
            className="w-32 h-32 rounded-3xl bg-black group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-2xl"
          />
          
          {/* Floating decorative elements */}
          <div 
            className="absolute top-8 right-12 w-12 h-12 rounded-xl bg-gray-200 group-hover:translate-y-2 group-hover:bg-gray-900 transition-all duration-700"
          />
          <div 
            className="absolute bottom-12 left-8 w-16 h-16 rounded-full bg-gray-100 group-hover:-translate-y-2 group-hover:bg-gray-800 transition-all duration-700"
          />
        </div>
        
        {/* Subtitle */}
        <div className="mb-3">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            {subtitle}
          </span>
        </div>
        
        {/* Title */}
        <h3 className="text-3xl font-bold mb-4 text-black">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 leading-relaxed text-lg">
          {description}
        </p>
      </div>
      
      {/* Hover shadow effect */}
      <div className="absolute inset-0 rounded-3xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
};

const Advantage = () => {
  const advantages = [
    {
      title: "AI-First Architecture",
      subtitle: "Intelligence",
      description: "Built from the ground up with proprietary AI models for skill verification and matching"
    },
    {
      title: "Smart Pacing System",
      subtitle: "Efficiency",
      description: "Unique cooldown mechanism prevents burnout and ensures quality applications"
    },
    {
      title: "Two Sided Value",
      subtitle: "Win-Win Model",
      description: "Developers get better opportunities, recruiters get better candidates"
    },
    {
      title: "Verified Talent Pool",
      subtitle: "Quality Assured",
      description: "Every developer pre-screened with technical assessments and portfolio reviews"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gray-50">
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20" style={{ animation: 'fadeIn 0.8s ease-out' }}>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Underlying Magic of Skynetic
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered job matching built for developers
          </p>
        </div>
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {advantages.map((advantage, index) => (
            <AdvantageCard
              key={index}
              title={advantage.title}
              subtitle={advantage.subtitle}
              description={advantage.description}
              delay={0.2 + index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantage;