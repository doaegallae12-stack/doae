import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle, FileText, User, Mail, Phone, Calendar, Info, Loader2 } from 'lucide-react';

const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentEmail: '',
    parentPhone: '',
    gradeLevel: '',
    previousSchool: '',
    documents: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const steps = [
    { title: 'Online Form', desc: 'Fill out the basic information about the student and parents.' },
    { title: 'Document Upload', desc: 'Upload required documents (ID, birth certificate, reports).' },
    { title: 'Interview', desc: 'Schedule an interview with our academic coordinators.' },
    { title: 'Admission', desc: 'Finalize enrollment and payment of school fees.' }
  ];

  return (
    <div className="bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-primary py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Admissions 2026-2027</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">
            Join our community of learners. Start your application journey today.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-8">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-2xl shadow-sm text-center"
              >
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
                <p className="text-gray-600 mb-8">
                  Thank you for your interest in ECOLE. We have received your application and will contact you within 3-5 business days.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-primary text-white px-8 py-3 rounded-full font-semibold"
                >
                  Back to Form
                </button>
              </motion.div>
            ) : (
              <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Online Registration Form</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Student Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input 
                          type="text" required 
                          className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                          placeholder="John Doe"
                          onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Parent Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input 
                          type="email" required 
                          className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                          placeholder="parent@example.com"
                          onChange={(e) => setFormData({...formData, parentEmail: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input 
                          type="tel" required 
                          className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                          placeholder="+1 234 567 8900"
                          onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Grade Level</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <select 
                          className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary appearance-none"
                          required
                          onChange={(e) => setFormData({...formData, gradeLevel: e.target.value})}
                        >
                          <option value="">Select Grade</option>
                          <option value="k-12">Kindergarten</option>
                          <option value="primary">Primary School</option>
                          <option value="middle">Middle School</option>
                          <option value="high">High School</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Documents (PDF, JPEG)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer group">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4 group-hover:text-primary" />
                      <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-400 mt-2">Birth Certificate, Academic Reports, ID Photos</p>
                      <input type="file" className="hidden" multiple />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition duration-300 disabled:bg-gray-400 flex justify-center items-center"
                    >
                      {isSubmitting ? <Loader2 className="animate-spin h-6 w-6" /> : 'Submit Application'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Sidebar Section */}
          <div className="space-y-8">
            {/* Requirements */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Info className="h-5 w-5 mr-2 text-primary" />
                Requirements
              </h3>
              <ul className="space-y-4">
                {[
                  'Birth certificate of the student',
                  'Last two years of academic reports',
                  'Passport-sized photographs (4)',
                  'Medical record and immunization history',
                  'Copy of parent ID or passport'
                ].map((req, i) => (
                  <li key={i} className="flex items-start">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admission Process */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Admission Process</h3>
              <div className="space-y-8 relative">
                <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-100"></div>
                {steps.map((step, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-0 top-0 h-8 w-8 rounded-full bg-primary-light/10 border-2 border-primary text-primary flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-xs text-gray-500">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Admissions;
