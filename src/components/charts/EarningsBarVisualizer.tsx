import React from 'react';

interface EarningsBarVisualizerProps {
  data: {
    epsExpected: number;
    epsActual: number;
    revExpected: number;
    revActual: number;
  };
}

export const EarningsBarVisualizer: React.FC<EarningsBarVisualizerProps> = ({ data }) => {
  const epsMax = Math.max(data.epsExpected, data.epsActual) * 1.1;
  const revMax = Math.max(data.revExpected, data.revActual) * 1.1;

  const epsExpPct = (data.epsExpected / epsMax) * 100;
  const epsActPct = (data.epsActual / epsMax) * 100;

  const revExpPct = (data.revExpected / revMax) * 100;
  const revActPct = (data.revActual / revMax) * 100;

  return (
    <div className="w-full py-1 space-y-2 text-xs">
      {/* EPS Row */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-bold text-slate-700">
          <span>EPS</span>
          <span className="text-red-600 font-bold">
            예상 ${data.epsExpected.toFixed(2)} → 실제 ${data.epsActual.toFixed(2)}
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-7 text-[10px] text-slate-400 font-medium">예상</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-slate-400 h-full rounded-full" style={{ width: `${epsExpPct}%` }} />
            </div>
            <span className="w-10 text-right text-[10px] font-semibold text-slate-500">${data.epsExpected.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-7 text-[10px] text-red-500 font-extrabold">실제</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-red-500 h-full rounded-full" style={{ width: `${epsActPct}%` }} />
            </div>
            <span className="w-10 text-right text-[10px] font-extrabold text-red-600">${data.epsActual.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Revenue Row */}
      <div className="space-y-1 pt-1.5 border-t border-slate-100">
        <div className="flex justify-between text-[11px] font-bold text-slate-700">
          <span>매출 (Revenue)</span>
          <span className="text-slate-700 font-bold">
            예상 ${data.revExpected}B → 실제 ${data.revActual}B
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-7 text-[10px] text-slate-400 font-medium">예상</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-slate-400 h-full rounded-full" style={{ width: `${revExpPct}%` }} />
            </div>
            <span className="w-10 text-right text-[10px] font-semibold text-slate-500">${data.revExpected}B</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-7 text-[10px] text-slate-700 font-extrabold">실제</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-slate-700 h-full rounded-full" style={{ width: `${revActPct}%` }} />
            </div>
            <span className="w-10 text-right text-[10px] font-extrabold text-slate-800">${data.revActual}B</span>
          </div>
        </div>
      </div>
    </div>
  );
};
