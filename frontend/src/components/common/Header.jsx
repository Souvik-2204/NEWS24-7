import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, X, User, Shield, Bookmark, LogOut, ChevronDown, ArrowUpRight, LayoutGrid } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Header = () => {
  const [currentDate, setCurrentDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout, isEditorialStaff } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
      setCurrentDate(now.toLocaleDateString('en-US', options));
    };
    updateTime();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="w-full bg-[#f7f8f3]/90 backdrop-blur-xl border-b border-[#e1e6d8] sticky top-0 z-40 transition-colors">
      {/* Top Masthead Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[5rem] py-2.5 flex items-center justify-between gap-4">
        
        {/* Left Side: Menu Toggle & Date Eyebrow */}
        <div className="flex items-center space-x-3.5">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2.5 rounded-full bg-white hover:bg-[#eef2e6] border border-[#dce3d1] text-[#152c21] transition-colors shadow-sm"
            title="Toggle Navigation Menu"
            aria-label="Navigation Menu"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div className="hidden md:flex flex-col">
            <span className="text-[11px] font-medium text-[#566355] tracking-wide">
              {currentDate || 'Global Daily Briefing'}
            </span>
            <span className="text-[10px] text-[#4b612e] font-semibold tracking-[0.14em] uppercase flex items-center gap-1 mt-0.5">
              <LayoutGrid className="w-2.5 h-2.5 text-[#5c723b]" />
              <span>Global Edition • Vol. 148 No. 24</span>
            </span>
          </div>
        </div>

        {/* Center: Modern Architectural Masthead inspired by Avela */}
        <div
          className="flex flex-col items-center justify-center cursor-pointer py-1 group"
          onClick={() => navigate('/')}
        >
          <div className="flex items-center gap-2">
            <h1 className="font-sans tracking-[-0.04em] text-2xl sm:text-3xl font-bold text-[#152c21] leading-none">
              NEWS{' '}
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#e6eed8] text-[#2c3f1d] font-semibold text-xl sm:text-2xl tracking-tight border border-[#cfe0b6]">
                24*7
              </span>
            </h1>
          </div>
          <span className="text-[9px] uppercase tracking-[0.26em] text-[#566355] font-sans hidden sm:block mt-1.5 font-semibold">
            Intelligence Beyond Complexity
          </span>
        </div>

        {/* Right Side: Pill Search, Forest-Green CTA & Account */}
        <div className="flex items-center space-x-2.5">
          {/* Pill Search */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dispatches, tickers..."
              className="w-48 xl:w-56 bg-white border border-[#dce3d1] focus:border-[#5c723b] text-xs text-[#152c21] placeholder-[#7c8a7a] rounded-full pl-9 pr-3.5 py-2 outline-none transition-all duration-200 shadow-sm"
            />
            <Search className="w-3.5 h-3.5 text-[#566355] absolute left-3 pointer-events-none" />
          </form>

          {/* Deep Forest Green Pill CTA matching Avela's EXPLORE button */}
          <Link
            to="/subscriptions"
            className="px-4 py-2 rounded-full bg-[#152c21] hover:bg-[#214232] text-white font-semibold text-xs tracking-wide transition-all duration-200 hover:scale-[1.03] shadow-sm flex items-center space-x-1.5"
          >
            <span>Subscribe</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#c8dbab]" />
          </Link>

          {/* User Account / Login */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-2 p-1 pr-2.5 rounded-full bg-white border border-[#dce3d1] hover:border-[#5c723b]/60 transition-colors shadow-sm"
              >
                <img
                  src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-xs font-semibold text-[#152c21] hidden xl:inline max-w-[90px] truncate">
                  {user.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#566355]" />
              </button>

              {/* User Dropdown */}
              {userMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-white border border-[#dce3d1] rounded-2xl shadow-xl py-2 z-50 animate-fade-in"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <div className="px-4 py-3 border-b border-[#e9eee0] bg-[#f7f8f3]">
                    <p className="text-[11px] text-[#566355]">Signed in as</p>
                    <p className="text-sm font-bold text-[#152c21] truncate">{user.name}</p>
                    <div className="flex items-center space-x-2 mt-1.5">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#e6eed8] text-[#2c3f1d] font-semibold">
                        {user.role}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#152c21] text-white font-semibold">
                        {user.tier} Tier
                      </span>
                    </div>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/dashboard"
                      className="flex items-center px-4 py-2 text-xs text-[#35483a] hover:bg-[#eef2e6] hover:text-[#152c21]"
                    >
                      <User className="w-4 h-4 mr-2.5 text-[#5c723b]" />
                      Reader Dashboard
                    </Link>
                    <Link
                      to="/saved"
                      className="flex items-center px-4 py-2 text-xs text-[#35483a] hover:bg-[#eef2e6] hover:text-[#152c21]"
                    >
                      <Bookmark className="w-4 h-4 mr-2.5 text-[#5c723b]" />
                      Saved Stories ({user.bookmarks?.length || 0})
                    </Link>
                    {isEditorialStaff && (
                      <Link
                        to="/admin"
                        className="flex items-center px-4 py-2 text-xs text-[#4b612e] hover:bg-[#eef2e6] font-bold"
                      >
                        <Shield className="w-4 h-4 mr-2.5 text-[#4b612e]" />
                        Admin & Editorial Panel
                      </Link>
                    )}
                  </div>

                  <div className="border-t border-[#e9eee0] pt-1">
                    <button
                      onClick={logout}
                      className="w-full flex items-center px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 text-left font-medium"
                    >
                      <LogOut className="w-4 h-4 mr-2.5 text-rose-600" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-full border border-[#dce3d1] bg-white hover:bg-[#eef2e6] text-xs font-semibold text-[#152c21] transition-colors shadow-sm"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Slide-out Navigation Drawer */}
      {menuOpen && (
        <div className="bg-[#fbfcf9] border-b border-[#e1e6d8] px-6 py-6 transition-all duration-300 shadow-lg">
          <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.14em] text-[#4b612e] uppercase mb-3">:: Main Desks</h4>
              <ul className="space-y-2 text-sm text-[#35483a]">
                <li><Link to="/world" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">World Affairs</Link></li>
                <li><Link to="/india" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">India National</Link></li>
                <li><Link to="/politics" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Politics & Governance</Link></li>
                <li><Link to="/markets" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Financial Markets</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.14em] text-[#4b612e] uppercase mb-3">:: Intelligence</h4>
              <ul className="space-y-2 text-sm text-[#35483a]">
                <li><Link to="/business" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Business & Enterprise</Link></li>
                <li><Link to="/technology" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Technology & AI</Link></li>
                <li><Link to="/science" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Science & Space</Link></li>
                <li><Link to="/opinion" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Editorial Columns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.14em] text-[#4b612e] uppercase mb-3">:: Culture & Life</h4>
              <ul className="space-y-2 text-sm text-[#35483a]">
                <li><Link to="/sports" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Sports & Athletics</Link></li>
                <li><Link to="/entertainment" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Entertainment & Arts</Link></li>
                <li><Link to="/subscriptions" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Membership Tiers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.14em] text-[#4b612e] uppercase mb-3">:: Institutional</h4>
              <ul className="space-y-2 text-sm text-[#35483a]">
                <li><Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">About NEWS 24*7</Link></li>
                <li><Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-[#152c21] hover:font-medium">Global Bureaus & Contact</Link></li>
                {isEditorialStaff && (
                  <li><Link to="/admin" onClick={() => setMenuOpen(false)} className="text-[#4b612e] font-bold">Admin Panel</Link></li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
