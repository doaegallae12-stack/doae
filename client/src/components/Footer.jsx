import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary-light">ECOLE</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Leading the way in excellence and innovation in education for the leaders of tomorrow.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="/about" className="hover:text-white transition-colors duration-200">About Us</a></li>
            <li><a href="/admissions" className="hover:text-white transition-colors duration-200">Admissions</a></li>
            <li><a href="/academics" className="hover:text-white transition-colors duration-200">Academics</a></li>
            <li><a href="/news" className="hover:text-white transition-colors duration-200">News & Events</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Portals</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="/login" className="hover:text-white transition-colors duration-200">Student Portal</a></li>
            <li><a href="/login" className="hover:text-white transition-colors duration-200">Parent Portal</a></li>
            <li><a href="/login" className="hover:text-white transition-colors duration-200">Teacher Portal</a></li>
            <li><a href="/login" className="hover:text-white transition-colors duration-200">Admin Dashboard</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-primary-light" />
              <span>123 School Ave, Education City</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-primary-light" />
              <span>+1 234 567 8900</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-primary-light" />
              <span>info@ecole-school.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-gray-800 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} ECOLE School. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
