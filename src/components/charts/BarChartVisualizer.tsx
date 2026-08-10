import React from 'react';

interface BarChartVisualizerProps {
  data: {
    items: { date: string; value: number }[];
    unit?: string;
  };
}

export const BarChartVisualizer: React.FC<BarChartVisualizerProps> = ({ data }) => {
  const maxValue = Math.max(...data.items.map((i) => Math.abs(i.value)), 1);

  return (
    <div className="w-full py-1">
      <div className="flex items-end justify-between gap-2 h-16 pt-1 pb-1 px-1">
        {data.items.map((item, idx) => {
          const isPositive = item.value >= 0;
          const heightPercent = Math.min(Math.max((Math.abs(item.value) / maxValue) * 100, 15), 100);

          return (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full group">
              <span className={`text-[10px] font-bold mb-0.5 ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                {isPositive ? `+${item.value}` : item.value}
              </span>
              <div className="w-full max-w-[26px] bg-slate-100 rounded-t h-full flex items-end overflow-hidden">
                <div
                  style={{ height: `${heightPercent}%` }}
                  className={`w-full transition-all duration-300 rounded-t ${
                    isPositive ? 'bg-emerald-500 group-hover:bg-emerald-600' : 'bg-red-500 group-hover:bg-red-600'
                  }`}
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 font-medium">{item.date}</span>
            </div>
          );
        })}
      </div>
      {data.unit && (
        <div className="text-[9px] text-slate-400 text-right mt-0.5 font-sans">
          단위: {data.unit}
        </div>
      )}
    </div>
  );
};
