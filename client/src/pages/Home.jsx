import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, GraduationCap, ArrowRight, Bell, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useTranslation();

  const stats = [
    { label: 'Students', value: '1,200+', icon: <Users className="h-6 w-6" /> },
    { label: 'Teachers', value: '80+', icon: <GraduationCap className="h-6 w-6" /> },
    { label: 'Classes', value: '45+', icon: <BookOpen className="h-6 w-6" /> },
    { label: 'Awards', value: '15+', icon: <Trophy className="h-6 w-6" /> },
  ];

  const news = [
    { title: 'New Science Lab Inauguration', date: 'March 25, 2026', image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { title: 'Annual Sports Day 2026', date: 'March 15, 2026', image: 'https://images.unsplash.com/photo-1511949860663-92c5c57d48a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { title: 'Admission Open for 2026-27', date: 'March 01, 2026', image: 'https://images.unsplash.com/photo-1523050335392-9ae824979603?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="School Campus" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering the Leaders of Tomorrow
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Excellence in education with a commitment to integrity, innovation, and global citizenship.
            </p>
            <div className="flex space-x-4">
              <Link to="/admissions" className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full text-lg font-semibold transition duration-300">
                Apply Now
              </Link>
              <Link to="/about" className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-8 py-3 rounded-full text-lg font-semibold transition duration-300">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow duration-300">
                <div className="text-primary mb-4 p-3 bg-primary-light/10 rounded-full">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements & News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest News & Events</h2>
              <p className="text-gray-600">Stay updated with our school's latest achievements and upcoming events.</p>
            </div>
            <Link to="/news" className="hidden md:flex items-center text-primary font-semibold hover:text-primary-dark transition-colors duration-200">
              View All News <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
              >
                <div className="h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="h-4 w-4 mr-2" />
                    {item.date}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{item.title}</h3>
                  <button className="text-primary font-semibold text-sm flex items-center hover:underline">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Portal Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Link to="/login" className="bg-white/10 hover:bg-white/20 p-8 rounded-2xl backdrop-blur-md transition duration-300">
              <Users className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Student Portal</h3>
              <p className="text-primary-light">Access your courses, grades and assignments.</p>
            </Link>
            <Link to="/login" className="bg-white/10 hover:bg-white/20 p-8 rounded-2xl backdrop-blur-md transition duration-300">
              <GraduationCap className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Parent Portal</h3>
              <p className="text-primary-light">Track your child's progress and attendance.</p>
            </Link>
            <Link to="/bus" className="bg-white/10 hover:bg-white/20 p-8 rounded-2xl backdrop-blur-md transition duration-300">
              <Bell className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Bus Tracking</h3>
              <p className="text-primary-light">Real-time tracking of the school transport system.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
