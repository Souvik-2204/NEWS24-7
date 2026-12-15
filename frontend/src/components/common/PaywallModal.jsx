import React from 'react';
import { Lock, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PaywallModal = ({ requiredTier = 'Gold', userCurrentTier = 'Free', onSubscribeClick }) => {
  return (
    <div className="relative my-8 p-8 md:p-10 rounded-[2rem] bg-gradient-to-b from-white via-[#f7f8f3] to-[#eef2e6] border-2 border-[#b6c5a3] shadow-xl text-center overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#9cb675]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto">
        <div className="inline-flex p-3.5 rounded-2xl bg-[#eef2e6] border border-[#dce3d1] text-[#152c21] mb-4 shadow-sm">
          <Lock className="w-7 h-7 text-[#4b612e]" />
        </div>

        <h3 className="font-sans text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#152c21] mb-2">
          Exclusive <span className="text-[#4b612e] font-bold">{requiredTier.toUpperCase()}</span> Editorial Story
        </h3>
        
        <p className="text-[#566355] text-xs md:text-sm leading-relaxed mb-6 font-normal">
          This deep-dive investigation is reserved for our accredited <span className="font-bold text-[#152c21]">{requiredTier}</span> subscribers. Your current tier is <span className="text-[#4b612e] font-bold">{userCurrentTier}</span>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs text-[#35483a] mb-8 bg-white/95 p-4 rounded-2xl border border-[#dce3d1] shadow-sm">
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-[#4b612e] shrink-0" />
            <span>Unrestricted investigative journalism</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-[#4b612e] shrink-0" />
            <span>Real-time Wall & Dalal Street charts</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-[#4b612e] shrink-0" />
            <span>Ad-free editorial reading format</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-[#4b612e] shrink-0" />
            <span>Simulated instant demo activation</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onSubscribeClick}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#152c21] hover:bg-[#224433] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] shadow-md flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-[#c8dbab]" />
            <span>Upgrade to {requiredTier} (Demo Checkout)</span>
          </button>
          <Link
            to="/subscriptions"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#eef2e6] hover:bg-[#dce6cb] text-[#152c21] font-semibold text-xs transition-colors flex items-center justify-center space-x-1"
          >
            <span>Compare All Plans</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#566355]" />
          </Link>
        </div>
      </div>
    </div>
  );
};
