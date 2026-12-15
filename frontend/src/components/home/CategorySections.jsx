import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Bookmark, Lock, LayoutGrid, Sparkles } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const CategorySections = () => {
  const [selectedSection, setSelectedSection] = useState('india');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toggleBookmark, isBookmarked } = useAuth();

  const sections = [
    { id: 'india', name: 'India National' },
    { id: 'world', name: 'World Affairs' },
    { id: 'politics', name: 'Politics' },
    { id: 'business', name: 'Business' },
    { id: 'technology', name: 'Technology' },
    { id: 'sports', name: 'Sports' },
    { id: 'entertainment', name: 'Entertainment' }
  ];

  useEffect(() => {
    const fetchCategoryArticles = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/articles?category=${selectedSection}&limit=6`);
        setArticles(res.data.articles || []);
      } catch (err) {
        console.error('Error fetching category section:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryArticles();
  }, [selectedSection]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Avela-Inspired "Different Ways to Care, One Connected Platform" Ecosystem Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 mb-8 border-b border-[#e1e6d8]">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-[#4b612e] uppercase tracking-[0.16em]">
            <LayoutGrid className="w-3 h-3 text-[#5c723b]" />
            <span>Specialized Desks</span>
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#152c21] leading-[1.1]">
            Different Desks to Follow, One Connected Platform
          </h2>
          <p className="text-xs sm:text-sm text-[#566355] max-w-xl leading-relaxed">
            Simplify global intelligence, empower rapid market research, and explore curated reporting across every specialized bureau.
          </p>

          {/* Desk Selector Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setSelectedSection(sec.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedSection === sec.id
                    ? 'bg-[#152c21] text-white shadow-sm'
                    : 'bg-white text-[#566355] border border-[#dce3d1] hover:bg-[#eef2e6] hover:text-[#152c21]'
                }`}
              >
                {sec.name}
              </button>
            ))}
          </div>
        </div>

        {/* Signature Avela Orbital Connected Platform Graphic */}
        <div className="lg:col-span-5">
          <div className="avela-olive-card rounded-[2rem] p-6 h-56 relative flex items-center justify-center overflow-hidden">
            {/* Concentric dashed orbital circles */}
            <div className="absolute w-64 h-64 rounded-full border border-dashed border-white/25 pointer-events-none" />
            <div className="absolute w-40 h-40 rounded-full border border-dashed border-white/35 pointer-events-none" />

            {/* Center botanical white glass emblem */}
            <div className="relative z-10 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg">
              <Sparkles className="w-7 h-7 text-white" />
            </div>

            {/* 4 Orbital Pill Nodes matching Connect / Care / Coordinate / Decide */}
            <span className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-[#152c21] text-[10px] font-bold shadow-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5c723b]" /> Connect
            </span>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-[#152c21] text-[10px] font-bold shadow-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5c723b]" /> Decide
            </span>
            <span className="absolute left-5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-white text-[#152c21] text-[10px] font-bold shadow-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5c723b]" /> Verify
            </span>
            <span className="absolute right-5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-white text-[#152c21] text-[10px] font-bold shadow-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5c723b]" /> Analyze
            </span>
          </div>
        </div>
      </div>

      {/* Grid of articles for selected category */}
      {loading ? (
        <div className="py-20 text-center text-[#566355]">
          <div className="inline-block w-7 h-7 border-2 border-[#5c723b] border-t-transparent rounded-full animate-spin mb-2" />
          <p className="text-xs">Fetching latest {selectedSection} dispatches...</p>
        </div>
      ) : articles.length === 0 ? (
        <div className="py-16 text-center text-[#566355] bg-white rounded-[1.5rem] border border-[#dce3d1] mt-6">
          <p className="text-xs">No dispatches available under this desk right now.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <div
              key={art.id}
              className="bg-white rounded-[1.5rem] p-5 border border-[#dce3d1] hover:border-[#5c723b]/60 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="relative rounded-xl overflow-hidden h-44 mb-4 bg-[#eef2e6]">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/95 text-[#152c21] border border-[#dce3d1] shadow-sm">
                      {art.category}
                    </span>
                    {art.accessLevel && art.accessLevel !== 'free' && (
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#152c21] text-white flex items-center space-x-0.5 shadow-sm">
                        <Lock className="w-2.5 h-2.5 text-[#c8dbab]" />
                        <span>{art.accessLevel}</span>
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => toggleBookmark(art.id)}
                    className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 hover:bg-white text-[#35483a] hover:text-[#4b612e] shadow-sm transition-colors"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked(art.id) ? 'fill-[#4b612e] text-[#4b612e]' : ''}`} />
                  </button>
                </div>

                <Link to={`/article/${art.slug || art.id}`}>
                  <h3 className="font-sans text-base font-semibold text-[#152c21] group-hover:text-[#4b612e] transition-colors line-clamp-2 leading-snug mb-2">
                    {art.title}
                  </h3>
                </Link>

                <p className="text-xs text-[#566355] line-clamp-2 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#566355] pt-3 mt-4 border-t border-[#e9eee0]">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-[#4b612e]" />
                  <span>{art.readTime || '5 min read'}</span>
                </div>
                <Link
                  to={`/article/${art.slug || art.id}`}
                  className="font-semibold text-[#152c21] hover:text-[#4b612e] flex items-center space-x-1 text-xs"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
