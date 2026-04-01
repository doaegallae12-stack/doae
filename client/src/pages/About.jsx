import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, History, GraduationCap, Award, Users } from 'lucide-react';

const About = () => {
  const staff = [
    { name: 'Dr. Emily Watson', role: 'Principal', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Mr. David Miller', role: 'Head of Academics', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Mrs. Sarah Thompson', role: 'Student Counselor', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Prof. James Wilson', role: 'Science Department', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1523050335392-9ae824979603?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="About Hero" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Our School</h1>
          <p className="text-xl text-gray-300">Excellence in education since 1995.</p>
        </div>
      </section>

      {/* History & Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="flex items-center text-primary font-bold uppercase tracking-wider mb-4">
              <History className="h-5 w-5 mr-2" /> Our History
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Thirty Years of Excellence</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 1995, ECOLE began as a small community school with a vision to provide world-class education. Over the decades, we have grown into a leading institution, known for our innovative teaching methods and commitment to student success.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We have produced thousands of graduates who have gone on to attend top universities worldwide and lead successful careers in various fields.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="rounded-2xl shadow-lg mt-8" alt="History 1" />
            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="rounded-2xl shadow-lg" alt="History 2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-primary/5 p-10 rounded-3xl border border-primary/10">
            <div className="h-12 w-12 bg-primary text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To empower students with the knowledge, skills, and values they need to thrive in a rapidly changing world and contribute positively to society.
            </p>
          </div>
          <div className="bg-secondary/5 p-10 rounded-3xl border border-secondary/10">
            <div className="h-12 w-12 bg-secondary text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-secondary/20">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be a global leader in education, recognized for academic excellence, innovation, and fostering a community of lifelong learners.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Leadership Team</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Our dedicated educators and administrators are committed to providing the best learning experience for every student.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map((member, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 text-center"
            >
              <div className="h-64 overflow-hidden rounded-2xl mb-6">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover hover:scale-110 transition duration-500" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
              <p className="text-sm font-medium text-primary">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
