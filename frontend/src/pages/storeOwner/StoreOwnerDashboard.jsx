import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';

const StoreOwnerDashboard = () => {
  const [storeData, setStoreData] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [storeResponse, ratingsResponse] = await Promise.all([
        api.get('/store-owner/store'),
        api.get('/store-owner/ratings')
      ]);
      setStoreData(storeResponse.data);
      setRatings(ratingsResponse.data.ratings);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="store-owner-dashboard">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-black text-slate-900 tracking-tight font-display mb-3" data-testid="dashboard-title">Performance Analytics</h1>
          <p className="text-slate-500 font-medium text-lg">Monitor your store's growth and customer satisfaction</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading analytics...</p>
          </div>
        ) : storeData ? (
          <>
            {/* Premium Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-premium transition-smooth group" data-testid="store-info-card">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-1">Average Score</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-4xl font-black text-slate-900 font-display" data-testid="store-average-rating">{storeData.averageRating}</h3>
                  <span className="text-amber-500 font-bold mb-1">★</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-premium transition-smooth group">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-1">Total Voices</p>
                <h3 className="text-4xl font-black text-slate-900 font-display" data-testid="store-total-ratings">{storeData.totalRatings}</h3>
              </div>

              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-premium transition-smooth group md:col-span-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-2 text-indigo-500">Store Profile</p>
                    <h2 className="text-3xl font-black text-slate-900 font-display mb-1" data-testid="store-name">{storeData.name}</h2>
                    <p className="text-slate-500 font-medium" data-testid="store-email">{storeData.email}</p>
                  </div>
                  <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Managed from</p>
                    <p className="text-xs font-bold text-slate-700 truncate max-w-[200px]" data-testid="store-address">{storeData.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Ratings Table */}
            <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden" data-testid="ratings-section">
              <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                <h2 className="text-2xl font-black text-slate-900 font-display" data-testid="ratings-title">Recent Feedbacks</h2>
                <div className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">Live Updates</div>
              </div>

              {ratings.length === 0 ? (
                <div className="p-20 text-center" data-testid="no-ratings">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Quiet in here...</h3>
                  <p className="text-slate-500 font-medium">Wait for your first customer review!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</th>
                        <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                        <th className="px-10 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Verdict</th>
                        <th className="px-10 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Moment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {ratings.map((rating) => (
                        <tr key={rating.id} className="hover:bg-indigo-50/30 transition-smooth group" data-testid={`rating-row-${rating.id}`}>
                          <td className="px-10 py-6">
                            <div className="flex flex-col">
                              <span className="text-slate-900 font-bold group-hover:text-indigo-600 transition-smooth" data-testid={`rating-user-name-${rating.id}`}>{rating.user?.name || 'Anonymous'}</span>
                              <span className="text-xs text-slate-400" data-testid={`rating-user-email-${rating.id}`}>{rating.user?.email || 'No email provided'}</span>
                            </div>
                          </td>
                          <td className="px-10 py-6">
                            <p className="text-xs font-medium text-slate-500 max-w-xs truncate" data-testid={`rating-user-address-${rating.id}`}>
                              {rating.user?.address || 'Location unknown'}
                            </p>
                          </td>
                          <td className="px-10 py-6 text-center">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-lg text-amber-700 font-black text-base shadow-sm" data-testid={`rating-value-${rating.id}`}>
                              <svg className="w-3.5 h-3.5 fill-amber-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                              {rating.rating}
                            </div>
                          </td>
                          <td className="px-10 py-6 text-right">
                            <span className="text-xs font-bold text-slate-400" data-testid={`rating-date-${rating.id}`}>
                              {new Date(rating.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="bg-rose-50 border border-rose-100 p-12 rounded-[40px] text-center">
            <h2 className="text-2xl font-black text-rose-600 font-display">Store Not Found</h2>
            <p className="text-rose-500 font-medium">We couldn't retrieve your store's information. Contact support.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;