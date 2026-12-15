import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, LayoutGrid, ArrowUpRight } from 'lucide-react';

export const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="relative rounded-[2rem] avela-olive-card p-8 sm:p-12 overflow-hidden text-white">
        
        {/* Ambient soft botanical highlight */}
        <div className="absolute -right-12 -top-12 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#e6eed8] text-[11px] font-semibold uppercase tracking-[0.14em] mb-4 backdrop-blur-md">
            <LayoutGrid className="w-3.5 h-3.5 text-[#d9e6c1]" />
            <span>Chief Editor's Morning Briefing</span>
          </div>

          <h3 className="font-sans text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.03em] text-white leading-tight mb-3">
            Essential global intelligence delivered at dawn.
          </h3>

          <p className="text-[#e6eed8] text-xs sm:text-sm leading-relaxed mb-6 font-normal">
            Join over 120,000 policymakers, fund managers, and analysts receiving our curated executive summary of overnight geopolitics and market movements.
          </p>

          {subscribed ? (
            <div className="p-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white flex items-center space-x-3 text-xs shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-[#c8dbab] shrink-0" />
              <div>
                <p className="font-bold">Subscription Confirmed</p>
                <p className="text-[#e6eed8] text-[11px]">You will receive tomorrow morning's 06:00 IST Executive Intelligence Briefing.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your institutional or work email..."
                  className="w-full bg-white border border-white/40 focus:border-[#c8dbab] text-xs text-[#152c21] placeholder-[#6e7d6c] rounded-full pl-10 pr-4 py-3.5 outline-none transition-colors shadow-sm"
                />
                <Mail className="w-4 h-4 text-[#566355] absolute left-3.5 top-3.5" />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-full bg-[#152c21] hover:bg-[#0e1f17] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] shadow-lg shrink-0 inline-flex items-center justify-center space-x-1.5"
              >
                <span>Join Briefing</span>
                <ArrowUpRight className="w-4 h-4 text-[#c8dbab]" />
              </button>
            </form>
          )}

          <div className="flex items-center space-x-4 mt-4 text-[11px] text-[#dce6cb]">
            <div className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c8dbab]" />
              <span>Strict Privacy Protocol</span>
            </div>
            <span>•</span>
            <span>Unsubscribe with 1-click anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
};
