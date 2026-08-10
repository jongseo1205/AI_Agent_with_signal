import React from 'react';

interface ShortLineVisualizerProps {
  data: {
    points: { label: string; value: number }[];
    currentValue: string;
    sectorAvg?: string;
    marketAvg?: string;
  };
}

export const ShortLineVisualizer: React.FC<ShortLineVisualizerProps> = ({ data }) => {
  const points = data.points || [];
  const minVal = Math.min(...points.map((p) => p.value)) * 0.8;
  const maxVal = Math.max(...points.map((p) => p.value)) * 1.1;

  const svgWidth = 240;
  const svgHeight = 40;
  const paddingX = 20;

  const getX = (idx: number) => {
    if (points.length <= 1) return paddingX;
    return paddingX + (idx / (points.length - 1)) * (svgWidth - paddingX * 2);
  };

  const getY = (val: number) => {
    const range = maxVal - minVal || 1;
    return svgHeight - 10 - ((val - minVal) / range) * (svgHeight - 16);
  };

  const pathD = points.reduce((acc, p, idx) => {
    const x = getX(idx);
    const y = getY(p.value);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const lastPoint = points[points.length - 1];
  const lastX = getX(points.length - 1);
  const lastY = getY(lastPoint ? lastPoint.value : 0);

  return (
    <div className="w-full py-1">
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-slate-500 font-medium">공매도 잔고 추이 (최근 5주)</span>
        <span className="font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded text-[10px]">
          최고 {data.currentValue}
        </span>
      </div>

      <div className="relative w-full h-11">
        <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
          <line x1="10" y1={svgHeight - 6} x2={svgWidth - 10} y2={svgHeight - 6} stroke="#f1f5f9" strokeWidth="1" />
          <path d={pathD} fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {points.slice(0, -1).map((p, idx) => (
            <circle key={idx} cx={getX(idx)} cy={getY(p.value)} r="2.5" fill="#cbd5e1" />
          ))}

          <circle cx={lastX} cy={lastY} r="4" fill="#ef4444" className="animate-pulse" />
          <circle cx={lastX} cy={lastY} r="2" fill="#ffffff" />

          <text
            x={lastX}
            y={lastY - 6}
            textAnchor="middle"
            fontSize="9"
            fill="#dc2626"
            fontWeight="bold"
          >
            {data.currentValue}
          </text>
        </svg>
      </div>
    </div>
  );
};
