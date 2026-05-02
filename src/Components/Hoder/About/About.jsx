import React from 'react';
import { useNavigate } from 'react-router'; 
import { FaMapMarkerAlt, FaPhoneAlt, FaFacebookF, FaArrowRight } from 'react-icons/fa';
import { IoTimeOutline } from 'react-icons/io5';

const About = () => {
  const navigate = useNavigate();
  const chambers = [
    {
      id: 1,
      title: "Chamber-1: Agrabad Branch",
      location: "Sayedia Mansion (2nd Floor)",
      address: "Kata Botgach Crossing, Commerce College Road, Mogaltuli, Agrabad, Chattogram",
      hours: "10:00 AM to 1:00 PM",
      closed: "Friday",
    },
    {
      id: 2,
      title: "Chamber-2: Halishahar Branch",
      location: "Haji Shahjahan Mansion (Opposite to Chowdhury Plaza)",
      address: "Halishahar A-Block, (Foylatoli Bazar), Chattogram",
      hours: "4:00 PM to 9:00 PM",
      closed: "Friday",
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-700 mb-2">Dental View</h1>
          <div className="flex justify-center flex-wrap gap-6 text-gray-600">
            <span className="flex items-center gap-2"><FaPhoneAlt className="text-green-600" /> 01725-105102</span>
            <a href="https://www.facebook.com/dr.md.fahim/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <FaFacebookF className="text-blue-600" /> dr.md.fahim
            </a>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {chambers.map((chamber) => (
            <div key={chamber.id} className="group bg-white rounded-2xl shadow-lg p-6 border-t-4 border-green-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h2 className="text-xl font-bold text-gray-800 mb-4">{chamber.title}</h2>
              <div className="space-y-4 text-gray-600 mb-8">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-green-600 mt-1 flex-shrink-0" size={18} />
                  <div>
                    <p className="font-semibold text-gray-700">{chamber.location}</p>
                    <p className="text-sm leading-relaxed">{chamber.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <IoTimeOutline className="text-green-600 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-sm"><span className="font-semibold text-gray-700">Hours:</span> {chamber.hours}</p>
                    <p className="text-xs text-red-500 font-medium italic">Closed on {chamber.closed}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => navigate("/appointment")} 
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                Book Appointment
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;