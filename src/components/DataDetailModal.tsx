import React from 'react';
import { X, Table, TrendingUp, BarChart3, Info } from 'lucide-react';

interface DataDetailModalProps {
  isOpen: boolean;
  title: string;
  companyName: string;
  ticker: string;
  onClose: () => void;
}

export const DataDetailModal: React.FC<DataDetailModalProps> = ({
  isOpen,
  title,
  companyName,
  ticker,
  onClose,
}) => {
  if (!isOpen) return null;

  // Mock table data generator based on title
  const is20DaySupply = title.includes('20일') || title.includes('수급');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-2xl p-5 sm:p-6 shadow-2xl border-t border-slate-100 max-h-[88%] overflow-y-auto flex flex-col animate-slideUp select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle bar */}
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-3 shrink-0"></div>

        {/* Modal Header */}
        <div className="flex items-start justify-between mb-3 shrink-0">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
              <span>투자 데이터 세부 심층 탐색</span>
            </div>
            <h2 className="text-[17px] font-black text-slate-900 tracking-tight leading-snug">
              {title.replace(' ↗', '')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stock Subheader */}
        <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/80 mb-3 flex items-center justify-between text-xs">
          <span className="font-bold text-slate-800">{companyName} ({ticker})</span>
          <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
            실시간 데이터 연동
          </span>
        </div>

        {/* Table Content */}
        {is20DaySupply ? (
          <div className="space-y-3 mb-4">
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white text-xs">
              <div className="grid grid-cols-4 bg-slate-100 font-bold p-2 text-center text-slate-700 border-b border-slate-200">
                <span>날짜</span>
                <span>외국인</span>
                <span>기관</span>
                <span>개인</span>
              </div>
              <div className="divide-y divide-slate-100 text-[11.5px]">
                {[
                  { date: '오늘 (D-0)', foreign: '+3,400억', inst: '+1,800억', indiv: '-5,200억' },
                  { date: 'D-1', foreign: '+2,100억', inst: '+850억', indiv: '-2,950억' },
                  { date: 'D-2', foreign: '+1,450억', inst: '+420억', indiv: '-1,870억' },
                  { date: 'D-3', foreign: '-320억', inst: '+1,100억', indiv: '-780억' },
                  { date: 'D-4', foreign: '+1,820억', inst: '-250억', indiv: '-1,570억' },
                  { date: 'D-5 ~ 20 누적', foreign: '+8,420억', inst: '+2,350억', indiv: '-1.07조' },
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-4 p-2 text-center items-center">
                    <span className="font-medium text-slate-500">{row.date}</span>
                    <span className={`font-bold ${row.foreign.startsWith('+') ? 'text-red-600' : 'text-blue-600'}`}>
                      {row.foreign}
                    </span>
                    <span className={`font-bold ${row.inst.startsWith('+') ? 'text-red-600' : 'text-blue-600'}`}>
                      {row.inst}
                    </span>
                    <span className={`font-bold ${row.indiv.startsWith('+') ? 'text-red-600' : 'text-blue-600'}`}>
                      {row.indiv}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3 text-xs space-y-1">
              <div className="font-bold text-blue-900 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" />
                <span>데이터 핵심 해석</span>
              </div>
              <p className="text-[11px] text-blue-950 leading-relaxed font-normal">
                최근 20일간 외국인과 기관의 쌍끌이 순매수 누적액은 <strong>+1.07조 원</strong>에 달하며, 개인 차익실현 물량을 완전히 소화하며 상승 추세를 지지하고 있습니다.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 mb-4">
            <div className="border border-slate-200 rounded-xl p-3 bg-white space-y-2 text-xs">
              <div className="font-bold text-slate-800">수급 주체별 순매수 비율 (최근 1개월)</div>
              <div className="space-y-2 pt-1">
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span className="text-slate-600">외국인 (메릴린치, 모건스탠리 등)</span>
                    <span className="text-red-600 font-bold">58.4% (+3,400억)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full rounded-full" style={{ width: '58.4%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span className="text-slate-600">국내 기관 (투신, 사모펀드)</span>
                    <span className="text-red-600 font-bold">28.2% (+1,800억)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-red-400 h-full rounded-full" style={{ width: '28.2%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span className="text-slate-600">연기금 및 기타법인</span>
                    <span className="text-red-600 font-bold">13.4% (+820억)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-400 h-full rounded-full" style={{ width: '13.4%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-[13.5px] font-bold text-white transition-all shadow-xs cursor-pointer"
        >
          확인 완료
        </button>
      </div>
    </div>
  );
};
