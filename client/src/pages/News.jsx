import React from 'react';
import { Calendar, User, Search, Filter, ArrowRight, Share2, Heart, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const News = () => {
  const posts = [
    { title: 'New Science Lab Inauguration', category: 'School News', date: 'Mar 25, 2026', author: 'Admin', image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', excerpt: 'Our new state-of-the-art science laboratory is now open for students, featuring advanced equipment for physics, chemistry, and biology research.' },
    { title: 'Annual Sports Day 2026', category: 'Events', date: 'Mar 15, 2026', author: 'PE Dept', image: 'https://images.unsplash.com/photo-1511949860663-92c5c57d48a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', excerpt: 'A day filled with competition, sportsmanship, and teamwork. Congratulations to all our athletes for their outstanding performances!' },
    { title: 'Admission Open for 2026-27', category: 'Admissions', date: 'Mar 01, 2026', author: 'Registrar', image: 'https://images.unsplash.com/photo-1523050335392-9ae824979603?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', excerpt: 'Start your application journey for the upcoming academic year. Limited seats available across all grades.' },
    { title: 'Art Exhibition: Colors of Spring', category: 'Arts', date: 'Feb 28, 2026', author: 'Art Dept', image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', excerpt: 'A showcase of our students creative talents in painting, sculpture, and digital media. Open to parents and the community.' },
    { title: 'Coding Competition Winners', category: 'Technology', date: 'Feb 15, 2026', author: 'ICT Dept', image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', excerpt: 'Celebrating our young coders who developed innovative solutions for sustainable living in our annual hackathon.' },
  ];

  return (
    <div className="bg-gray-50 pb-20">
      {/* Hero */}
      <section className="bg-primary/90 py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Events</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">Stay updated with the latest happenings in our school community.</p>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {posts.map((post, i) => (
              <motion.article 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition duration-500 group"
              >
                <div className="h-80 overflow-hidden relative">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute top-6 left-6 bg-primary text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">{post.category}</div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-6 space-x-6">
                    <span className="flex items-center"><Calendar className="h-4 w-4 mr-2 text-primary" /> {post.date}</span>
                    <span className="flex items-center"><User className="h-4 w-4 mr-2 text-primary" /> {post.author}</span>
                    <span className="flex items-center"><MessageSquare className="h-4 w-4 mr-2 text-primary" /> 12 Comments</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">{post.title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-8">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                    <button className="text-primary font-bold text-sm flex items-center hover:underline">
                      Read Full Article <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                    <div className="flex space-x-4">
                      <button className="text-gray-400 hover:text-primary transition-colors"><Heart className="h-5 w-5" /></button>
                      <button className="text-gray-400 hover:text-primary transition-colors"><Share2 className="h-5 w-5" /></button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Search className="h-5 w-5 mr-2 text-primary" /> Search
              </h3>
              <div className="relative">
                <input type="text" placeholder="Search news..." className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-primary focus:border-primary" />
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Filter className="h-5 w-5 mr-2 text-primary" /> Categories
              </h3>
              <ul className="space-y-3">
                {['All Posts', 'School News', 'Events', 'Admissions', 'Arts', 'Technology', 'Sports'].map((cat, i) => (
                  <li key={i}>
                    <button className="w-full text-left text-sm font-bold text-gray-600 hover:text-primary transition duration-200 flex items-center justify-between py-2 border-b border-gray-50">
                      {cat} <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-400">12</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-900 p-8 rounded-3xl shadow-sm text-white relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-primary/20 rounded-full blur-3xl"></div>
              <h3 className="text-xl font-bold mb-6">Subscribe to Newsletter</h3>
              <p className="text-sm text-gray-400 mb-8 leading-relaxed">Stay up to date with the latest school news and events. We promise not to spam!</p>
              <form className="space-y-4">
                <input type="email" placeholder="Your email address" className="w-full p-4 bg-white/10 border border-white/20 rounded-2xl focus:ring-primary focus:border-primary text-sm" />
                <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary-dark transition duration-300">Subscribe Now</button>
              </form>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default News;
