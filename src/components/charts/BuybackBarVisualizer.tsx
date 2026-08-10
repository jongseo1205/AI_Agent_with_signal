import React from 'react';

interface BuybackBarVisualizerProps {
  data: {
    currentBuybackRatio: number;
    avg5YrBuybackRatio: number;
    amount: string;
    executionDate?: string;
    method?: string;
  };
}

export const BuybackBarVisualizer: React.FC<BuybackBarVisualizerProps> = ({ data }) => {
  const maxVal = Math.max(data.currentBuybackRatio, data.avg5YrBuybackRatio) * 1.25;

  const currentPct = (data.currentBuybackRatio / maxVal) * 100;
  const avgPct = (data.avg5YrBuybackRatio / maxVal) * 100;

  return (
    <div className="w-full py-1 space-y-1.5">
      {/* Chips row */}
      <div className="flex items-center gap-1.5 text-[10px] mb-1">
        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
          방식: {data.method || '이익소각'}
        </span>
        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
          규모: {data.amount}
        </span>
        <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded font-bold ml-auto">
          소각예정 {data.executionDate || '08.21'}
        </span>
      </div>

      {/* Horizontal Bar Comparison */}
      <div className="space-y-1">
        <div>
          <div className="flex justify-between text-[11px] font-bold text-emerald-800 mb-0.5">
            <span>이번 소각 (시총 대비)</span>
            <span className="text-emerald-700">{data.currentBuybackRatio}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${currentPct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
            <span>최근 5년 평균 소각</span>
            <span>{data.avg5YrBuybackRatio}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-slate-400 h-full rounded-full"
              style={{ width: `${avgPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
