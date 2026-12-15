import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Activity,
  LayoutGrid,
  Sparkles,
  CalendarClock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNews } from '../../context/NewsContext';

export const MarketSection = () => {
  const { markets } = useNews();
  const [selectedMarketTab, setSelectedMarketTab] = useState('indian'); // 'indian' | 'global'
  const [activeTimeframe, setActiveTimeframe] = useState('1D'); // '1D' | '1W' | '1M' | '1Y'
  const [selectedSymbolId, setSelectedSymbolId] = useState('nifty50');

  const defaultMarkets = {
    indianIndices: [
      {
        id: 'nifty50',
        name: 'NIFTY 50',
        current: 25890.45,
        change: 182.35,
        percentChange: 0.71,
        history: {
          '1D': [{ time: '09:15', value: 25720 }, { time: '11:45', value: 25810 }, { time: '15:30', value: 25890.45 }],
          '1W': [{ time: 'Mon', value: 25510 }, { time: 'Wed', value: 25580 }, { time: 'Fri', value: 25890.45 }],
          '1M': [{ time: 'W1', value: 25100 }, { time: 'W2', value: 25350 }, { time: 'W4', value: 25890.45 }],
          '1Y': [{ time: 'Q1', value: 22100 }, { time: 'Q3', value: 24800 }, { time: 'Q4', value: 25890.45 }]
        }
      },
      {
        id: 'sensex',
        name: 'BSE SENSEX',
        current: 84920.80,
        change: 590.25,
        percentChange: 0.70
      },
      {
        id: 'banknifty',
        name: 'BANK NIFTY',
        current: 54210.15,
        change: 412.60,
        percentChange: 0.77
      }
    ],
    globalIndices: [
      {
        id: 'nasdaq',
        name: 'NASDAQ Composite',
        current: 19845.20,
        change: 195.40,
        percentChange: 0.99
      },
      {
        id: 'sp500',
        name: 'S&P 500',
        current: 5980.60,
        change: 38.20,
        percentChange: 0.64
      },
      {
        id: 'dowjones',
        name: 'DOW JONES',
        current: 43810.15,
        change: 145.80,
        percentChange: 0.33
      }
    ],
    currencies: [
      { symbol: 'USD/INR', rate: 86.82, percent: -0.16 },
      { symbol: 'EUR/INR', rate: 91.45, percent: +0.31 },
      { symbol: 'GBP/INR', rate: 109.12, percent: +0.41 }
    ],
    topGainers: [
      { symbol: 'TATASTEEL', name: 'Tata Steel', price: 168.40, percent: 5.12 },
      { symbol: 'NVDA', name: 'NVIDIA Corp', price: 142.80, percent: 4.73 },
      { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1620.00, percent: 3.95 }
    ],
    topLosers: [
      { symbol: 'TITAN', name: 'Titan Company', price: 3280.00, percent: -2.15 },
      { symbol: 'TSLA', name: 'Tesla Inc', price: 284.10, percent: -2.03 }
    ]
  };

  const data = markets || defaultMarkets;
  const currentIndices = selectedMarketTab === 'indian' ? (data.indianIndices || []) : (data.globalIndices || []);
  const activeIndex = currentIndices.find((idx) => idx.id === selectedSymbolId) || currentIndices[0] || (data.indianIndices?.[0]);

  const chartData = activeIndex?.history?.[activeTimeframe] || [
    { time: '09:30', value: 25700 },
    { time: '11:00', value: 25780 },
    { time: '13:00', value: 25820 },
    { time: '15:30', value: 25890 }
  ];

  return (
    <section id="market-intelligence" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#e1e6d8] gap-4">
        <div>
          <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-[#4b612e] uppercase tracking-[0.16em]">
            <LayoutGrid className="w-3 h-3 text-[#5c723b]" />
            <span>Financial Intelligence</span>
          </span>
          <h2 className="font-sans text-2xl md:text-4xl font-medium tracking-[-0.03em] text-[#152c21] mt-1.5">
            Global & Indian Stock Exchanges
          </h2>
        </div>

        {/* Currency Ticker Pill */}
        <div className="flex items-center space-x-2.5 overflow-x-auto no-scrollbar">
          {data.currencies?.map((curr) => (
            <div
              key={curr.symbol}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#dce3d1] text-xs flex items-center space-x-2 shrink-0 shadow-sm"
            >
              <span className="font-semibold text-[#152c21]">{curr.symbol}</span>
              <span className="text-[#566355] font-mono">{curr.rate}</span>
              <span className={`text-[10px] font-mono font-bold ${curr.percent >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {curr.percent >= 0 ? `+${curr.percent}%` : `${curr.percent}%`}
              </span>
            </div>
          ))}

          <Link
            to="/markets"
            className="px-4 py-1.5 rounded-full bg-[#152c21] hover:bg-[#224433] text-white text-xs font-semibold flex items-center space-x-1 shrink-0 transition-colors shadow-sm"
          >
            <span>Full Terminal</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#c8dbab]" />
          </Link>
        </div>
      </div>

      {/* Signature Avela Olive-Moss Feature Cards Row (matching Smart Operations & Intelligent Care) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Card 1: Smart Market Operations */}
        <div className="group">
          <div className="avela-olive-card rounded-[1.5rem] p-6 text-white relative overflow-hidden">
            <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                  <CalendarClock className="w-4 h-4 text-[#d9e6c1]" />
                  <span>Intraday Sessions</span>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/20 text-white font-semibold">
                  LIVE FEED
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="bg-white/10 rounded-xl p-2 border border-white/15">
                  <span className="text-[10px] text-white/75 block">NIFTY 50</span>
                  <span className="text-sm font-bold font-mono">{data.indianIndices?.[0]?.current?.toLocaleString('en-IN') || '25,890'}</span>
                </div>
                <div className="bg-white text-[#152c21] rounded-xl p-2 shadow-sm">
                  <span className="text-[10px] text-[#4b612e] font-bold block">SENSEX</span>
                  <span className="text-sm font-bold font-mono">{data.indianIndices?.[1]?.current?.toLocaleString('en-IN') || '84,920'}</span>
                </div>
                <div className="bg-white/10 rounded-xl p-2 border border-white/15">
                  <span className="text-[10px] text-white/75 block">BANK NIFTY</span>
                  <span className="text-sm font-bold font-mono">{data.indianIndices?.[2]?.current?.toLocaleString('en-IN') || '54,210'}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-3 px-1">
            <h3 className="font-sans text-lg font-medium text-[#152c21] tracking-tight">Smart Market Operations</h3>
            <p className="text-xs text-[#566355] mt-0.5">
              Streamline multi-exchange tracking across NSE, BSE, and Wall Street in real time.
            </p>
          </div>
        </div>

        {/* Card 2: Intelligent Telemetry */}
        <div className="group">
          <div className="avela-olive-card rounded-[1.5rem] p-6 text-white relative overflow-hidden">
            <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-medium text-white/90">
                  <Activity className="w-4 h-4 text-[#d9e6c1]" />
                  <span>Macro Pulse Summary</span>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white text-[#152c21] font-bold">
                  +0.99% NASDAQ
                </span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                Disinflation momentum and institutional inflows are driving broad-based liquidity across tech and banking indices.
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-[#dce6cb] font-mono">READY FOR PORTFOLIO REVIEW</span>
                <Link
                  to="/markets"
                  className="inline-flex items-center space-x-1 text-[11px] font-semibold bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Open Terminal</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="pt-3 px-1">
            <h3 className="font-sans text-lg font-medium text-[#152c21] tracking-tight">Intelligent Market Synthesis</h3>
            <p className="text-xs text-[#566355] mt-0.5">
              Give analysts and readers instant clarity with AI-assisted macro and sector insights.
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Chart & Movers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
        
        {/* Left Col: Index cards and Chart */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Market Tab Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-1.5 bg-[#eef2e6] p-1 rounded-full border border-[#dce3d1]">
              <button
                onClick={() => { setSelectedMarketTab('indian'); setSelectedSymbolId('nifty50'); }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedMarketTab === 'indian'
                    ? 'bg-[#152c21] text-white shadow-sm'
                    : 'text-[#566355] hover:text-[#152c21]'
                }`}
              >
                Indian Indices (NSE / BSE)
              </button>
              <button
                onClick={() => { setSelectedMarketTab('global'); setSelectedSymbolId('nasdaq'); }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedMarketTab === 'global'
                    ? 'bg-[#152c21] text-white shadow-sm'
                    : 'text-[#566355] hover:text-[#152c21]'
                }`}
              >
                International (Wall St, Europe, Asia)
              </button>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center space-x-1 bg-[#eef2e6] p-1 rounded-full border border-[#dce3d1]">
              {['1D', '1W', '1M', '1Y'].map((tf) => (
                <button
                  key={tf}
                  onClick={() => setActiveTimeframe(tf)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    activeTimeframe === tf
                      ? 'bg-white text-[#152c21] shadow-sm'
                      : 'text-[#566355] hover:text-[#152c21]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Index Selector Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {currentIndices.map((idx) => {
              const isSelected = (activeIndex?.id === idx.id);
              const isPositive = idx.change >= 0;
              return (
                <div
                  key={idx.id}
                  onClick={() => setSelectedSymbolId(idx.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'bg-white border-[#5c723b] shadow-md ring-1 ring-[#5c723b]/25'
                      : 'bg-white/85 border-[#e1e6d8] hover:border-[#b6c5a3] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#152c21]">{idx.name}</span>
                    {isPositive ? (
                      <TrendingUp className="w-3.5 h-3.5 text-[#4b612e]" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
                    )}
                  </div>
                  <div className="mt-2">
                    <span className="text-lg font-bold font-mono text-[#152c21]">
                      {idx.current?.toLocaleString('en-IN')}
                    </span>
                    <div className="flex items-center space-x-1.5 mt-0.5 text-xs font-mono">
                      <span className={isPositive ? 'text-emerald-700' : 'text-rose-700'}>
                        {isPositive ? `+${idx.change}` : idx.change}
                      </span>
                      <span className={`text-[10px] font-bold ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
                        ({isPositive ? `+${idx.percentChange}%` : `${idx.percentChange}%`})
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Recharts AreaChart Card */}
          <div className="glass-card rounded-[1.5rem] p-5 border border-[#dce3d1]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-sans text-base font-semibold text-[#152c21] flex items-center space-x-2">
                  <span>{activeIndex?.name} Performance Curve</span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#eef2e6] text-[#4b612e] font-mono font-bold">
                    {activeTimeframe}
                  </span>
                </h4>
                <p className="text-[11px] text-[#566355]">
                  Real-time tick aggregation • Source: National Stock Exchange / Bloomberg Financial
                </p>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold font-mono text-[#152c21]">
                  {activeIndex?.current?.toLocaleString()}
                </span>
                <span className="text-xs text-emerald-700 font-mono font-bold block">
                  +{activeIndex?.percentChange}% ({activeTimeframe})
                </span>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="avelaSageGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5c723b" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#5c723b" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#b6c5a3" tick={{ fontSize: 11, fill: '#566355' }} />
                  <YAxis stroke="#b6c5a3" domain={['dataMin - 50', 'dataMax + 50']} tick={{ fontSize: 11, fill: '#566355' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#dce3d1',
                      borderRadius: '1rem',
                      color: '#152c21',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(21,44,33,0.1)'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3f5226"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#avelaSageGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Right Col: Top Movers & Briefing */}
        <div className="lg:col-span-4 space-y-5">
          
          <div className="glass-card rounded-[1.5rem] p-5 border border-[#dce3d1]">
            <h3 className="font-sans text-base font-semibold text-[#152c21] mb-3 flex items-center justify-between">
              <span>Market Movers</span>
              <span className="text-[10px] text-[#4b612e] uppercase tracking-wider font-bold bg-[#eef2e6] px-2.5 py-0.5 rounded-full">
                Dalal & Wall St
              </span>
            </h3>

            {/* Gainers */}
            <div className="space-y-2 mb-4">
              <span className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase block">
                Top Gainers
              </span>
              {data.topGainers?.slice(0, 3).map((stock) => (
                <div key={stock.symbol} className="flex items-center justify-between p-2.5 rounded-xl bg-[#f7f8f3] border border-[#e4ead8] text-xs">
                  <div>
                    <span className="font-bold text-[#152c21]">{stock.symbol}</span>
                    <p className="text-[10px] text-[#566355] truncate max-w-[120px]">{stock.name}</p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-[#152c21] font-semibold">₹{stock.price}</span>
                    <span className="text-emerald-700 text-[10px] block font-bold">+{stock.percent}%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Losers */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold tracking-wider text-rose-700 uppercase block">
                Top Decliners
              </span>
              {data.topLosers?.slice(0, 2).map((stock) => (
                <div key={stock.symbol} className="flex items-center justify-between p-2.5 rounded-xl bg-[#f7f8f3] border border-[#e4ead8] text-xs">
                  <div>
                    <span className="font-bold text-[#152c21]">{stock.symbol}</span>
                    <p className="text-[10px] text-[#566355] truncate max-w-[120px]">{stock.name}</p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-[#152c21] font-semibold">₹{stock.price}</span>
                    <span className="text-rose-700 text-[10px] block font-bold">{stock.percent}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-[1.5rem] bg-[#eef2e6] border border-[#d7e0c8] shadow-sm">
            <span className="text-[10px] font-bold text-[#4b612e] uppercase tracking-[0.14em] block mb-1.5">
              :: Morning Bell Briefing
            </span>
            <h4 className="font-sans text-sm font-semibold text-[#152c21] leading-snug">
              Why central banks are quietly realigning balance sheets toward digital sovereign debt.
            </h4>
            <p className="text-xs text-[#566355] mt-2 leading-relaxed">
              Subscribers receive our daily Wall Street & Dalal Street pre-market analysis at 08:00 IST.
            </p>
            <Link
              to="/markets"
              className="mt-3 inline-flex items-center text-xs font-bold text-[#152c21] hover:text-[#4b612e]"
            >
              <span>Explore Market Intelligence Desk</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
};
