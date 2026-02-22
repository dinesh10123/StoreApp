import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';

const AdminUserDetail = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserDetails();
  }, [userId]);

  const fetchUserDetails = async () => {
    try {
      const response = await api.get(`/admin/users/${userId}`);
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user details:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="user-detail-page">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <Link to="/admin/users" className="text-indigo-600 font-bold text-sm hover:text-indigo-700 transition-smooth flex items-center gap-1 mb-8" data-testid="back-to-users">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
          Return to Registry
        </Link>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Retrieving identity profile...</p>
          </div>
        ) : user ? (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[48px] shadow-premium border border-slate-100 overflow-hidden" data-testid="user-details-card">
              {/* Profile Header */}
              <div className="bg-slate-900 px-12 py-16 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent"></div>
                <div className="relative flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                  <div className="w-32 h-32 bg-white/10 backdrop-blur-xl rounded-[40px] flex items-center justify-center border border-white/20 shadow-2xl">
                    <span className="text-5xl font-black text-white">{user.name.charAt(0)}</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                      <h1 className="text-4xl font-black text-white font-display" data-testid="user-detail-title">{user.name}</h1>
                      <span className={`inline-flex px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${user.role === 'admin' ? 'bg-rose-500 text-white' :
                        user.role === 'store_owner' ? 'bg-emerald-500 text-white' :
                          'bg-indigo-500 text-white'
                        }`}>
                        {user.role.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-indigo-100 font-medium text-lg opacity-80" data-testid="detail-email">{user.email}</p>
                  </div>
                </div>
              </div>

              {/* Information Grid */}
              <div className="p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Security Clearance</label>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className={`w-3 h-3 rounded-full ${user.role === 'admin' ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
                        <span className="text-slate-900 font-bold capitalize" data-testid="detail-role">{user.role.replace('_', ' ')}</span>
                      </div>
                    </div>

                    {user.role === 'store_owner' && user.storeRating !== undefined && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Platform Reputation</label>
                        <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100">
                          <span className="text-amber-800 font-black">Average Store Score</span>
                          <span className="text-2xl font-black text-amber-600 flex items-center gap-1" data-testid="detail-store-rating">
                            <svg className="w-5 h-5 fill-amber-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            {user.storeRating || 'N/A'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Verified Residence</label>
                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 min-h-[120px]">
                        <p className="text-slate-700 font-medium leading-relaxed" data-testid="detail-address">{user.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-slate-50 flex justify-end">
                  <div className="px-6 py-2 bg-slate-50 rounded-full border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    ID: {user.id}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-rose-50 border border-rose-100 p-20 rounded-[48px] text-center max-w-2xl mx-auto shadow-premium">
            <h2 className="text-3xl font-black text-rose-600 font-display mb-2">Subject Not Found</h2>
            <p className="text-rose-500 font-medium">The requested identity profile does not exist in the active vault.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUserDetail;
