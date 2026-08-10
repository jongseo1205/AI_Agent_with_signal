import React from 'react';
import { Sparkles, Search, TrendingUp, Activity } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalEventsCount: number;
}

export const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, totalEventsCount }) => {
  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo & Subtitle */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  Investment Intelligence
                  <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                    PROTOTYPE
                  </span>
                </h1>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              시장에 흩어진 투자 신호를 AI가 연결해 분석합니다.
            </p>
          </div>

          {/* Quick Search & Status */}
          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="종목명, 티커, 키워드 검색..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-800 placeholder-slate-400 font-medium transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200/60 whitespace-nowrap">
              <Activity className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>탐지 이벤트 <strong className="text-slate-900 font-extrabold">{totalEventsCount}개</strong></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
