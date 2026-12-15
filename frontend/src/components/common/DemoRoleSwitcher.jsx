import React, { useState } from 'react';
import { useAuth, DEMO_ACCOUNTS } from '../../context/AuthContext';
import { Users, CheckCircle, ChevronUp, ChevronDown, Key } from 'lucide-react';

export const DemoRoleSwitcher = () => {
  const { user, switchDemoAccount } = useAuth();
  const [open, setOpen] = useState(false);
  const [switching, setSwitching] = useState(false);

  const handleSwitch = async (email) => {
    try {
      setSwitching(true);
      await switchDemoAccount(email);
      setOpen(false);
    } catch (e) {
      console.error('Failed to switch demo account:', e);
    } finally {
      setSwitching(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 bg-white/95 backdrop-blur-xl border border-[#dce3d1] rounded-2xl shadow-2xl p-4 text-xs animate-fade-in text-[#152c21]">
          <div className="flex items-center justify-between pb-3 border-b border-[#e9eee0]">
            <div className="flex items-center space-x-2">
              <Key className="w-4 h-4 text-[#5c723b]" />
              <span className="font-bold text-[#152c21] uppercase tracking-wider text-[11px]">
                Demo Role Switcher
              </span>
            </div>
            <span className="text-[10px] text-[#566355]">Instant Access</span>
          </div>

          <p className="text-[11px] text-[#566355] my-2">
            Click any role below to test permissions, paywalls, and editorial workflows:
          </p>

          <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
            {DEMO_ACCOUNTS.map((acc) => {
              const isActive = user?.email === acc.email;
              return (
                <button
                  key={acc.email}
                  disabled={switching}
                  onClick={() => handleSwitch(acc.email)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start justify-between ${
                    isActive
                      ? 'bg-[#eef2e6] border-[#5c723b] text-[#152c21] shadow-sm'
                      : 'bg-[#fafbf7] border-[#e4ead8] hover:border-[#b6c5a3] hover:bg-[#eef2e6]/70 text-[#35483a]'
                  }`}
                >
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-xs text-[#152c21]">{acc.role}</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#dce6cb] text-[#2c3f1d] font-semibold">
                        {acc.tier}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#566355] mt-0.5 font-mono">{acc.email}</p>
                  </div>
                  {isActive && (
                    <CheckCircle className="w-4 h-4 text-[#4b612e] shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3 pt-2 border-t border-[#e9eee0] text-[10px] text-[#566355] flex items-center justify-between">
            <span>Password: <strong>password123</strong></span>
            <span>Switch ~100ms</span>
          </div>
        </div>
      )}

      {/* Floating Deep Forest Green Pill Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-[#152c21] hover:bg-[#214232] text-white border border-[#2c4a3a] shadow-xl text-xs font-semibold transition-all duration-200 hover:scale-105"
      >
        <Users className="w-4 h-4 text-[#c2d4a5]" />
        <span>Role: <strong className="text-[#d9e6c1]">{user?.role || 'Guest'}</strong></span>
        {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
