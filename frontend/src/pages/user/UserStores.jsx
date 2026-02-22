import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../api/axios';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [ratingModal, setRatingModal] = useState(null);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    fetchStores();
  }, [searchTerm, sortBy, sortOrder]);

  const fetchStores = async () => {
    try {
      const params = new URLSearchParams({ name: searchTerm, address: searchTerm, sortBy, sortOrder });
      const response = await api.get(`/user/stores?${params}`);
      setStores(response.data);
    } catch (error) {
      console.error('Failed to fetch stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRatingSubmit = async (storeId, rating) => {
    try {
      await api.post('/user/ratings', { storeId, rating });
      setRatingModal(null);
      fetchStores();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to submit rating');
    }
  };

  const handleRatingUpdate = async (ratingId, rating) => {
    try {
      await api.put(`/user/ratings/${ratingId}`, { rating });
      setRatingModal(null);
      fetchStores();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to update rating');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="user-stores-page">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight font-display mb-3" data-testid="page-title">Explore Stores</h1>
            <p className="text-slate-500 font-medium text-lg">Discover the best-rated stores and share your experience</p>
          </div>

          <div className="w-full md:w-96">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-smooth text-slate-900 shadow-sm pr-12 font-medium"
                data-testid="search-input"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-500 transition-smooth">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Curating stores...</p>
          </div>
        ) : stores.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-slate-200" data-testid="no-stores">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No stores found</h3>
            <p className="text-slate-500">Try adjusting your search terms or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stores.map((store) => (
              <div key={store.id} className="group bg-white rounded-3xl p-8 hover:shadow-premium border border-slate-100 transition-smooth flex flex-col items-start gap-4 h-full relative" data-testid={`store-card-${store.id}`}>
                <div className="absolute top-8 right-8 flex flex-col items-end">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 rounded-xl text-amber-700 font-black text-sm shadow-sm">
                    <svg className="w-4 h-4 fill-amber-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    {store.overallRating}
                  </div>
                </div>

                <div className="mb-2">
                  <h3 className="text-2xl font-black text-slate-900 font-display group-hover:text-indigo-600 transition-smooth mb-2" data-testid={`store-name-${store.id}`}>{store.name}</h3>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed" data-testid={`store-address-${store.id}`}>{store.address}</p>
                </div>

                <div className="mt-auto w-full pt-6 flex flex-col gap-4">
                  {store.userRating && (
                    <div className="flex items-center justify-between px-4 py-3 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                      <span className="text-xs font-black text-indigo-900 uppercase tracking-widest leading-none">Your Verdict</span>
                      <div className="flex items-center gap-1 font-black text-indigo-600" data-testid={`store-user-rating-${store.id}`}>
                        <svg className="w-3.5 h-3.5 fill-indigo-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        {store.userRating}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setRatingModal(store)}
                    className={`w-full py-4 rounded-2xl font-bold transition-smooth flex items-center justify-center gap-2 shadow-lg ${store.userRating
                      ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-100'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100 hover:shadow-indigo-200'
                      }`}
                    data-testid={`rate-store-btn-${store.id}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    {store.userRating ? 'Update Review' : 'Rate Experience'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modern Rating Modal */}
      {ratingModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-50 p-6 animate-in fade-in duration-300" data-testid="rating-modal">
          <div className="bg-white rounded-[40px] p-12 max-w-md w-full shadow-premium border border-slate-100 flex flex-col gap-10 animate-in zoom-in-95 duration-300">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-highlight">
                <svg className="w-10 h-10 text-amber-500 fill-amber-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-2 font-display" data-testid="rating-modal-title">
                {ratingModal.userRating ? 'Revise Your' : 'How was your'} Rating?
              </h2>
              <p className="text-slate-500 font-bold px-4">{ratingModal.name}</p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex justify-center gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => {
                      if (ratingModal.userRating) {
                        handleRatingUpdate(ratingModal.ratingId, star);
                      } else {
                        handleRatingSubmit(ratingModal.id, star);
                      }
                    }}
                    className="group relative transition-all duration-300 hover:scale-125"
                    data-testid={`rating-star-${star}`}
                  >
                    <svg
                      className={`w-12 h-12 transition-all duration-300 ${(hoverRating || ratingModal.userRating || 0) >= star
                        ? 'fill-amber-400 text-amber-400 scale-110'
                        : 'fill-slate-100 text-slate-100'
                        }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                ))}
              </div>
              <p className="text-center font-black text-slate-300 text-[10px] uppercase tracking-[0.2em]">Select your star score</p>
            </div>

            <button
              onClick={() => {
                setRatingModal(null);
                setHoverRating(0);
              }}
              className="w-full py-4 text-slate-400 font-bold hover:text-slate-900 transition-smooth"
              data-testid="close-rating-modal-btn"
            >
              Maybe later
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserStores;
