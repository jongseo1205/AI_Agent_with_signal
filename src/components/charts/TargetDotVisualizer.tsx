import React from 'react';

interface TargetDotVisualizerProps {
  data: {
    currentPrice: number;
    targetPoints: number[];
    meanTarget: number;
    upside?: string;
  };
}

export const TargetDotVisualizer: React.FC<TargetDotVisualizerProps> = ({ data }) => {
  const allValues = [data.currentPrice, ...data.targetPoints, data.meanTarget];
  const minVal = Math.min(...allValues) * 0.95;
  const maxVal = Math.max(...allValues) * 1.05;
  const range = maxVal - minVal || 1;

  const getPosPercent = (val: number) => {
    return Math.min(Math.max(((val - minVal) / range) * 100, 5), 95);
  };

  const currentPos = getPosPercent(data.currentPrice);
  const meanPos = getPosPercent(data.meanTarget);

  return (
    <div className="w-full py-1 space-y-1">
      <div className="flex items-center justify-between text-xs">
        <div>
          <span className="text-slate-400 font-medium mr-1">현재가</span>
          <span className="font-bold text-slate-800">${data.currentPrice}</span>
        </div>
        <div>
          <span className="text-slate-400 font-medium mr-1">평균 목표가</span>
          <span className="font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-[10px]">
            ${data.meanTarget} ({data.upside || '+18.2%'})
          </span>
        </div>
      </div>

      {/* Horizontal Axis with Dots */}
      <div className="relative w-full h-8 pt-2">
        <div className="absolute top-4 left-0 w-full h-1 bg-slate-100 rounded" />

        {data.targetPoints.map((pt, idx) => {
          const pos = getPosPercent(pt);
          return (
            <div
              key={idx}
              className="absolute top-3 w-2.5 h-2.5 bg-slate-300 border border-white rounded-full -translate-x-1/2"
              style={{ left: `${pos}%` }}
              title={`목표가 $${pt}`}
            />
          );
        })}

        <div
          className="absolute top-2.5 w-3.5 h-3.5 bg-blue-600 border border-white rounded-full -translate-x-1/2 flex items-center justify-center"
          style={{ left: `${currentPos}%` }}
          title={`현재가 $${data.currentPrice}`}
        />

        <div
          className="absolute top-2 w-4 h-4 bg-emerald-600 border border-white rounded-full -translate-x-1/2 flex items-center justify-center animate-pulse"
          style={{ left: `${meanPos}%` }}
          title={`평균 $${data.meanTarget}`}
        >
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>
      </div>

      <div className="flex justify-between text-[10px] text-slate-400">
        <span>현재가 ${data.currentPrice}</span>
        <span className="text-emerald-700 font-bold">IB 평균 컨센서스 ${data.meanTarget}</span>
      </div>
    </div>
  );
};
