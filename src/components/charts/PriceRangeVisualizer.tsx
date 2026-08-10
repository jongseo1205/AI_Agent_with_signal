import React from 'react';

interface PriceRangeVisualizerProps {
  data: {
    week52Low: number;
    week52High: number;
    dayLow: number;
    dayHigh: number;
    currentPrice: number;
    priceChangePercent?: string;
    volumeMultiple?: string;
  };
}

export const PriceRangeVisualizer: React.FC<PriceRangeVisualizerProps> = ({ data }) => {
  const range = data.week52High - data.week52Low || 1;
  const currentPos = Math.min(Math.max(((data.currentPrice - data.week52Low) / range) * 100, 0), 100);

  return (
    <div className="w-full py-1 space-y-1.5">
      {/* Top metrics row */}
      <div className="flex items-center justify-between text-xs">
        <div>
          <span className="text-slate-400 font-medium mr-1">당일 범위</span>
          <span className="font-semibold text-slate-700">
            {data.dayLow.toLocaleString()} ~ {data.dayHigh.toLocaleString()}
          </span>
        </div>
        <div>
          <span className="text-slate-400 font-medium mr-1">현재가</span>
          <span className="font-bold text-emerald-600">
            {data.currentPrice.toLocaleString()}원
          </span>
        </div>
      </div>

      {/* 52-Week Range Bar */}
      <div>
        <div className="flex justify-between text-[10px] text-slate-400 font-medium mb-1">
          <span>52주 최저 {data.week52Low.toLocaleString()}원</span>
          <span className="font-semibold text-slate-600">52주 범주 (신고가 위치)</span>
          <span>52주 최고 {data.week52High.toLocaleString()}원</span>
        </div>
        <div className="relative w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
            style={{ width: `${currentPos}%` }}
          />
        </div>
      </div>

      {data.volumeMultiple && (
        <div className="flex items-center justify-between pt-1 text-[10px] border-t border-slate-100">
          <span className="text-slate-500 font-medium">20일 평균 대비 거래량</span>
          <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
            {data.volumeMultiple}
          </span>
        </div>
      )}
    </div>
  );
};
