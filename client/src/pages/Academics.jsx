import React from 'react';
import { Book, Code, Music, Camera, Palette, Microscope, Laptop, Languages, Trophy, Users, GraduationCap, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Academics = () => {
  const levels = [
    { title: 'Primary School', grade: 'Grade 1-5', icon: <Book className="h-8 w-8" />, desc: 'Laying a strong foundation for future academic success through play and structured learning.' },
    { title: 'Middle School', grade: 'Grade 6-8', icon: <Microscope className="h-8 w-8" />, desc: 'Encouraging critical thinking, independent inquiry, and social-emotional development.' },
    { title: 'High School', grade: 'Grade 9-12', icon: <GraduationCap className="h-8 w-8" />, desc: 'Preparing students for higher education and their future careers with a rigorous academic program.' },
  ];

  const subjects = [
    { name: 'Mathematics', icon: <TrendingUp className="h-5 w-5" /> },
    { name: 'Science', icon: <Microscope className="h-5 w-5" /> },
    { name: 'English', icon: <Languages className="h-5 w-5" /> },
    { name: 'Arabic', icon: <Languages className="h-5 w-5" /> },
    { name: 'French', icon: <Languages className="h-5 w-5" /> },
    { name: 'ICT & Computer Science', icon: <Laptop className="h-5 w-5" /> },
    { name: 'Physical Education', icon: <Trophy className="h-5 w-5" /> },
    { name: 'Art & Design', icon: <Palette className="h-5 w-5" /> },
  ];

  const extracurricular = [
    { title: 'Coding & Robotics', icon: <Code className="h-6 w-6" />, desc: 'Learn Python, web development, and build amazing robots.' },
    { title: 'Music & Choir', icon: <Music className="h-6 w-6" />, desc: 'Discover your musical talents through various instruments and vocal training.' },
    { title: 'Photography Club', icon: <Camera className="h-6 w-6" />, desc: 'Capture the world through your lens and learn professional editing techniques.' },
    { title: 'Debate & Public Speaking', icon: <Users className="h-6 w-6" />, desc: 'Build confidence and critical thinking through competitive debating.' },
  ];

  return (
    <div className="bg-gray-50 pb-20">
      {/* Hero */}
      <section className="bg-primary py-24 text-white overflow-hidden relative">
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 pointer-events-none">
          <Book className="h-full w-full rotate-12" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl md:text-5xl font-bold mb-6">Academic Excellence</motion.h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">Providing a comprehensive and challenging curriculum that prepares students for global opportunities.</p>
        </div>
      </section>

      {/* Levels */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Educational Levels</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {levels.map((level, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="h-20 w-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mb-8 shadow-sm">
                {level.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{level.title}</h3>
              <p className="text-primary font-bold text-sm mb-4 uppercase tracking-wider">{level.grade}</p>
              <p className="text-gray-600 leading-relaxed">{level.desc}</p>
              <button className="mt-8 text-primary font-bold text-sm flex items-center hover:underline">
                Explore Curriculum <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Subjects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Subjects & Programs</h2>
              <p className="text-gray-600">Our curriculum covers all essential subjects with a focus on holistic development and real-world application.</p>
            </div>
            <button className="mt-6 md:mt-0 bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">Download Syllabus</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {subjects.map((sub, i) => (
              <div key={i} className="flex items-center space-x-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-primary/5 hover:border-primary/20 transition duration-300">
                <div className="text-primary">{sub.icon}</div>
                <span className="font-bold text-gray-700 text-sm">{sub.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurricular */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Extracurricular Activities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {extracurricular.map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition duration-300">
              <div className="h-12 w-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const TrendingUp = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
);

export default Academics;
