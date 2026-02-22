import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (formData.name.length < 20 || formData.name.length > 60) {
      newErrors.name = 'Name must be 20-60 characters';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (formData.password.length < 8 || formData.password.length > 16) {
      newErrors.password = 'Password must be 8-16 characters';
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Must contain an uppercase letter';
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      newErrors.password = 'Must contain a special character';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (formData.address.length > 400) {
      newErrors.address = 'Address max 400 characters';
    }
    if (formData.address.length === 0) {
      newErrors.address = 'Address is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      await signup(formData.name, formData.email, formData.password, formData.address);
      navigate('/user/stores');
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Signup failed. Please try again.';
      setErrors({ submit: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6" data-testid="signup-page">
      <div className="bg-white rounded-2xl shadow-premium p-10 max-w-lg w-full border border-slate-100 transition-smooth my-8">
        <div className="text-center mb-10">
          <div className="inline-block p-3 bg-indigo-50 rounded-xl mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2" data-testid="signup-title">Create Account</h1>
          <p className="text-slate-500 font-medium">Join our global store rating community</p>
        </div>

        {errors.submit && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-xl mb-6 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300" data-testid="signup-error">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-semibold">{errors.submit}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-slate-700 font-semibold mb-2 text-sm" htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-smooth text-slate-900 placeholder-slate-400 ${errors.name ? 'border-rose-300 ring-rose-50' : 'border-slate-200 focus:border-indigo-500'}`}
                placeholder="John Doe"
                required
                data-testid="name-input"
              />
              {errors.name && <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase tracking-wider" data-testid="name-error">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-2 text-sm" htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-smooth text-slate-900 placeholder-slate-400 ${errors.email ? 'border-rose-300 ring-rose-50' : 'border-slate-200 focus:border-indigo-500'}`}
                placeholder="john@example.com"
                required
                data-testid="email-input"
              />
              {errors.email && <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase tracking-wider" data-testid="email-error">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-2 text-sm" htmlFor="address">Shipping Address</label>
            <textarea
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className={`w-full px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-smooth text-slate-900 placeholder-slate-400 ${errors.address ? 'border-rose-300 ring-rose-50' : 'border-slate-200 focus:border-indigo-500'}`}
              rows="3"
              placeholder="Your full address here..."
              required
              data-testid="address-input"
            />
            {errors.address && <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase tracking-wider" data-testid="address-error">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-slate-700 font-semibold mb-2 text-sm" htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-smooth text-slate-900 placeholder-slate-400 ${errors.password ? 'border-rose-300 ring-rose-50' : 'border-slate-200 focus:border-indigo-500'}`}
                placeholder="••••••••"
                required
                data-testid="password-input"
              />
              {errors.password && <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase tracking-wider" data-testid="password-error">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-2 text-sm" htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-smooth text-slate-900 placeholder-slate-400 ${errors.confirmPassword ? 'border-rose-300 ring-rose-50' : 'border-slate-200 focus:border-indigo-500'}`}
                placeholder="••••••••"
                required
                data-testid="confirm-password-input"
              />
              {errors.confirmPassword && <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase tracking-wider" data-testid="confirm-password-error">{errors.confirmPassword}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-2 mt-4"
            data-testid="signup-submit-btn"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Creating account...</span>
              </>
            ) : 'Create Account'}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-slate-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-bold underline-offset-4 hover:underline" data-testid="login-link">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
