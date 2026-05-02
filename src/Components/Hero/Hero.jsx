import React from 'react';
import { useNavigate } from 'react-router'; 
import {
  MdAddIcCall,
  MdOutlineHealthAndSafety,
  MdFavorite,
  MdCalendarMonth,
} from 'react-icons/md';
import { FaHeartbeat } from 'react-icons/fa';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-[700px] bg-gradient-to-r from-cyan-50 via-white to-white overflow-hidden flex items-center">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-emerald-50/30 clip-path-hero hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-between gap-10 z-10">
        <div className="md:w-1/2 text-left space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold">
            <MdOutlineHealthAndSafety className="text-lg" />
            <span>Dental View</span>
          </div>

          <div className="space-y-3">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-800 leading-[1.2]">
              Dr. Mohammad <span className="text-blue-600"> Fahim Moon</span>
            </h3>
            <div className="space-y-2 text-gray-600 text-base md:text-lg">
              <p>BDS (Chattogram International Dental College & Hospital)</p>
              <p>Consultant, Oral & Dental Surgeon (Dental View)</p>
              <p className="text-red-500 font-semibold">Oral and Dental Disease Specialist & Surgeon</p>
              <p>BMDC Reg. No: 9564</p>
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={() => navigate("/appointment")} 
              className="flex items-center gap-3 bg-[#f07d44] hover:bg-[#e06c33] text-white text-lg md:text-xl font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-orange-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              <MdAddIcCall className="text-2xl" />
              Appointment
            </button>
          </div>
        </div>

        <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
          <div className="absolute top-10 left-10 bg-white p-3 rounded-2xl shadow-xl animate-bounce z-20">
            <MdFavorite className="text-red-500 w-8 h-8" />
          </div>
          {/* Main Image */}
          <div className="relative z-0">
            <img
              src="/dental.png"
              alt="Dental Clinic"
              className="w-full max-w-md md:max-w-lg object-cover rounded-[40px] shadow-2xl border-8 border-white hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute -z-10 -bottom-10 -right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .clip-path-hero {
          clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
        }
      `}</style>
    </section>
  );
};

export default Hero;