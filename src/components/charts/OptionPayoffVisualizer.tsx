import React from 'react';

interface OptionPayoffVisualizerProps {
  data: {
    currentPrice: number;
    strikePrice: number;
    breakevenPrice?: number;
    premium: string;
    contracts: number;
    expiry: string;
  };
}

export const OptionPayoffVisualizer: React.FC<OptionPayoffVisualizerProps> = ({ data }) => {
  return (
    <div className="w-full py-1">
      <div className="grid grid-cols-3 gap-1 text-center mb-1 pb-1 border-b border-slate-100">
        <div>
          <div className="text-[10px] text-slate-400 font-medium">행사가</div>
          <div className="text-[11px] font-bold text-slate-900">${data.strikePrice.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-medium">콜 프리미엄</div>
          <div className="text-[11px] font-bold text-emerald-600">{data.premium}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-medium">현재가</div>
          <div className="text-[11px] font-bold text-slate-900">${data.currentPrice.toFixed(2)}</div>
        </div>
      </div>

      {/* SVG Payoff Curve */}
      <div className="relative w-full h-12 pt-0.5">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 240 40">
          <line x1="10" y1="28" x2="130" y2="28" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" />
          <path
            d="M 10 28 L 130 28 L 220 8"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <circle cx="70" cy="28" r="3.5" fill="#3b82f6" />
          <text x="70" y="38" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="600">
            현재가 ${data.currentPrice.toFixed(0)}
          </text>

          <circle cx="130" cy="28" r="3.5" fill="#10b981" />
          <text x="130" y="38" textAnchor="middle" fontSize="8.5" fill="#059669" fontWeight="600">
            행사가 ${data.strikePrice.toFixed(0)}
          </text>

          <circle cx="220" cy="8" r="3.5" fill="#10b981" />
          <text x="210" y="6" textAnchor="end" fontSize="8.5" fill="#047857" fontWeight="bold">
            손익분기 ~$274
          </text>
        </svg>
      </div>
    </div>
  );
};
