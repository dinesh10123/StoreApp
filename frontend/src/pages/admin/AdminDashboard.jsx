import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="admin-dashboard">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-black text-slate-900 tracking-tight font-display mb-3" data-testid="dashboard-title">System Control</h1>
          <p className="text-slate-500 font-medium text-lg">Real-time overview of your platform's ecosystem</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Synchronizing data...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-premium transition-smooth group" data-testid="total-users-card">
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-1">Active Users</p>
                <p className="text-5xl font-black text-slate-900 font-display" data-testid="total-users-count">{stats.totalUsers}</p>
              </div>

              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-premium transition-smooth group" data-testid="total-stores-card">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-1">Registered Stores</p>
                <p className="text-5xl font-black text-slate-900 font-display" data-testid="total-stores-count">{stats.totalStores}</p>
              </div>

              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-premium transition-smooth group" data-testid="total-ratings-card">
                <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                </div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-1">Total Ratings</p>
                <p className="text-5xl font-black text-slate-900 font-display" data-testid="total-ratings-count">{stats.totalRatings}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link to="/admin/users" className="group bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm hover:shadow-premium transition-smooth flex items-center justify-between" data-testid="manage-users-link">
                <div>
                  <h3 className="text-3xl font-black text-slate-900 font-display mb-2 group-hover:text-indigo-600 transition-smooth">User Directory</h3>
                  <p className="text-slate-500 font-medium">Manage permissions, audits, and user accounts</p>
                </div>
                <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-indigo-600 transition-smooth group-hover:translate-x-2">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-white transition-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </Link>

              <Link to="/admin/stores" className="group bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm hover:shadow-premium transition-smooth flex items-center justify-between" data-testid="manage-stores-link">
                <div>
                  <h3 className="text-3xl font-black text-slate-900 font-display mb-2 group-hover:text-emerald-600 transition-smooth">Store Catalog</h3>
                  <p className="text-slate-500 font-medium">Oversee store listings, addresses, and status</p>
                </div>
                <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-emerald-600 transition-smooth group-hover:translate-x-2">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-white transition-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
