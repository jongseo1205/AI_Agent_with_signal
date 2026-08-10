import React from 'react';
import { Menu, Home, Heart, FileText, PieChart } from 'lucide-react';

interface BottomNavigationProps {
  activeTab?: string;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = () => {
  return (
    <div className="bg-white border-t border-slate-200 shrink-0 select-none z-30">
      <nav className="h-[52px] flex items-center justify-between px-2 relative">
        {/* 1. 메뉴 */}
        <button className="flex flex-col items-center justify-center flex-1 py-1 text-slate-400 hover:text-slate-600 transition-colors">
          <Menu className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-medium mt-0.5">메뉴</span>
        </button>

        {/* 2. 홈 */}
        <button className="flex flex-col items-center justify-center flex-1 py-1 text-slate-400 hover:text-slate-600 transition-colors">
          <Home className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-medium mt-0.5">홈</span>
        </button>

        {/* 3. 관심종목 */}
        <button className="flex flex-col items-center justify-center flex-1 py-1 text-slate-400 hover:text-slate-600 transition-colors">
          <Heart className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-medium mt-0.5">관심종목</span>
        </button>

        {/* 4. 투자NOW (Active) */}
        <button className="flex flex-col items-center justify-center flex-1 py-1 text-slate-900 font-extrabold relative">
          <FileText className="w-5 h-5 stroke-[2.2] text-slate-900 fill-slate-900" />
          <span className="text-[10px] font-bold mt-0.5 text-slate-900">투자NOW</span>
          <span className="absolute top-1 right-3 w-1.5 h-1.5 rounded-full bg-orange-500"></span>
        </button>

        {/* 5. MY자산 */}
        <button className="flex flex-col items-center justify-center flex-1 py-1 text-slate-400 hover:text-slate-600 transition-colors">
          <PieChart className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-medium mt-0.5">MY자산</span>
        </button>

        {/* Far right M-STOCK orange quick action tab */}
        <div className="pr-1 pl-1 flex items-center">
          <div className="w-2.5 h-6 bg-amber-500 rounded-sm shadow-xs"></div>
        </div>
      </nav>

      {/* iPhone Home Indicator Bar */}
      <div className="pt-0.5 pb-2 flex justify-center bg-white">
        <div className="w-32 h-1 bg-slate-900 rounded-full"></div>
      </div>
    </div>
  );
};
