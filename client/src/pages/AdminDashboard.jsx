import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Bus, MapPin, Settings, BarChart2, Plus, Edit, Trash, CheckCircle, AlertTriangle, Search, Filter, Loader2 } from 'lucide-react';
import axios from 'axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalStudents: 1250,
    totalTeachers: 85,
    activeBuses: 12,
    pendingPayments: 45
  });

  const [buses, setBuses] = useState([
    { id: 1, number: 'BUS-001', driver: 'John Smith', route: 'Green Line', status: 'active', students: 42 },
    { id: 2, number: 'BUS-002', driver: 'Robert Brown', route: 'Blue Line', status: 'active', students: 38 },
    { id: 3, number: 'BUS-003', driver: 'David Wilson', route: 'Red Line', status: 'maintenance', students: 0 },
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Johnson', role: 'student', email: 'alice@student.com', class: '10-A' },
    { id: 2, name: 'Bob Thompson', role: 'teacher', email: 'bob@teacher.com', class: '10-A' },
    { id: 3, name: 'Charlie Davis', role: 'parent', email: 'charlie@parent.com', children: 2 },
  ]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart2 className="h-5 w-5" /> },
    { id: 'users', label: 'User Management', icon: <Users className="h-5 w-5" /> },
    { id: 'buses', label: 'Bus Fleet', icon: <Bus className="h-5 w-5" /> },
    { id: 'routes', label: 'Routes & Stops', icon: <MapPin className="h-5 w-5" /> },
    { id: 'settings', label: 'System Settings', icon: <Settings className="h-5 w-5" /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-bold transition duration-200 ${activeTab === tab.id ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <span className="mr-3">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">A</div>
            <div>
              <p className="text-sm font-bold text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        
        {/* Mobile Header */}
        <div className="md:hidden flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
          <button className="p-2 bg-white rounded-lg shadow-sm"><Search className="h-5 w-5 text-gray-500" /></button>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Students', value: stats.totalStudents, icon: <Users />, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Total Teachers', value: stats.totalTeachers, icon: <Users />, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Active Buses', value: stats.activeBuses, icon: <Bus />, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Pending Fees', value: stats.pendingPayments, icon: <BarChart2 />, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{s.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{s.value}</p>
                  </div>
                  <div className={`${s.bg} ${s.color} p-4 rounded-2xl`}>{s.icon}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center justify-between">
                  Recent User Registrations
                  <button className="text-primary text-xs font-bold hover:underline">View All</button>
                </h3>
                <div className="space-y-4">
                  {users.map((u, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center font-bold text-primary border border-gray-100">{u.name.charAt(0)}</div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{u.name}</p>
                          <p className="text-xs text-gray-500 capitalize">{u.role}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">2h ago</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center justify-between">
                  Bus Fleet Status
                  <button className="text-primary text-xs font-bold hover:underline">Monitor Live</button>
                </h3>
                <div className="space-y-4">
                  {buses.map((b, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${b.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                          <Bus className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{b.number}</p>
                          <p className="text-xs text-gray-500">{b.route}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${b.status === 'active' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}>
                        {b.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
              <button className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center hover:bg-primary-dark transition duration-200">
                <Plus className="h-5 w-5 mr-2" /> Add User
              </button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input type="text" placeholder="Search users..." className="pl-10 w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-primary focus:border-primary" />
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-primary transition-colors"><Filter className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 border-b border-gray-100">
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Details</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map((u, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition duration-150 group">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-xs">{u.name.charAt(0)}</div>
                            <span className="font-bold text-gray-900 text-sm">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${u.role === 'admin' ? 'bg-purple-100 text-purple-600' : u.role === 'teacher' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">{u.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{u.class || `${u.children} children`}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 text-gray-400 hover:text-primary"><Edit className="h-4 w-4" /></button>
                            <button className="p-2 text-gray-400 hover:text-red-500"><Trash className="h-4 w-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs would follow similar patterns */}
        {activeTab === 'buses' && (
          <div className="space-y-8 text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <Bus className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900">Bus Fleet Management</h2>
            <p className="text-gray-500 max-w-sm mx-auto">This section allows you to manage the bus fleet, assign drivers, and monitor maintenance schedules.</p>
            <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold mt-6 shadow-md hover:bg-primary-dark transition duration-200">Manage Fleet</button>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;
