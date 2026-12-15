import React from 'react';
import { Award, Globe, Feather, LayoutGrid } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-3 border-b border-[#e1e6d8] pb-8">
        <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-[#4b612e] uppercase tracking-[0.16em] px-3.5 py-1 rounded-full bg-[#eef2e6] border border-[#dce3d1] shadow-sm">
          <LayoutGrid className="w-3 h-3 text-[#5c723b]" />
          <span>The Chronicle Charter</span>
        </span>
        <h1 className="font-sans text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#152c21]">
          About NEWS 24*7
        </h1>
        <p className="text-[#566355] text-sm max-w-xl mx-auto leading-relaxed font-normal">
          Founded on the uncompromising pursuit of global truth, sovereign investigative accountability, and institutional financial clarity.
        </p>
      </div>

      <div className="prose max-w-none text-[#1f362a] font-sans text-sm leading-relaxed space-y-6">
        <p className="drop-cap text-base">
          Headquartered across New Delhi and New York, with regional newsrooms in London, Tokyo, and Singapore, NEWS 24*7 stands as an independent international newspaper syndicate. In an era saturated with synthesized headlines and algorithmic brevity, our mission remains steadfast: delivering slow, rigorous, verified investigative journalism coupled with high-frequency financial intelligence.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-10 not-prose">
          <div className="p-6 rounded-[1.5rem] bg-white border border-[#dce3d1] shadow-sm">
            <Feather className="w-6 h-6 text-[#4b612e] mb-2" />
            <h3 className="font-sans text-base font-semibold text-[#152c21] mb-1">Editorial Autonomy</h3>
            <p className="text-xs text-[#566355]">Zero corporate or partisan ownership dictating story selection.</p>
          </div>
          <div className="p-6 rounded-[1.5rem] bg-white border border-[#dce3d1] shadow-sm">
            <Globe className="w-6 h-6 text-[#4b612e] mb-2" />
            <h3 className="font-sans text-base font-semibold text-[#152c21] mb-1">Global Desks</h3>
            <p className="text-xs text-[#566355]">Accredited correspondents embedded in international policy corridors.</p>
          </div>
          <div className="p-6 rounded-[1.5rem] bg-white border border-[#dce3d1] shadow-sm">
            <Award className="w-6 h-6 text-[#4b612e] mb-2" />
            <h3 className="font-sans text-base font-semibold text-[#152c21] mb-1">Dual Peer Review</h3>
            <p className="text-xs text-[#566355]">Strict two-tier editorial verification before any article is published.</p>
          </div>
        </div>

        <h2 className="font-sans text-2xl font-semibold text-[#152c21] pt-4">The Editorial Board</h2>
        <p className="text-[#566355]">
          Our newsroom brings together veteran foreign correspondents, former central banking economists, and investigative data journalists dedicated to demystifying the political economy of the 21st century.
        </p>
      </div>
    </div>
  );
};
