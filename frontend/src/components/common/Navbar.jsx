import React from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'WORLD', path: '/world' },
  { label: 'INDIA', path: '/india' },
  { label: 'POLITICS', path: '/politics' },
  { label: 'BUSINESS', path: '/business' },
  { label: 'MARKETS', path: '/markets', highlight: true },
  { label: 'TECH', path: '/technology' },
  { label: 'SPORTS', path: '/sports' },
  { label: 'ENTERTAINMENT', path: '/entertainment' },
  { label: 'SCIENCE', path: '/science' },
  { label: 'OPINION', path: '/opinion' }
];

export const Navbar = () => {
  return (
    <nav className="w-full bg-[#fbfcf9] border-b border-[#e1e6d8] py-2.5 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start md:justify-center space-x-1.5 sm:space-x-2 overflow-x-auto no-scrollbar py-0.5">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.08em] transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? 'bg-[#152c21] text-white shadow-sm'
                  : 'text-[#566355] hover:text-[#152c21] hover:bg-[#e8eedc]'
              }`
            }
          >
            HOME
          </NavLink>

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.08em] transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#152c21] text-white shadow-sm'
                    : item.highlight
                    ? 'text-[#4b612e] bg-[#eef2e6] hover:bg-[#dce6cb] hover:text-[#152c21] font-bold'
                    : 'text-[#566355] hover:text-[#152c21] hover:bg-[#e8eedc]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};
