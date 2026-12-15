import React from 'react';
import { Radio, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNews } from '../../context/NewsContext';

export const BreakingTicker = () => {
  const { breakingNews } = useNews();

  if (!breakingNews || breakingNews.length === 0) return null;

  return (
    <div className="w-full bg-[#eef2e6] border-b border-[#dde4d1] overflow-hidden text-xs py-2 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        {/* Live botanical pine pill */}
        <div className="flex items-center space-x-1.5 bg-[#152c21] text-white px-3 py-0.5 rounded-full font-semibold uppercase tracking-wider shrink-0 mr-3 shadow-sm">
          <Radio className="w-3 h-3 text-[#b9d48b] animate-pulse" />
          <span className="text-[10px]">Live Wire</span>
        </div>

        {/* Continuous ticker marquee */}
        <div className="overflow-hidden whitespace-nowrap relative flex-1">
          <div className="inline-block animate-[marquee_34s_linear_infinite] hover:[animation-play-state:paused]">
            {breakingNews.map((item, idx) => (
              <Link
                key={item.id || idx}
                to={item.url || '/markets'}
                className="inline-flex items-center text-[#1f362a] hover:text-[#4b612e] mx-4 transition-colors group"
              >
                <span className="text-[10px] text-[#4b612e] font-bold uppercase mr-1.5 tracking-wider">
                  [{item.category || 'Updates'}]
                </span>
                <span className="font-sans text-xs font-medium group-hover:underline">
                  {item.title}
                </span>
                <ArrowUpRight className="w-3 h-3 ml-1 text-[#6e8749] group-hover:text-[#152c21] transition-colors" />
                <span className="text-[#b6c5a3] ml-4 font-mono">•</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
