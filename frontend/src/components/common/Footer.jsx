import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-[#eef2e6] border-t border-[#dde4d1] text-[#35483a] text-xs mt-20 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#d7e0c8]">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <h2 className="font-sans tracking-[-0.04em] text-3xl font-bold text-[#152c21]">
                NEWS{' '}
                <span className="px-2.5 py-0.5 rounded-full bg-[#dce6cb] text-[#2c3f1d] text-2xl font-semibold">
                  24*7
                </span>
              </h2>
            </div>
            <p className="text-[#566355] text-xs leading-relaxed max-w-sm">
              An intelligent global news and financial platform simplifying complex geopolitical affairs, institutional telemetry, and investigative reporting across New Delhi, New York, London, and Tokyo.
            </p>
            <div className="inline-flex items-center space-x-2 text-xs text-[#152c21] bg-white px-3.5 py-2 rounded-full border border-[#dce3d1] font-semibold shadow-sm">
              <Award className="w-4 h-4 text-[#5c723b]" />
              <span>International Press Standard Verified</span>
            </div>
          </div>

          {/* Editorial Desks */}
          <div>
            <h3 className="text-[#152c21] font-bold text-[11px] tracking-[0.14em] uppercase mb-4">:: Editorial Desks</h3>
            <ul className="space-y-2.5 font-medium">
              <li><Link to="/world" className="hover:text-[#152c21] hover:underline">World Affairs</Link></li>
              <li><Link to="/india" className="hover:text-[#152c21] hover:underline">India Subcontinent</Link></li>
              <li><Link to="/politics" className="hover:text-[#152c21] hover:underline">Politics & Parliament</Link></li>
              <li><Link to="/markets" className="hover:text-[#152c21] hover:underline">Financial Intelligence</Link></li>
              <li><Link to="/business" className="hover:text-[#152c21] hover:underline">Business & Enterprise</Link></li>
            </ul>
          </div>

          {/* Specialized Sections */}
          <div>
            <h3 className="text-[#152c21] font-bold text-[11px] tracking-[0.14em] uppercase mb-4">:: Tech & Culture</h3>
            <ul className="space-y-2.5 font-medium">
              <li><Link to="/technology" className="hover:text-[#152c21] hover:underline">Silicon & AI Systems</Link></li>
              <li><Link to="/science" className="hover:text-[#152c21] hover:underline">Cosmology & Biotech</Link></li>
              <li><Link to="/sports" className="hover:text-[#152c21] hover:underline">Global Championships</Link></li>
              <li><Link to="/entertainment" className="hover:text-[#152c21] hover:underline">Cinema & Culture</Link></li>
              <li><Link to="/opinion" className="hover:text-[#152c21] hover:underline">Editorial Perspectives</Link></li>
            </ul>
          </div>

          {/* Subscriptions & Institutional */}
          <div>
            <h3 className="text-[#152c21] font-bold text-[11px] tracking-[0.14em] uppercase mb-4">:: Membership</h3>
            <ul className="space-y-2.5 font-semibold">
              <li>
                <Link to="/subscriptions" className="text-[#4b612e] hover:text-[#152c21] inline-flex items-center gap-1">
                  <span>Bronze (₹99/mo)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/subscriptions" className="text-[#4b612e] hover:text-[#152c21] inline-flex items-center gap-1">
                  <span>Silver (₹199/mo)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/subscriptions" className="text-[#152c21] hover:underline inline-flex items-center gap-1">
                  <span>Gold VIP (₹399/mo)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li><Link to="/about" className="text-[#566355] hover:text-[#152c21] font-medium">About Editorial Board</Link></li>
              <li><Link to="/contact" className="text-[#566355] hover:text-[#152c21] font-medium">Global Bureau Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#566355] gap-4">
          <p>© {new Date().getFullYear()} NEWS 24*7 Intelligence Syndicate. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span>Market telemetry delayed by 15 mins</span>
            <span>•</span>
            <Link to="/about" className="hover:text-[#152c21] hover:underline">Code of Ethics</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-[#152c21] hover:underline">Syndication Licensing</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
