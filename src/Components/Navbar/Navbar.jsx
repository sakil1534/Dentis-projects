import { useState } from "react";
import { NavLink, useNavigate } from "react-router"; 
import { MdAddIcCall } from "react-icons/md";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate(); 

  const handleAppointmentClick = () => {
    navigate("/appointment"); 
    setOpen(false); 
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-xl font-bold text-green-600">
          Dental View
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-medium">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "text-green-600" : "hover:text-green-600"}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/service" className={({ isActive }) => isActive ? "text-green-600" : "hover:text-green-600"}>Service</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-green-600" : "hover:text-green-600"}>About</NavLink>
          </li>
          <li>
            <NavLink to="/appointment" className={({ isActive }) => isActive ? "text-green-600" : "hover:text-green-600"}>Appointment</NavLink>
          </li>
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center">
          <button 
            onClick={handleAppointmentClick}
            className="flex items-center gap-2 bg-[#f07d44] text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:bg-[#e06c33] hover:shadow-orange-200 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <MdAddIcCall className="text-xl" /> 
            <span>Appointment</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="text-2xl">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 bg-white border-t">
          <ul className="flex flex-col space-y-3 font-medium mt-3">
            <li><NavLink to="/" onClick={() => setOpen(false)} className="block py-2">Home</NavLink></li>
            <li><NavLink to="/service" onClick={() => setOpen(false)} className="block py-2">Service</NavLink></li>
            <li><NavLink to="/about" onClick={() => setOpen(false)} className="block py-2">About</NavLink></li>
            <li><NavLink to="/appointment" onClick={() => setOpen(false)} className="block py-2">Appointment</NavLink></li>
          </ul>

          <button 
            onClick={handleAppointmentClick}
            className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl font-bold"
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;