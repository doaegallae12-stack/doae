import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Send, MessageSquare, User, AtSign, PhoneCall, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const contactInfo = [
    { label: 'Address', value: '123 School Ave, Education City', icon: <MapPin className="h-6 w-6" />, color: 'bg-blue-100 text-blue-600' },
    { label: 'Phone', value: '+1 234 567 8900', icon: <PhoneCall className="h-6 w-6" />, color: 'bg-green-100 text-green-600' },
    { label: 'Email', value: 'info@ecole-school.com', icon: <Mail className="h-6 w-6" />, color: 'bg-purple-100 text-purple-600' },
    { label: 'Working Hours', value: 'Mon - Fri: 8:00 AM - 4:00 PM', icon: <MessageSquare className="h-6 w-6" />, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-primary/90 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Contact Hero" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">Have questions? We're here to help. Reach out to us through any of the channels below.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Details */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((info, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6 hover:shadow-md transition duration-300">
                  <div className={`${info.color} p-4 rounded-2xl`}>{info.icon}</div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{info.label}</p>
                    <p className="text-sm font-bold text-gray-900">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-900 p-10 rounded-3xl shadow-xl text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 h-40 w-40 bg-primary/20 rounded-full blur-3xl"></div>
              <h3 className="text-xl font-bold mb-6">Connect With Us</h3>
              <div className="flex space-x-6">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-primary transition duration-300 group">
                    <Icon className="h-6 w-6 text-white group-hover:scale-110 transition duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              {isSubmitted ? (
                <div className="py-20 text-center">
                  <div className="h-20 w-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-100">
                    <Send className="h-10 w-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Message Sent!</h2>
                  <p className="text-gray-600 mb-8 max-w-sm mx-auto">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button onClick={() => setIsSubmitted(false)} className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition duration-300">Send Another Message</button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="relative">
                        <label className="block text-sm font-bold text-gray-500 mb-2 ml-1">Full Name</label>
                        <div className="relative group">
                          <User className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                          <input type="text" required placeholder="John Doe" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-primary focus:border-primary transition-all" />
                        </div>
                      </div>
                      <div className="relative">
                        <label className="block text-sm font-bold text-gray-500 mb-2 ml-1">Email Address</label>
                        <div className="relative group">
                          <AtSign className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                          <input type="email" required placeholder="john@example.com" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-primary focus:border-primary transition-all" />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="relative">
                        <label className="block text-sm font-bold text-gray-500 mb-2 ml-1">Phone Number</label>
                        <div className="relative group">
                          <Phone className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                          <input type="tel" placeholder="+1 234 567 8900" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-primary focus:border-primary transition-all" />
                        </div>
                      </div>
                      <div className="relative">
                        <label className="block text-sm font-bold text-gray-500 mb-2 ml-1">Subject</label>
                        <div className="relative group">
                          <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                          <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-primary focus:border-primary transition-all appearance-none">
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Admissions">Admissions</option>
                            <option value="Technical Support">Technical Support</option>
                            <option value="Feedback">Feedback</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <label className="block text-sm font-bold text-gray-500 mb-2 ml-1">Your Message</label>
                      <textarea rows="6" required placeholder="How can we help you today?" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-primary focus:border-primary transition-all resize-none"></textarea>
                    </div>
                    <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary-dark transition duration-300 disabled:bg-gray-400 flex items-center justify-center">
                      {isSubmitting ? <Loader2 className="h-6 w-6 animate-spin mr-3" /> : <><Send className="h-5 w-5 mr-3" /> Send Message</>}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
          <div className="text-center p-12 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white max-w-md mx-4">
            <MapPin className="h-16 w-16 text-primary mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Location</h3>
            <p className="text-gray-600 mb-8">Visit us at our campus in Education City. Open for tours every Wednesday from 2:00 PM to 4:00 PM.</p>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary font-bold hover:underline">
              Get Directions <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
