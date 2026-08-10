import React from 'react';
import { Category, MainTab } from '../types';
import { ChevronLeft, Search, Wifi, Battery } from 'lucide-react';

interface MTSHeaderProps {
  viewMode: 'feed' | 'agent';
  onBack?: () => void;
  selectedTab?: MainTab;
  onSelectTab?: (tab: MainTab) => void;
  selectedCategory?: Category;
  onSelectCategory?: (category: Category) => void;
  activeStockName?: string;
  activeTicker?: string;
}

const MAIN_TABS: MainTab[] = ['브리프', '뉴스', '리서치', '투자이야기', '시그널'];

const CATEGORIES: Category[] = [
  '전체',
  '수급',
  '내부자',
  '옵션',
  '공매도',
  '가격',
  '애널리스트',
  '실적',
  '공시',
];

export const MTSHeader: React.FC<MTSHeaderProps> = ({
  viewMode,
  onBack,
  selectedTab = '시그널',
  onSelectTab,
  selectedCategory = '전체',
  onSelectCategory,
  activeStockName,
  activeTicker,
}) => {
  return (
    <header className="bg-white sticky top-0 z-20 shrink-0 select-none border-b border-slate-100">
      {/* 0. Mobile Status Bar (Simulated M-STOCK iOS Top Status) */}
      <div className="h-6 px-4 flex items-center justify-between text-[11px] font-semibold text-slate-900 pt-1">
        <span>5:22</span>
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-extrabold tracking-tighter">LTE</span>
          <Wifi className="w-3 h-3 stroke-[2]" />
          <Battery className="w-3.5 h-3.5 stroke-[2]" />
        </div>
      </div>

      {/* 1. M-STOCK Top Bar */}
      <div className="h-12 px-3 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-900 transition-colors -ml-1"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
          </button>
          
          <h1 className="text-[18px] font-extrabold text-slate-900 tracking-tight">
            {viewMode === 'agent' ? '시그널 분석' : '투자NOW'}
          </h1>
        </div>

        {/* Right Header Action */}
        <div className="flex items-center gap-2">
          {viewMode === 'agent' && activeStockName ? (
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              {activeStockName} {activeTicker ? `(${activeTicker})` : ''}
            </span>
          ) : (
            <button className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-800 transition-colors">
              <Search className="w-5 h-5 stroke-[2.2]" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Feed Mode: M-STOCK Main Tabs & Category Filters */}
      {viewMode === 'feed' && (
        <div>
          {/* Main Tabs Navigation: 브리프 | 뉴스 | 리서치 | 투자이야기 | 시그널 */}
          <div className="flex items-center gap-1 border-b border-slate-200 px-3 overflow-x-auto scrollbar-none bg-white">
            {MAIN_TABS.map((tab) => {
              const isSelected = selectedTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => onSelectTab && onSelectTab(tab)}
                  className={`py-2.5 px-2.5 text-[15px] whitespace-nowrap transition-all relative ${
                    isSelected
                      ? 'text-slate-900 font-extrabold'
                      : 'text-slate-400 font-medium hover:text-slate-600'
                  }`}
                >
                  {tab}
                  {isSelected && (
                    <span className="absolute bottom-0 left-1 right-1 h-[3px] bg-slate-900 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sub Intro Bar & Category Filters for Signal Tab */}
          {selectedTab === '시그널' && (
            <div>
              <div className="px-4 py-1.5 bg-white border-b border-slate-100 flex items-center justify-between">
                <span className="text-[12px] font-medium text-slate-500">
                  AI가 포착한 투자 시그널
                </span>
              </div>

              {/* Category Filter Horizontal Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto px-3.5 py-2 scrollbar-none bg-white border-b border-slate-100">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => onSelectCategory && onSelectCategory(cat)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-600 border border-slate-200/90 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
