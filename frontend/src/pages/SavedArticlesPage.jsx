import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Bookmark, Clock, ArrowRight, Trash2, ArrowLeft } from 'lucide-react';
import api from '../services/api';

export const SavedArticlesPage = () => {
  const { user, toggleBookmark } = useAuth();
  const [bookmarkedArticles, setBookmarkedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarked = async () => {
      setLoading(true);
      try {
        const res = await api.get('/articles?limit=100');
        const allArticles = res.data.articles || [];
        const userBookmarks = user?.bookmarks || [];
        const filtered = allArticles.filter((a) => userBookmarks.includes(a.id));
        setBookmarkedArticles(filtered);
      } catch (err) {
        console.error('Failed to load saved stories:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarked();
  }, [user?.bookmarks]);

  const handleRemove = async (articleId) => {
    await toggleBookmark(articleId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="pb-8 border-b border-[#e1e6d8] flex items-center justify-between">
        <div>
          <Link to="/" className="inline-flex items-center space-x-1.5 text-xs text-[#566355] hover:text-[#152c21] mb-2 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Front Page</span>
          </Link>
          <h1 className="font-sans text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#152c21]">
            Saved Stories & Reading List
          </h1>
          <p className="text-xs text-[#566355] mt-1 font-normal">
            Archived dispatches saved for offline reference and deep reading.
          </p>
        </div>
        <span className="text-xs px-3.5 py-1.5 rounded-full bg-[#eef2e6] border border-[#dce3d1] text-[#152c21] font-mono font-bold">
          {bookmarkedArticles.length} Stories Saved
        </span>
      </div>

      {loading ? (
        <div className="py-24 text-center text-[#566355]">
          <div className="inline-block w-8 h-8 border-2 border-[#5c723b] border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-xs">Loading reading list...</p>
        </div>
      ) : bookmarkedArticles.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-[1.75rem] border border-[#dce3d1] my-8 shadow-sm">
          <Bookmark className="w-12 h-12 text-[#4b612e] mx-auto mb-3 opacity-60" />
          <h3 className="font-sans text-xl font-semibold text-[#152c21]">No Saved Stories</h3>
          <p className="text-xs text-[#566355] mt-1 max-w-sm mx-auto">
            Click the bookmark icon on any dispatch to save it to your personal institutional library.
          </p>
          <Link
            to="/"
            className="inline-block mt-4 px-5 py-2.5 rounded-full bg-[#152c21] text-white text-xs font-semibold hover:bg-[#224433] shadow-sm"
          >
            Explore Front Page
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {bookmarkedArticles.map((art) => (
            <div
              key={art.id}
              className="bg-white rounded-[1.5rem] p-5 border border-[#dce3d1] shadow-sm hover:border-[#5c723b]/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative rounded-2xl overflow-hidden h-44 mb-4 bg-[#eef2e6]">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/95 text-[#152c21] border border-[#dce3d1] shadow-sm">
                    {art.category}
                  </span>
                  <button
                    onClick={() => handleRemove(art.id)}
                    className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 hover:bg-white text-rose-600 shadow-sm transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <Link to={`/article/${art.slug || art.id}`}>
                  <h3 className="font-sans text-base font-semibold text-[#152c21] group-hover:text-[#4b612e] transition-colors line-clamp-2 leading-snug mb-2">
                    {art.title}
                  </h3>
                </Link>

                <p className="text-xs text-[#566355] line-clamp-2 leading-relaxed font-normal">
                  {art.summary}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-[#566355] pt-4 mt-4 border-t border-[#e9eee0]">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-[#4b612e]" />
                  <span>{art.readTime || '5 min'}</span>
                </div>
                <Link
                  to={`/article/${art.slug || art.id}`}
                  className="font-semibold text-[#152c21] hover:text-[#4b612e] flex items-center space-x-1"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
