import React, { useState } from 'react';
import { Check, Sparkles, LayoutGrid } from 'lucide-react';
import { DemoPaymentModal } from '../components/common/DemoPaymentModal';
import { useAuth } from '../context/AuthContext';

export const SubscriptionPlansPage = () => {
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedPlanForModal, setSelectedPlanForModal] = useState('gold');

  const plans = [
    {
      id: 'bronze',
      name: 'Bronze Access',
      tagline: 'Essential daily digital intelligence for the engaged citizen.',
      monthlyPrice: 99,
      annualPrice: 950,
      badge: 'Popular',
      features: [
        'Ad-lite reading layout across devices',
        'Full access to all standard editorial dispatches',
        'Daily morning market summary email',
        'Saved articles bookmark syncing',
        'Standard reader community commentary'
      ]
    },
    {
      id: 'silver',
      name: 'Silver Deep-Dive',
      tagline: 'Comprehensive investigative journalism & stock market telemetry.',
      monthlyPrice: 199,
      annualPrice: 1900,
      badge: 'Recommended',
      popular: true,
      features: [
        '100% Ad-free pristine editorial experience',
        'All Bronze features included',
        'Unrestricted access to Silver investigative reports',
        'Interactive real-time Dalal & Wall Street chart tools',
        'Offline audio reader simulation on all articles',
        'Weekend deep-dive geopolitical essays'
      ]
    },
    {
      id: 'gold',
      name: 'Gold All-Access VIP',
      tagline: 'The ultimate financial intelligence & executive briefing suite.',
      monthlyPrice: 399,
      annualPrice: 3800,
      badge: 'VIP Intelligence',
      features: [
        'Complete, unrestricted VIP access to all archives',
        'Exclusive Chief Editor briefings & scoops',
        'Wall Street & Dalal Street proprietary financial modeling',
        'Early access to weekly special investigations',
        'Direct monthly digital town halls with foreign correspondents',
        'Priority editorial verification requests'
      ]
    }
  ];

  const handleSelectPlan = (planId) => {
    setSelectedPlanForModal(planId);
    setCheckoutModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-[#4b612e] uppercase tracking-[0.16em] px-3.5 py-1 rounded-full bg-[#eef2e6] border border-[#dce3d1] shadow-sm">
          <LayoutGrid className="w-3 h-3 text-[#5c723b]" />
          <span>Independent Journalism • Institutional Trust</span>
        </span>
        <h1 className="font-sans text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#152c21]">
          Accredited Editorial Membership Plans
        </h1>
        <p className="text-[#566355] text-sm sm:text-base leading-relaxed">
          Support fearless, fact-checked investigative journalism with unrestricted access to global correspondents, market telemetry, and executive briefings.
        </p>

        {/* Billing cycle switch */}
        <div className="inline-flex items-center p-1 bg-[#eef2e6] rounded-full border border-[#dce3d1] mt-4 shadow-sm">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-[#152c21] text-white shadow-sm'
                : 'text-[#566355] hover:text-[#152c21]'
            }`}
          >
            Monthly Invoicing
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
              billingCycle === 'annual'
                ? 'bg-[#152c21] text-white shadow-sm'
                : 'text-[#566355] hover:text-[#152c21]'
            }`}
          >
            <span>Annual Invoicing</span>
            <span className="text-[10px] bg-[#5c723b] text-white px-2 py-0.5 rounded-full font-bold">
              SAVE 20%
            </span>
          </button>
        </div>
      </div>

      {/* Subscription Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((p) => {
          const isUserCurrent = user?.tier?.toLowerCase() === p.id;
          const price = billingCycle === 'annual' ? p.annualPrice : p.monthlyPrice;

          return (
            <div
              key={p.id}
              className={`rounded-[2rem] p-8 flex flex-col justify-between transition-all duration-300 relative ${
                p.popular
                  ? 'avela-olive-card text-white shadow-xl'
                  : 'bg-white border border-[#dce3d1] shadow-sm hover:border-[#5c723b]/60 text-[#152c21]'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#152c21] text-white font-bold text-[10px] uppercase tracking-wider shadow-md border border-white/25">
                  Most Popular Across Institutions
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`font-sans text-2xl font-semibold ${p.popular ? 'text-white' : 'text-[#152c21]'}`}>
                    {p.name}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      p.popular
                        ? 'bg-white/15 text-white border-white/30'
                        : 'bg-[#eef2e6] text-[#4b612e] border-[#dce3d1]'
                    }`}
                  >
                    {p.badge}
                  </span>
                </div>

                <p className={`text-xs leading-relaxed mb-6 ${p.popular ? 'text-[#e6eed8]' : 'text-[#566355]'}`}>
                  {p.tagline}
                </p>

                <div className={`mb-8 pb-6 border-b ${p.popular ? 'border-white/20' : 'border-[#e9eee0]'}`}>
                  <span className={`font-sans text-4xl sm:text-5xl font-bold ${p.popular ? 'text-white' : 'text-[#152c21]'}`}>
                    ₹{price}
                  </span>
                  <span className={`text-xs font-mono ml-2 ${p.popular ? 'text-[#dce6cb]' : 'text-[#566355]'}`}>
                    {billingCycle === 'annual' ? '/year' : '/month'}
                  </span>
                </div>

                {/* Feature Checklist */}
                <ul className={`space-y-3.5 text-xs mb-8 ${p.popular ? 'text-white/90' : 'text-[#35483a]'}`}>
                  {p.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${p.popular ? 'text-[#c8dbab]' : 'text-[#4b612e]'}`} />
                      <span className="leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  onClick={() => handleSelectPlan(p.id)}
                  className={`w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] shadow-md flex items-center justify-center space-x-1.5 ${
                    p.popular
                      ? 'bg-white hover:bg-[#eef2e6] text-[#152c21]'
                      : 'bg-[#152c21] hover:bg-[#224433] text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isUserCurrent ? 'Current Active Tier' : `Select ${p.name}`}</span>
                </button>
                <p className={`text-center text-[10px] mt-2 font-mono ${p.popular ? 'text-[#dce6cb]' : 'text-[#566355]'}`}>
                  Simulated Demo Checkout • Cancel Anytime
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Demo Checkout Modal */}
      <DemoPaymentModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        defaultPlan={selectedPlanForModal}
      />
    </div>
  );
};
