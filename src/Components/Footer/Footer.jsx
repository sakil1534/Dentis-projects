import {   FaFacebookF, } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-4">
        
        {/* Logo & About */}
        <div>
          <h2 className="text-xl font-bold text-blue-400"> Dental View</h2>
          <p className="mt-3 text-sm text-gray-300">
            We provide the best healthcare service for patients with trusted doctors and modern facilities.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Service</a></li>
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Dental Care</li>
            <li>Root Canal</li>
            <li>Tooth Filling</li>
            <li>Extraction</li>
            <li>Pulpotomy</li>
            <li>Emergency</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-gray-300 text-sm">📍 Chattogram, Bangladesh</p>
          <p className="text-gray-300 text-sm">📞 +880 1725-105102</p>
          <p className="text-gray-300 text-sm"><a href="https://www.facebook.com/dr.md.fahim/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                        <FaFacebookF className="text-blue-600" /> dr.md.fahim
                      </a></p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © 2026 MediCare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;