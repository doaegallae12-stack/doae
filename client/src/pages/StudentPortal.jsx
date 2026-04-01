import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Book, FileText, Calendar, TrendingUp, Bell, CheckCircle, Clock, ChevronRight, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const StudentPortal = () => {
  const { user } = useAuth();
  const [grades, setGrades] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gradesRes, assignmentsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/students/my-grades'),
          axios.get('http://localhost:5000/api/students/my-assignments')
        ]);
        setGrades(gradesRes.data);
        setAssignments(assignmentsRes.data);
      } catch (err) {
        console.error('Error fetching student data', err);
        // Fallback mock data for demo
        setGrades([
          { assignmentId: { title: 'Mathematics Quiz 1' }, score: 85, feedback: 'Great job!' },
          { assignmentId: { title: 'Physics Lab Report' }, score: 92, feedback: 'Very detailed.' },
          { assignmentId: { title: 'English Essay' }, score: 78, feedback: 'Work on grammar.' },
        ]);
        setAssignments([
          { title: 'History Presentation', dueDate: '2026-04-05', subject: 'History' },
          { title: 'Chemistry Final Project', dueDate: '2026-04-10', subject: 'Chemistry' },
          { title: 'Biology Lab 4', dueDate: '2026-04-02', subject: 'Biology' },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { label: 'Attendance', value: '98%', icon: <UserIcon className="h-6 w-6" />, color: 'bg-blue-500' },
    { label: 'Avg Grade', value: 'A-', icon: <TrendingUp className="h-6 w-6" />, color: 'bg-green-500' },
    { label: 'Pending', value: '3', icon: <Clock className="h-6 w-6" />, color: 'bg-orange-500' },
    { label: 'Completed', value: '12', icon: <CheckCircle className="h-6 w-6" />, color: 'bg-purple-500' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
            <p className="text-gray-500">Grade 10-A • Student ID: 20261054</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 bg-white rounded-full shadow-sm border border-gray-100 relative">
              <Bell className="h-6 w-6 text-gray-500" />
              <span className="absolute top-1 right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 hover:shadow-md transition duration-300">
              <div className={`${stat.color} p-3 rounded-xl text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Content: Grades & Assignments */}
          <div className="lg:col-span-2 space-y-10">
            {/* Upcoming Assignments */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <FileText className="h-6 w-6 mr-2 text-primary" />
                  Upcoming Assignments
                </h2>
                <button className="text-primary text-sm font-semibold flex items-center hover:underline">
                  View Schedule <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                {assignments.map((asgn, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition duration-200 cursor-pointer border border-transparent hover:border-primary-light/20">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-white rounded-lg shadow-sm">
                        <Book className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{asgn.title}</h3>
                        <p className="text-sm text-gray-500">{asgn.subject} • Due {new Date(asgn.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-orange-600 border border-orange-100">
                      Action Required
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent Grades */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <TrendingUp className="h-6 w-6 mr-2 text-primary" />
                  Recent Grades
                </h2>
                <button className="text-primary text-sm font-semibold flex items-center hover:underline">
                  View Report Card <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                      <th className="pb-4 font-medium">Subject / Assignment</th>
                      <th className="pb-4 font-medium">Score</th>
                      <th className="pb-4 font-medium">Feedback</th>
                      <th className="pb-4 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {grades.map((grade, i) => (
                      <tr key={i} className="group">
                        <td className="py-4">
                          <p className="font-bold text-gray-900">{grade.assignmentId?.title}</p>
                          <p className="text-xs text-gray-500">Regular Test</p>
                        </td>
                        <td className="py-4">
                          <span className={`px-2.5 py-1 rounded-lg font-bold text-sm ${grade.score >= 90 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {grade.score}%
                          </span>
                        </td>
                        <td className="py-4 text-sm text-gray-600 italic">"{grade.feedback}"</td>
                        <td className="py-4 text-sm text-gray-500">Mar 22</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Sidebar: Schedule & Quick Tools */}
          <div className="space-y-10">
            {/* Today's Schedule */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                Today's Schedule
              </h2>
              <div className="space-y-6">
                {[
                  { time: '08:30 - 09:30', subject: 'Mathematics', room: 'Room 402' },
                  { time: '09:45 - 10:45', subject: 'Physics', room: 'Lab 2' },
                  { time: '11:00 - 12:00', subject: 'English', room: 'Room 105' },
                  { time: '13:30 - 14:30', subject: 'History', room: 'Room 201' },
                ].map((item, i) => (
                  <div key={i} className="flex space-x-4 items-start">
                    <div className="text-xs font-bold text-primary bg-primary-light/10 px-2 py-1 rounded">
                      {item.time.split(' ')[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{item.subject}</h4>
                      <p className="text-xs text-gray-500">{item.room}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition duration-200">
                Full Calendar
              </button>
            </section>

            {/* Quick Actions */}
            <div className="bg-primary p-8 rounded-2xl shadow-sm text-white">
              <h3 className="text-lg font-bold mb-6">Learning Resources</h3>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-xl hover:bg-white/20 transition duration-200">
                  <span className="flex items-center"><Book className="h-5 w-5 mr-3" /> Digital Library</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-xl hover:bg-white/20 transition duration-200">
                  <span className="flex items-center"><TrendingUp className="h-5 w-5 mr-3" /> Online Exams</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-xl hover:bg-white/20 transition duration-200">
                  <span className="flex items-center"><FileText className="h-5 w-5 mr-3" /> Course Files</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentPortal;
