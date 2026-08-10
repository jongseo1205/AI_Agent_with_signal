import React from 'react';
import { InsiderItem } from '../../types';

interface InsiderTableVisualizerProps {
  data: {
    items: InsiderItem[];
  };
}

export const InsiderTableVisualizer: React.FC<InsiderTableVisualizerProps> = ({ data }) => {
  return (
    <div className="w-full py-1">
      <div className="space-y-1">
        {data.items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded px-2.5 py-1 text-xs text-slate-700"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[9px] flex items-center justify-center">
                {item.initials}
              </span>
              <span className="font-bold text-slate-900 text-[11px]">{item.role}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">
                {item.amount}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
