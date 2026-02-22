import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    fetchStores();
  }, [filters, sortBy, sortOrder]);

  const fetchStores = async () => {
    try {
      const params = new URLSearchParams({ ...filters, sortBy, sortOrder });
      const response = await api.get(`/admin/stores?${params}`);
      setStores(response.data);
    } catch (error) {
      console.error('Failed to fetch stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="admin-stores-page">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <Link to="/admin/dashboard" className="text-emerald-600 font-bold text-sm hover:text-emerald-700 transition-smooth flex items-center gap-1 mb-2" data-testid="back-to-dashboard">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
              Return to Control
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight font-display" data-testid="page-title">Store Catalog</h1>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-smooth flex items-center gap-2"
            data-testid="add-store-btn"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
            Register Store
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 mb-8" data-testid="filters-section">
          <div className="flex items-center gap-2 mb-6 text-emerald-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            <span className="text-xs font-black uppercase tracking-widest">Catalog Filters</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Store Brand</label>
              <input
                type="text"
                placeholder="Search name..."
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-smooth text-slate-900"
                data-testid="filter-name-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Protocol</label>
              <input
                type="text"
                placeholder="Search email..."
                value={filters.email}
                onChange={(e) => setFilters({ ...filters, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-smooth text-slate-900"
                data-testid="filter-email-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Distribution Area</label>
              <input
                type="text"
                placeholder="Search address..."
                value={filters.address}
                onChange={(e) => setFilters({ ...filters, address: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-smooth text-slate-900"
                data-testid="filter-address-input"
              />
            </div>
          </div>
        </div>

        {/* Stores Table */}
        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden" data-testid="stores-table">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Scanning catalog...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th
                      onClick={() => handleSort('name')}
                      className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-emerald-600 transition-smooth"
                      data-testid="sort-name"
                    >
                      Store Listing {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      onClick={() => handleSort('email')}
                      className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-emerald-600 transition-smooth"
                      data-testid="sort-email"
                    >
                      Administrative Email {sortBy === 'email' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Physical Location
                    </th>
                    <th
                      onClick={() => handleSort('rating')}
                      className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-emerald-600 transition-smooth"
                      data-testid="sort-rating"
                    >
                      Market Score {sortBy === 'rating' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {stores.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-10 py-20 text-center text-slate-500 font-medium">
                        No stores registered in the current sector
                      </td>
                    </tr>
                  ) : (
                    stores.map((store) => (
                      <tr key={store.id} className="hover:bg-emerald-50/30 transition-smooth group" data-testid={`store-row-${store.id}`}>
                        <td className="px-10 py-6 whitespace-nowrap" data-testid={`store-name-${store.id}`}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-black text-sm">
                              {store.name.charAt(0)}
                            </div>
                            <span className="text-slate-900 font-bold group-hover:text-emerald-600 transition-smooth">{store.name}</span>
                          </div>
                        </td>
                        <td className="px-10 py-6 whitespace-nowrap" data-testid={`store-email-${store.id}`}>
                          <span className="text-slate-500 font-medium">{store.email}</span>
                        </td>
                        <td className="px-10 py-6" data-testid={`store-address-${store.id}`}>
                          <div className="max-w-[200px] truncate text-slate-400 text-xs font-semibold uppercase tracking-wider">{store.address}</div>
                        </td>
                        <td className="px-10 py-6 text-center" data-testid={`store-rating-${store.id}`}>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-lg text-amber-700 font-black text-sm shadow-sm">
                            <svg className="w-3.5 h-3.5 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            {store.rating}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add Store Modal */}
      {showAddModal && (
        <AddStoreModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            fetchStores();
          }}
        />
      )}
    </div>
  );
};

const AddStoreModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    ownerName: '',
    ownerPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/admin/stores', formData);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Failed to add store');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-50 p-6 animate-in fade-in duration-300" data-testid="add-store-modal">
      <div className="bg-white rounded-[40px] p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-premium border border-slate-100 flex flex-col gap-8 animate-in zoom-in-95 duration-300">
        <div className="text-center">
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-highlight">
            <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 font-display">Expand Catalog</h2>
          <p className="text-slate-500 font-medium">Establish a new store listing and owner profile</p>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 px-6 py-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300" data-testid="add-store-error">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Store Info */}
          <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 space-y-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Store Profile Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Brand Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-smooth text-slate-900 font-medium"
                  required
                  minLength={20}
                  maxLength={60}
                  placeholder="20-60 characters"
                  data-testid="add-store-name-input"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Store Admin Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-smooth text-slate-900 font-medium"
                  required
                  placeholder="store@verified.com"
                  data-testid="add-store-email-input"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Distribution Center Address</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-smooth text-slate-900 font-medium"
                rows="2"
                required
                maxLength={400}
                placeholder="Full operational address..."
                data-testid="add-store-address-input"
              />
            </div>
          </div>

          {/* Owner Info */}
          <div className="p-8 bg-indigo-50/50 rounded-[32px] border border-indigo-100/50 space-y-6">
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-2">Assign Primary Partner</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Partner Full Identity</label>
                <input
                  type="text"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-indigo-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-medium"
                  required
                  minLength={20}
                  maxLength={60}
                  placeholder="Partner name (20-60 chars)"
                  data-testid="add-store-owner-name-input"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Secure Protocol (Password)</label>
                <input
                  type="password"
                  value={formData.ownerPassword}
                  onChange={(e) => setFormData({ ...formData, ownerPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-indigo-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-medium"
                  required
                  pattern="^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?&quot;:{}|<>]).{8,16}$"
                  placeholder="8-16 chars, 1 Up, 1 Special"
                  data-testid="add-store-owner-password-input"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-100/50 rounded-lg text-[10px] font-bold text-indigo-600">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Identifier: owner_{formData.email || 'pending'}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-8 py-4 text-slate-500 font-bold hover:bg-slate-50 rounded-2xl transition-smooth"
              data-testid="cancel-add-store-btn"
            >
              Abort Registry
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-smooth disabled:opacity-50"
              data-testid="submit-add-store-btn"
            >
              {loading ? 'Registering...' : 'Confirm Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminStores;
