import React, { useState } from 'react';
import { MarketEvent } from '../types';
import { VisualizerDispatcher } from './charts/VisualizerDispatcher';
import { ChevronRight, Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import { companyFallbackSvgDataUri, getCompanyLogo } from '../data/companyLogos';

interface EventCardProps {
  event: MarketEvent;
  index?: number;
  onSelectEvent: (event: MarketEvent) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent }) => {
  const [imgError, setImgError] = useState(false);
  const isBullish = event.sentiment === 'BULLISH';
  const isBearish = event.sentiment === 'BEARISH';

  // Determine logo source with fallback
  const primaryLogoSrc = event.logoSrc || getCompanyLogo(event.companyName);
  const fallbackSrc = companyFallbackSvgDataUri[event.companyName] || '';
  const currentLogoSrc = (imgError || !primaryLogoSrc) ? fallbackSrc : primaryLogoSrc;

  return (
    <div
      onClick={() => onSelectEvent(event)}
      className="bg-white border-b border-[#ECEDEF] py-5 px-4 select-none w-full hover:bg-slate-50/50 transition-colors cursor-pointer group"
    >
      {/* 1. Top Meta: Category & Subtle AI Analysis Badge */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] font-medium text-slate-500 tracking-tight">
          {event.categoryLabel}
        </span>

        <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
          <Sparkles className="w-3 h-3 text-slate-400" />
          <span>AI 분석</span>
        </div>
      </div>

      {/* 2. Main Content Layout: Stock Logo (Left) + Signal Column (Right) */}
      <div className="flex items-start gap-3.5">
        {/* Left Column: Real Company Logo Image Container (44-48px) */}
        <div className="w-[46px] h-[46px] rounded-xl bg-white border border-slate-100/90 shadow-2xs flex items-center justify-center p-1.5 shrink-0 overflow-hidden mt-0.5">
          {currentLogoSrc ? (
            <img
              src={currentLogoSrc}
              alt={`${event.companyName} logo`}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full rounded-lg bg-slate-100 flex items-center justify-center text-[12px] font-extrabold text-slate-700">
              {event.companyName.substring(0, 2)}
            </div>
          )}
        </div>

        {/* Right Column: Title, Sentiment, Visualization & Metrics */}
        <div className="flex-1 min-w-0">
          {/* Stock Name & Ticker */}
          <div className="flex items-baseline gap-1.5 mb-1">
            <span className="text-[18px] font-bold text-slate-900 tracking-tight leading-none">
              {event.companyName}
            </span>
            <span className="text-[13px] font-normal text-slate-400">
              ({event.ticker})
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-[18px] font-bold text-slate-900 leading-[1.35] mb-2 whitespace-pre-line group-hover:text-blue-900 transition-colors">
            {event.title}
          </h2>

          {/* Sentiment & Tag Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
            <span
              className={`inline-flex items-center gap-0.5 text-[11px] font-extrabold px-1.5 py-0.5 rounded ${
                isBullish
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                  : isBearish
                  ? 'bg-red-50 text-red-700 border border-red-200/80'
                  : 'bg-slate-100 text-slate-700 border border-slate-200/80'
              }`}
            >
              {isBullish ? (
                <TrendingUp className="w-3 h-3 text-emerald-600" />
              ) : isBearish ? (
                <TrendingDown className="w-3 h-3 text-red-600" />
              ) : null}
              {event.sentiment}
              {event.priceChange && ` ${event.priceChange}`}
            </span>

            {event.tag && (
              <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/80">
                {event.tag}
              </span>
            )}
          </div>

          {/* Mini Financial Visualization */}
          <div className="my-2 bg-slate-50/70 p-2.5 rounded-lg border border-slate-100/90">
            <VisualizerDispatcher event={event} />
          </div>

          {/* Key Metrics / Financial Stats */}
          <div className="text-[12.5px] font-medium text-slate-600 mt-2 mb-3 leading-snug">
            {event.metricsText}
          </div>

          {/* Right-Aligned Text CTA: 이 이벤트 분석하기 〉 */}
          <div className="flex justify-end pt-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectEvent(event);
              }}
              className="inline-flex items-center gap-0.5 text-[13.5px] font-semibold text-slate-900 hover:text-blue-700 transition-colors"
            >
              <span>이벤트 분석하기</span>
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
