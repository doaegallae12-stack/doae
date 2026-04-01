import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, TrendingUp, Bus, Calendar, FileText, Bell, CheckCircle, ChevronRight, User as UserIcon, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ParentPortal = () => {
  const { user } = useAuth();
  const [children, setChildren] = useState([
    { id: 'child1', name: 'John Jr. Doe', grade: '10-A', attendance: '98%', avgGrade: 'A-' },
    { id: 'child2', name: 'Sarah Doe', grade: '7-C', attendance: '95%', avgGrade: 'B+' }
  ]);
  const [selectedChild, setSelectedChild] = useState(children[0]);
  const [grades, setGrades] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChildData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/students/parent/child-progress/${selectedChild.id}`);
        setGrades(res.data);
      } catch (err) {
        // Fallback mock data
        setGrades([
          { assignmentId: { title: 'Mathematics Quiz 1' }, score: 85, feedback: 'Great job!' },
          { assignmentId: { title: 'Physics Lab Report' }, score: 92, feedback: 'Very detailed.' },
          { assignmentId: { title: 'English Essay' }, score: 78, feedback: 'Work on grammar.' },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChildData();
  }, [selectedChild]);

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Parent Portal</h1>
            <p className="text-gray-500">Welcome back, {user?.name}. Managing {children.length} children.</p>
          </div>
          <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
            {children.map((child) => (
              <button
                key={child.id}
                onClick={() => setSelectedChild(child)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition duration-200 ${selectedChild.id === child.id ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                {child.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </header>

        {/* Selected Child Quick Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="bg-blue-500 p-3 rounded-xl text-white">
              <UserIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Selected Student</p>
              <p className="text-xl font-bold text-gray-900">{selectedChild.name}</p>
              <p className="text-xs text-gray-500">Grade {selectedChild.grade}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="bg-green-500 p-3 rounded-xl text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Avg Performance</p>
              <p className="text-xl font-bold text-gray-900">{selectedChild.avgGrade}</p>
              <p className="text-xs text-gray-500">Top 5% of class</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="bg-purple-500 p-3 rounded-xl text-white">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Attendance</p>
              <p className="text-xl font-bold text-gray-900">{selectedChild.attendance}</p>
              <p className="text-xs text-gray-500">Present today</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Progress Section */}
          <div className="lg:col-span-2 space-y-10">
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <TrendingUp className="h-6 w-6 mr-2 text-primary" />
                  Academic Progress
                </h2>
                <Link to="/reports" className="text-primary text-sm font-semibold flex items-center hover:underline">
                  Download Reports <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                      <th className="pb-4 font-medium">Subject</th>
                      <th className="pb-4 font-medium">Score</th>
                      <th className="pb-4 font-medium">Teacher Feedback</th>
                      <th className="pb-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {grades.map((grade, i) => (
                      <tr key={i} className="group hover:bg-gray-50/50 transition duration-150">
                        <td className="py-4 font-bold text-gray-900">{grade.assignmentId?.title}</td>
                        <td className="py-4">
                          <span className={`px-2.5 py-1 rounded-lg font-bold text-sm ${grade.score >= 90 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {grade.score}%
                          </span>
                        </td>
                        <td className="py-4 text-sm text-gray-600 italic">"{grade.feedback}"</td>
                        <td className="py-4">
                          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase tracking-wider">Passed</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Transport Info */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Bus className="h-6 w-6 mr-2 text-primary" />
                  Transport Tracking
                </h2>
                <Link to="/bus" className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-dark transition duration-200 shadow-sm">
                  Track Live Map
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">Morning Pick-up</p>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-gray-900">07:45 AM</p>
                      <span className="text-sm font-medium text-green-600 flex items-center">
                        <CheckCircle className="h-4 w-4 mr-1" /> On Time
                      </span>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">Afternoon Drop-off</p>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-gray-900">03:30 PM</p>
                      <span className="text-sm font-medium text-orange-600 flex items-center">
                        <Calendar className="h-4 w-4 mr-1" /> Scheduled
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-gray-600">
                    <UserIcon className="h-5 w-5 text-gray-400" />
                    <span className="text-sm">Driver: <strong>Ahmed Driver</strong></span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <span className="text-sm">Contact: <strong>+1 234 567 8910</strong></span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <FileText className="h-5 w-5 text-gray-400" />
                    <span className="text-sm">Route: <strong>Green Line - Route 4B</strong></span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar: Notifications & Teacher Contact */}
          <div className="space-y-10">
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Bell className="h-5 w-5 mr-2 text-primary" />
                Recent Alerts
              </h2>
              <div className="space-y-6">
                {[
                  { title: 'Bus is near', msg: 'The school bus is 5 mins away from your stop.', time: '2 mins ago', type: 'bus' },
                  { title: 'Grade Published', msg: 'Physics Lab Report grade is now available.', time: '1 hour ago', type: 'grade' },
                  { title: 'School Closed', msg: 'Tomorrow school will be closed for holiday.', time: '3 hours ago', type: 'announcement' },
                ].map((alert, i) => (
                  <div key={i} className="relative pl-6">
                    <div className={`absolute left-0 top-1 h-3 w-3 rounded-full ${alert.type === 'bus' ? 'bg-orange-500' : alert.type === 'grade' ? 'bg-green-500' : 'bg-primary'}`}></div>
                    <h4 className="font-bold text-gray-900 text-sm">{alert.title}</h4>
                    <p className="text-xs text-gray-600 mb-1">{alert.msg}</p>
                    <p className="text-[10px] text-gray-400">{alert.time}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition duration-200">
                All Notifications
              </button>
            </section>

            <section className="bg-primary p-8 rounded-2xl shadow-sm text-white">
              <h3 className="text-lg font-bold mb-6">Contact Teachers</h3>
              <p className="text-sm text-primary-light mb-6 leading-relaxed">Have questions about your child's progress? Reach out to their teachers directly.</p>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-xl hover:bg-white/20 transition duration-200">
                  <span className="flex items-center text-sm font-medium"><Mail className="h-5 w-5 mr-3" /> Send Message</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-xl hover:bg-white/20 transition duration-200">
                  <span className="flex items-center text-sm font-medium"><Calendar className="h-5 w-5 mr-3" /> Book Meeting</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ParentPortal;
