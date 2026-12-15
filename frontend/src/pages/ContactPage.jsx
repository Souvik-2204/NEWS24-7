import React, { useState } from 'react';
import { MapPin, Send, CheckCircle2, ShieldCheck, LayoutGrid } from 'lucide-react';

export const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', bureau: 'delhi', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-3 border-b border-[#e1e6d8] pb-8">
        <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-[#4b612e] uppercase tracking-[0.16em] px-3.5 py-1 rounded-full bg-[#eef2e6] border border-[#dce3d1] shadow-sm">
          <LayoutGrid className="w-3 h-3 text-[#5c723b]" />
          <span>Global Bureaus</span>
        </span>
        <h1 className="font-sans text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#152c21]">
          Contact NEWS 24*7
        </h1>
        <p className="text-[#566355] text-sm max-w-xl mx-auto leading-relaxed font-normal">
          Inquiries for our editorial desks, whistleblowers, and institutional subscriptions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        <div className="md:col-span-7 bg-white rounded-[1.75rem] p-8 border border-[#dce3d1] shadow-sm">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-sans text-xl font-semibold text-[#152c21]">Dispatch Transmitted</h3>
              <p className="text-xs text-[#566355]">
                Your communication has been forwarded securely to the chief desk. An editor will reply shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#152c21] font-semibold mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Lord Byron"
                  className="w-full bg-[#f7f8f3] border border-[#dce3d1] text-[#152c21] rounded-xl px-4 py-3 outline-none focus:border-[#5c723b]"
                />
              </div>

              <div>
                <label className="block text-[#152c21] font-semibold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@institution.org"
                  className="w-full bg-[#f7f8f3] border border-[#dce3d1] text-[#152c21] rounded-xl px-4 py-3 outline-none focus:border-[#5c723b]"
                />
              </div>

              <div>
                <label className="block text-[#152c21] font-semibold mb-1">Target Editorial Bureau</label>
                <select
                  value={form.bureau}
                  onChange={(e) => setForm({ ...form, bureau: e.target.value })}
                  className="w-full bg-[#f7f8f3] border border-[#dce3d1] text-[#152c21] rounded-xl px-4 py-3 outline-none focus:border-[#5c723b]"
                >
                  <option value="delhi">New Delhi — Parliament & South Asia Bureau</option>
                  <option value="ny">New York — Wall Street & UN Bureau</option>
                  <option value="london">London — European Geopolitics Bureau</option>
                  <option value="tokyo">Tokyo — East Asia Technology & Trade</option>
                  <option value="investigations">Special Confidential Investigations</option>
                </select>
              </div>

              <div>
                <label className="block text-[#152c21] font-semibold mb-1">Communication / Lead Text</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Provide detailed dispatch context or inquiry..."
                  className="w-full bg-[#f7f8f3] border border-[#dce3d1] text-[#152c21] rounded-xl p-4 outline-none focus:border-[#5c723b]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#152c21] hover:bg-[#224433] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-md flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4 text-[#c8dbab]" />
                <span>Transmit to Bureau Desk</span>
              </button>
            </form>
          )}
        </div>

        <div className="md:col-span-5 space-y-4 text-xs">
          <div className="p-6 rounded-[1.5rem] bg-white border border-[#dce3d1] shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-[#4b612e] font-bold font-mono">
              <MapPin className="w-4 h-4 text-[#4b612e]" />
              <span>HEADQUARTERS</span>
            </div>
            <h4 className="font-sans text-base font-semibold text-[#152c21]">Press Enclave Bureau</h4>
            <p className="text-[#566355] leading-relaxed">
              NEWS 24*7 Tower, 14 Barakhamba Road, Connaught Place, New Delhi 110001, India
            </p>
            <p className="text-[#566355] font-mono">Tel: +91 11 4892 0000</p>
          </div>

          <div className="p-6 rounded-[1.5rem] bg-white border border-[#dce3d1] shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-[#4b612e] font-bold font-mono">
              <MapPin className="w-4 h-4 text-[#4b612e]" />
              <span>WALL STREET BUREAU</span>
            </div>
            <h4 className="font-sans text-base font-semibold text-[#152c21]">Americas Financial Desk</h4>
            <p className="text-[#566355] leading-relaxed">
              45 Rockefeller Plaza, 28th Floor, New York, NY 10111, United States
            </p>
            <p className="text-[#566355] font-mono">Tel: +1 212 555 0198</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#eef2e6] border border-[#dce3d1] flex items-center space-x-3 text-[#35483a]">
            <ShieldCheck className="w-5 h-5 text-[#4b612e] shrink-0" />
            <span className="text-[11px]">PGP Encrypted whistleblower leads accepted via secure drop.</span>
          </div>
        </div>

      </div>
    </div>
  );
};
