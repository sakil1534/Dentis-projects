import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaPhoneAlt, FaMapMarkerAlt, FaCalendarCheck, FaTrash, FaClipboardList, FaCheckCircle } from 'react-icons/fa';

const Apporment = () => {
  // ১. LocalStorage data load  
  const [allAppointments, setAllAppointments] = useState(() => {
    const saved = localStorage.getItem('dental_serials');
    return saved ? JSON.parse(saved) : [];
  });

  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', branch: 'Agrabad', date: '' });

  // ২.  LocalStorage data updating
  useEffect(() => {
    localStorage.setItem('dental_serials', JSON.stringify(allAppointments));
  }, [allAppointments]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAppointment = { ...formData, id: Date.now() };
    setAllAppointments([newAppointment, ...allAppointments]);
    
    // testy msg show
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);

    e.target.reset();
  };

  const deleteAppointment = (id) => {
    setAllAppointments(allAppointments.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-10 font-sans relative">
      
      {/* --- custom test notifition (Toast) --- */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: -100, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-0 left-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border-2 border-white/20"
          >
            <FaCheckCircle className="text-xl" />
            <span className="font-bold tracking-wide">Serial Added Successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
        
        {/* --- from section --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 h-fit"
        >
          <div className="bg-green-600 p-8 text-white text-center">
            <h2 className="text-2xl font-black uppercase tracking-tighter">Dental View Admin</h2>
            <p className="text-green-100 text-xs mt-1">Manual Serial Entry</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-green-600 uppercase ml-1">Patient Name</label>
              <div className="flex items-center bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 focus-within:border-green-500 focus-within:bg-white transition-all">
                <FaUser className="text-gray-300 mr-3" />
                <input type="text" required className="w-full bg-transparent outline-none font-medium text-gray-700" placeholder="Full Name"
                  onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-green-600 uppercase ml-1">Contact Number</label>
              <div className="flex items-center bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 focus-within:border-green-500 focus-within:bg-white transition-all">
                <FaPhoneAlt className="text-gray-300 mr-3" />
                <input type="tel" required className="w-full bg-transparent outline-none font-medium text-gray-700" placeholder="01XXXXXXXXX"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-green-600 uppercase ml-1">Branch</label>
                <select className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-3 py-3.5 outline-none focus:border-green-500 font-semibold text-gray-600"
                  onChange={(e) => setFormData({...formData, branch: e.target.value})}>
                  <option value="Agrabad">Agrabad</option>
                  <option value="Halishahar">Halishahar</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-green-600 uppercase ml-1">Date</label>
                <input type="date" required className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-3 py-3 outline-none focus:border-green-500 font-semibold text-gray-600"
                  onChange={(e) => setFormData({...formData, date: e.target.value})} />
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 rounded-2xl mt-4 transition-all shadow-lg shadow-green-100 uppercase tracking-widest"
            >
              Save Appointment
            </motion.button>
          </form>
        </motion.div>

        {/* --- data list section --- */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-2xl text-green-600"><FaClipboardList size={24} /></div>
              <h2 className="text-2xl font-black text-gray-800 uppercase italic">Serials</h2>
            </div>
            <span className="bg-white border shadow-sm text-green-600 px-4 py-1 rounded-full font-black">
              {allAppointments.length} Total
            </span>
          </div>

          <div className="space-y-4 max-h-[650px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence>
              {allAppointments.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-3xl p-10 text-center border-2 border-dashed border-gray-200">
                  <p className="text-gray-400 font-medium">No appointments saved in local storage.</p>
                </motion.div>
              ) : (
                allAppointments.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group hover:shadow-md transition-shadow"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-gray-800 text-lg uppercase leading-none">{item.name}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${item.branch === 'Agrabad' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                          {item.branch}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                        <span className="flex items-center gap-1"><FaPhoneAlt className="text-green-500"/> {item.phone}</span>
                        <span className="flex items-center gap-1"><FaCalendarCheck className="text-green-500"/> {item.date}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteAppointment(item.id)}
                      className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <FaTrash size={14} />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Apporment;