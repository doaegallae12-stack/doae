import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Globe, User, LogOut, Bus } from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: t('admissions'), path: '/admissions' },
    { name: t('academics'), path: '/academics' },
    { name: t('news'), path: '/news' },
    { name: t('contact'), path: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-primary">ECOLE</span>
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center text-gray-500 hover:text-primary p-2 rounded-full focus:outline-none">
                <Globe className="h-5 w-5" />
              </button>
              <div className="absolute right-0 w-32 mt-2 py-2 bg-white rounded-md shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 invisible group-hover:visible border">
                <button onClick={() => toggleLanguage('en')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">English</button>
                <button onClick={() => toggleLanguage('fr')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Français</button>
                <button onClick={() => toggleLanguage('ar')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">العربية</button>
              </div>
            </div>

            {user ? (
              <div className="flex items-center space-x-4">
                <Link to={user.role === 'student' ? '/student' : user.role === 'parent' ? '/parent' : '/admin'} className="flex items-center text-gray-700 hover:text-primary font-medium">
                  <User className="h-5 w-5 mr-1" />
                  {user.name}
                </Link>
                <button onClick={logout} className="p-2 text-gray-500 hover:text-red-500 rounded-full focus:outline-none">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-dark transition-colors duration-200">
                {t('login')}
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-primary focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-2 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-gray-100 mt-2 pt-2">
              <button onClick={() => toggleLanguage('en')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">English</button>
              <button onClick={() => toggleLanguage('fr')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">Français</button>
              <button onClick={() => toggleLanguage('ar')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">العربية</button>
            </div>
            {user ? (
              <button onClick={logout} className="block w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50">
                Logout
              </button>
            ) : (
              <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:bg-gray-50" onClick={() => setIsOpen(false)}>
                {t('login')}
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
