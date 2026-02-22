import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [filters, sortBy, sortOrder]);

  const fetchUsers = async () => {
    try {
      const params = new URLSearchParams({ ...filters, sortBy, sortOrder });
      const response = await api.get(`/admin/users?${params}`);
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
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
    <div className="min-h-screen bg-slate-50" data-testid="admin-users-page">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <Link to="/admin/dashboard" className="text-indigo-600 font-bold text-sm hover:text-indigo-700 transition-smooth flex items-center gap-1 mb-2" data-testid="back-to-dashboard">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
              Return to Control
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight font-display" data-testid="page-title">User Directory</h1>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-smooth flex items-center gap-2"
            data-testid="add-user-btn"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
            Provision User
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 mb-8" data-testid="filters-section">
          <div className="flex items-center gap-2 mb-6 text-indigo-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            <span className="text-xs font-black uppercase tracking-widest">Advanced Filters</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Name</label>
              <input
                type="text"
                placeholder="Search name..."
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900"
                data-testid="filter-name-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Protocol</label>
              <input
                type="text"
                placeholder="Search email..."
                value={filters.email}
                onChange={(e) => setFilters({ ...filters, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900"
                data-testid="filter-email-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Physical Location</label>
              <input
                type="text"
                placeholder="Search address..."
                value={filters.address}
                onChange={(e) => setFilters({ ...filters, address: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900"
                data-testid="filter-address-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">System Privilege</label>
              <select
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 appearance-none font-medium"
                data-testid="filter-role-select"
              >
                <option value="">All Access Levels</option>
                <option value="admin">Administrator</option>
                <option value="user">Global User</option>
                <option value="store_owner">Store Partner</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden" data-testid="users-table">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Accessing user vault...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th
                      onClick={() => handleSort('name')}
                      className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-smooth"
                      data-testid="sort-name"
                    >
                      <div className="flex items-center gap-2">
                        Profile {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort('email')}
                      className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-smooth"
                      data-testid="sort-email"
                    >
                      Security Info {sortBy === 'email' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Primary Address
                    </th>
                    <th
                      onClick={() => handleSort('role')}
                      className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-smooth"
                      data-testid="sort-role"
                    >
                      Role {sortBy === 'role' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-10 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Admin Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-10 py-20 text-center text-slate-500 font-medium">
                        No active users found matching your request
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id} className="hover:bg-indigo-50/30 transition-smooth group" data-testid={`user-row-${user.id}`}>
                        <td className="px-10 py-6 whitespace-nowrap" data-testid={`user-name-${user.id}`}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-black text-sm">
                              {user.name.charAt(0)}
                            </div>
                            <span className="text-slate-900 font-bold group-hover:text-indigo-600 transition-smooth">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-10 py-6 whitespace-nowrap" data-testid={`user-email-${user.id}`}>
                          <span className="text-slate-500 font-medium">{user.email}</span>
                        </td>
                        <td className="px-10 py-6" data-testid={`user-address-${user.id}`}>
                          <div className="max-w-[200px] truncate text-slate-400 text-xs font-semibold uppercase tracking-wider">{user.address}</div>
                        </td>
                        <td className="px-10 py-6 text-center" data-testid={`user-role-${user.id}`}>
                          <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${user.role === 'admin' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                            user.role === 'store_owner' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                              'bg-indigo-50 text-indigo-600 border border-indigo-100'
                            }`}>
                            {user.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-10 py-6 whitespace-nowrap text-right">
                          <button
                            onClick={() => navigate(`/admin/users/${user.id}`)}
                            className="inline-flex items-center gap-2 group/btn px-4 py-2 bg-slate-50 text-slate-600 hover:bg-slate-900 hover:text-white rounded-xl font-bold text-xs transition-smooth shadow-sm"
                            data-testid={`view-user-btn-${user.id}`}
                          >
                            Inspection
                            <svg className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                          </button>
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

      {/* Add User Modal */}
      {showAddModal && (
        <AddUserModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            fetchUsers();
          }}
        />
      )}
    </div>
  );
};

const AddUserModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/admin/users', formData);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Failed to add user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-50 p-6 animate-in fade-in duration-300" data-testid="add-user-modal">
      <div className="bg-white rounded-[40px] p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-premium border border-slate-100 flex flex-col gap-8 animate-in zoom-in-95 duration-300">
        <div className="text-center">
          <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-highlight">
            <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 font-display">Provision User</h2>
          <p className="text-slate-500 font-medium">Establish new credentials for system access</p>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 px-6 py-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300" data-testid="add-user-error">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-medium"
                required
                minLength={20}
                maxLength={60}
                placeholder="20-60 characters"
                data-testid="add-user-name-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-medium"
                required
                placeholder="name@company.com"
                data-testid="add-user-email-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Cipher (Password)</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-medium"
                required
                pattern="^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?&quot;:{}|<>]).{8,16}$"
                placeholder="8-16 chars, 1 Up, 1 Special"
                data-testid="add-user-password-input"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Protocol (Role)</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-bold appearance-none"
                data-testid="add-user-role-select"
              >
                <option value="user">Global User</option>
                <option value="admin">Administrator</option>
                <option value="store_owner">Store Partner</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Physical Location Base</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-smooth text-slate-900 font-medium"
              rows="3"
              required
              maxLength={400}
              placeholder="Full physical address..."
              data-testid="add-user-address-input"
            />
          </div>

          <div className="flex gap-4 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-8 py-4 text-slate-500 font-bold hover:bg-slate-50 rounded-2xl transition-smooth"
              data-testid="cancel-add-user-btn"
            >
              Cancel Request
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 shadow-xl shadow-slate-100 transition-smooth disabled:opacity-50"
              data-testid="submit-add-user-btn"
            >
              {loading ? 'Processing...' : 'Provision Now'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminUsers;
