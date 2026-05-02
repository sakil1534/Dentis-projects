import React from 'react';
import { FaTooth, FaFillDrip, FaSyringe, FaChild } from 'react-icons/fa';

const Service = () => {
  const services = [
    {
      id: 1,
      title: "Root Canal",
      description: "Advanced root canal therapy for pain relief.",
      icon: <FaTooth className="text-green-600 w-8 h-8" />,
    },
    {
      id: 2,
      title: "Tooth Filling",
      description: "Restoring damaged teeth with durable fillings.",
      icon: <FaFillDrip className="text-green-600 w-8 h-8" />,
    },
    {
      id: 3,
      title: "Extraction",
      description: "Safe and painless tooth removal services.",
      icon: <FaSyringe className="text-green-600 w-8 h-8" />,
    },
    {
      id: 4,
      title: "Pulpotomy",
      description: "Specialized pulp treatment for children's teeth.",
      icon: <FaChild className="text-green-600 w-8 h-8" />,
    },
  ];

  return (
    <section className="bg-white py-16 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        {/* Updated Heading: Green color, no underline, and entry animation */}
        <h2 className="text-3xl font-bold text-green-600 mb-12 uppercase tracking-wide animate-fade-in-down">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col items-center group cursor-default transition-all duration-700 delay-${index * 100} animate-fade-in-up`}
            >
              {/* Animated Circular container */}
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-4 
                              transition-all duration-300 group-hover:bg-green-600 group-hover:scale-110 group-hover:rotate-12 shadow-sm">
                <div className="transition-colors duration-300 group-hover:text-white">
                  {/* Clone element to change icon color on hover if needed, or keep it simple: */}
                  {React.cloneElement(service.icon, { 
                    className: "w-10 h-10 transition-colors duration-300 group-hover:text-white text-green-600" 
                  })}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Basic CSS for the entry animations if not using a library like Framer Motion */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Service;