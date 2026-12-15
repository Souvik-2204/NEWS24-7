import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
  ArrowDown,
  LayoutGrid,
  Cpu,
  Globe2,
  TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export const HeroSection = () => {
  const [slides, setSlides] = useState([
    {
      id: 'slide_01',
      category: 'POLITICS',
      title: 'The response has been huge says Jenna.',
      accentWord: 'huge',
      subtitle: 'One connected newsroom simplifying global geopolitics, sovereign capital shifts, and policy dispatches in real time.',
      author: 'JOHN MULLER',
      authorRole: 'Chief Political Editor',
      readTime: '10 MIN READ',
      imageUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1600&q=85',
      articleId: 'art_pol_01'
    },
    {
      id: 'slide_02',
      category: 'TECHNOLOGY',
      title: 'Semiconductor Renaissance: India and Taiwan inaugurate $12B mega-fab.',
      accentWord: 'Renaissance',
      subtitle: '2nm silicon fabrication hub marks a pivotal shift in global technological autonomy and supply chain resilience.',
      author: 'DR. PRIYA SEN SHARMA',
      authorRole: 'Technology Affairs Editor',
      readTime: '8 MIN READ',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
      articleId: 'art_tech_01'
    },
    {
      id: 'slide_03',
      category: 'BUSINESS & MARKETS',
      title: 'Global Central Banks signal rate cuts as disinflation solidifies.',
      accentWord: 'solidifies',
      subtitle: 'Synchronized monetary easing projected across Federal Reserve, RBI, and European Central Bank heading into Q3.',
      author: 'ALISTAIR VANCE',
      authorRole: 'Global Macro Strategist',
      readTime: '7 MIN READ',
      imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1600&q=85',
      articleId: 'art_mkt_01'
    },
    {
      id: 'slide_04',
      category: 'WORLD DIPLOMACY',
      title: 'Historic Himalayan Climate Accord signed by eight delegations.',
      accentWord: 'Historic',
      subtitle: 'Multilateral treaty creates $40B glacier preservation endowment with real-time satellite runoff telemetry.',
      author: 'KAVITA RAMACHANDRAN',
      authorRole: 'Foreign Affairs Bureau',
      readTime: '9 MIN READ',
      imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85',
      articleId: 'art_wld_01'
    }
  ]);

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    const fetchHeroSlides = async () => {
      try {
        const res = await api.get('/news/hero-slides');
        if (res.data && res.data.length > 0) {
          setSlides(res.data);
        }
      } catch (err) {
        // Fallback to default slides gracefully
      }
    };
    fetchHeroSlides();
  }, []);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 30000);
    return () => clearInterval(timer);
  }, [isAutoPlay, slides.length]);

  const current = slides[currentSlideIndex] || slides[0];
  const nextSlide = slides[(currentSlideIndex + 1) % slides.length] || slides[0];

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      {/* Avela-Inspired Sunlit Sage & Alabaster Hero Canvas */}
      <div className="relative rounded-[2rem] overflow-hidden avela-hero-aura border border-[#dfe6d4] shadow-[0_24px_60px_-20px_rgba(21,44,33,0.12)] min-h-[580px] flex flex-col justify-between">
        
        {/* Giant Ultra-Subtle Watermark Background Wordmark matching Avela */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0"
        >
          <span className="font-sans font-extrabold text-[10rem] sm:text-[14rem] lg:text-[18rem] tracking-[-0.06em] text-white/75 leading-none whitespace-nowrap">
            NEWS 24*7
          </span>
        </div>

        {/* Main 2-Column Hero Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-7 sm:p-10 lg:p-12 items-center flex-1">
          
          {/* Left Column: Eyebrow, Tight Architectural Headline, Explore Pill */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#4b612e] uppercase">
                <LayoutGrid className="w-3 h-3 text-[#5c723b]" />
                <span>{current.category || 'LIVE GLOBAL INTELLIGENCE'}</span>
              </span>
            </div>

            <div className="space-y-5">
              <Link to={current.articleId ? `/article/${current.articleId}` : '/politics'}>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[3.25rem] font-medium text-[#152c21] leading-[1.08] tracking-[-0.03em] hover:text-[#2a4d3c] transition-colors">
                  {current.title.split(current.accentWord || 'huge').map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="text-[#4e662f] font-semibold">
                          {current.accentWord || 'huge'}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </h2>
              </Link>

              {current.subtitle && (
                <p className="text-[#566355] text-sm sm:text-base font-normal max-w-md leading-relaxed">
                  {current.subtitle}
                </p>
              )}

              {/* Primary Evergreen Pill CTA + Author Meta */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to={current.articleId ? `/article/${current.articleId}` : '/world'}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#152c21] hover:bg-[#224433] text-white text-xs font-semibold tracking-[0.08em] uppercase transition-all duration-200 hover:scale-[1.03] shadow-md"
                >
                  <span>EXPLORE</span>
                  <ArrowUpRight className="w-4 h-4 text-[#c8dbab]" />
                </Link>

                <div className="flex items-center space-x-2.5 bg-white/80 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#dce3d1] shadow-sm">
                  <img
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${current.author || 'JM'}&backgroundColor=eef2e6&textColor=152c21`}
                    alt={current.author}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-[11px] font-semibold text-[#152c21] uppercase tracking-wider">
                    {current.author || 'JOHN MULLER'}
                  </span>
                  <span className="text-[#b6c5a3]">•</span>
                  <span className="flex items-center text-[11px] text-[#4b612e] font-semibold">
                    <Clock className="w-3 h-3 mr-1" />
                    {current.readTime || '10 MIN READ'}
                  </span>
                </div>
              </div>
            </div>

            {/* Slide Switcher + Next Preview Pill */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#dde4d1]">
              <div className="flex items-center space-x-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.id || idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`w-7 h-7 rounded-full text-xs font-semibold transition-all ${
                      currentSlideIndex === idx
                        ? 'bg-[#152c21] text-white shadow-sm'
                        : 'bg-white/75 text-[#566355] hover:bg-white hover:text-[#152c21] border border-[#dce3d1]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                  className="w-7 h-7 rounded-full bg-white/75 border border-[#dce3d1] flex items-center justify-center text-[#566355] hover:text-[#152c21] transition-colors ml-1"
                  title={isAutoPlay ? 'Pause auto-rotation (30s)' : 'Resume auto-rotation'}
                >
                  {isAutoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </button>
              </div>

              <div
                onClick={() => setCurrentSlideIndex((currentSlideIndex + 1) % slides.length)}
                className="flex items-center space-x-2.5 p-1.5 pr-3 rounded-full bg-white/85 hover:bg-white border border-[#dce3d1] cursor-pointer transition-all duration-200 group shadow-sm max-w-[240px]"
              >
                <img
                  src={nextSlide.imageUrl}
                  alt="Next story preview"
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div className="text-left overflow-hidden">
                  <span className="text-[9px] uppercase tracking-wider text-[#4b612e] font-bold block leading-none">
                    NEXT DISPATCH
                  </span>
                  <p className="text-[11px] font-medium text-[#152c21] truncate group-hover:text-[#4b612e] transition-colors mt-0.5">
                    {nextSlide.title}
                  </p>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#566355] group-hover:text-[#152c21] shrink-0" />
              </div>
            </div>
          </div>

          {/* Right Column: Hero Showcase Image + Avela Floating Telemetry Rail + Scroll Cue */}
          <div className="lg:col-span-6 relative flex flex-col space-y-4">
            <div className="relative flex items-center gap-4">
              {/* Main Crossfade Image Frame */}
              <div className="relative flex-1 rounded-[1.75rem] overflow-hidden border border-white/80 shadow-xl h-[330px] sm:h-[380px] bg-[#e6eed8]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id || currentSlideIndex}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${current.imageUrl})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#152c21]/55 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] bg-[#152c21]/75 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        Verified Bureau Photo
                      </span>
                      <span className="text-[10px] font-mono bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full">
                        {current.readTime || '10 MIN READ'}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Avela Floating Vertical Circular Icon Rail */}
              <div className="hidden sm:flex flex-col items-center space-y-3 shrink-0 pr-1">
                <Link
                  to="/technology"
                  title="AI & Tech Wire"
                  className="w-10 h-10 rounded-full bg-white/85 hover:bg-white border border-[#dce3d1] shadow-sm flex items-center justify-center text-[#152c21] hover:scale-105 transition-all"
                >
                  <Cpu className="w-4 h-4 text-[#4b612e]" />
                </Link>
                <div className="flex items-center space-x-2">
                  <Link
                    to="/world"
                    title="Global Intelligence"
                    className="w-11 h-11 rounded-full bg-white border border-[#cfe0b6] shadow-md flex items-center justify-center text-[#152c21] hover:scale-105 transition-all"
                  >
                    <Globe2 className="w-4 h-4 text-[#152c21]" />
                  </Link>
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#35483a] leading-tight hidden xl:block w-20">
                    ADVANCED<br />REPORTING
                  </span>
                </div>
                <Link
                  to="/markets"
                  title="Live Markets"
                  className="w-10 h-10 rounded-full bg-white/85 hover:bg-white border border-[#dce3d1] shadow-sm flex items-center justify-center text-[#152c21] hover:scale-105 transition-all"
                >
                  <TrendingUp className="w-4 h-4 text-[#4b612e]" />
                </Link>
              </div>
            </div>

            {/* Bottom Dual Frosted Mini Dispatch Cards + Scroll Cue */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <Link
                to="/article/art_tech_01"
                className="glass-card glass-card-hover rounded-2xl p-3 flex items-center space-x-3 group"
              >
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=80"
                  alt="Semiconductor node"
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#4b612e] block">
                    TECH DISPATCH
                  </span>
                  <h4 className="font-sans text-xs font-semibold text-[#152c21] group-hover:text-[#4b612e] line-clamp-1">
                    2nm silicon mega-fab inaugurates
                  </h4>
                  <span className="text-[10px] text-[#566355]">7 min read</span>
                </div>
              </Link>

              <Link
                to="/article/art_mkt_01"
                className="glass-card glass-card-hover rounded-2xl p-3 flex items-center space-x-3 group"
              >
                <img
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=300&q=80"
                  alt="Market rally"
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#4b612e] block">
                    MARKETS PULSE
                  </span>
                  <h4 className="font-sans text-xs font-semibold text-[#152c21] group-hover:text-[#4b612e] line-clamp-1">
                    Dalal & Wall St synchronize rally
                  </h4>
                  <span className="text-[10px] text-[#566355]">5 min read</span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Accredited Bureaus & Wire Strip (matching Avela's partner bar) */}
        <div className="relative z-10 bg-white/75 backdrop-blur-md border-t border-[#e1e6d8] px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-8 gap-y-2 text-[11px] font-bold tracking-wide text-[#566355]/85">
            <span className="flex items-center gap-1.5 text-[#152c21]">
              <span className="w-2 h-2 rounded-full bg-[#5c723b]" /> Reuters Wire
            </span>
            <span>Bloomberg Telemetry</span>
            <span>NSE • BSE India</span>
            <span>NASDAQ Global</span>
            <span>Nikkei 225</span>
            <span>AP Syndicate</span>
          </div>
          <a
            href="#market-intelligence"
            className="inline-flex items-center space-x-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#152c21] hover:text-[#4b612e] transition-colors ml-auto"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
};
