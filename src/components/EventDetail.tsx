import React, { useState } from 'react';
import { MarketEvent, FollowUpData } from '../types';
import { VisualizerDispatcher } from './charts/VisualizerDispatcher';
import { ArrowLeft, Sparkles, Send, CheckCircle2, FileText, HelpCircle, ExternalLink } from 'lucide-react';

interface EventDetailProps {
  event: MarketEvent;
  onBack: () => void;
}

export const EventDetail: React.FC<EventDetailProps> = ({ event, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState<string>(event.detail.question);
  const [activeFollowUp, setActiveFollowUp] = useState<FollowUpData | null>(null);
  const [isLoadingFollowUp, setIsLoadingFollowUp] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState<string>('');

  const handleFollowUpClick = (followUp: FollowUpData) => {
    setIsLoadingFollowUp(true);
    setCurrentQuestion(followUp.question.replace(' ↗', ''));
    setActiveFollowUp(followUp);

    // Simulate natural AI thinking / response delay
    setTimeout(() => {
      setIsLoadingFollowUp(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 350);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    setIsLoadingFollowUp(true);
    const newQuestion = customInput;
    setCurrentQuestion(newQuestion);
    setCustomInput('');

    // Generate dynamic mock answer based on question
    const generatedAnswer: FollowUpData = {
      question: newQuestion,
      answerText: `**${event.companyName}** 관련 질문("${newQuestion}")에 대한 AI 심층 추론 결과입니다. 현재 시점 수급 및 이벤트 데이터를 종합할 때, 해당 요소는 **단기 가격 변동성을 확대**시키는 요인으로 작용하고 있습니다. 특히 관련 **상대 밴드 및 가이던스 변화**를 동반 추적하는 것이 유효합니다.`,
      keyPoints: [
        `질문 관련 핵심 지표: ${event.metricsText}`,
        '추세 연속성 판단 기준: 향후 2주간 거래량 수급 지속 여부',
        '리스크 관리 방안: 주요 저항선 및 손절 기준가 설정 필수'
      ],
      additionalMetrics: [
        { label: '분석 신뢰도', value: 'High (89%)' },
        { label: '주요 변동성 구간', value: '±4.5%' }
      ]
    };

    setActiveFollowUp(generatedAnswer);

    setTimeout(() => {
      setIsLoadingFollowUp(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 450);
  };

  // Helper to safely render bold text from **text**
  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-extrabold text-slate-900 bg-blue-50/70 px-1 py-0.5 rounded">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-20">
      {/* Top Back Navigation & Category Label */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 px-3.5 py-2 rounded-lg transition-all w-fit shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>목록으로 돌아가기</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg w-fit">
          <span>{event.categoryLabel}</span>
          <span>·</span>
          <span className="text-slate-900 font-extrabold">{event.companyName} ({event.ticker})</span>
        </div>
      </div>

      {/* User Question Box (Gray rounded box) */}
      <div className="bg-slate-100/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-8 shadow-2xs relative overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
            Q
          </div>
          <div className="flex-1">
            <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
              "{currentQuestion}"
            </p>

            {/* Custom Ask Bar */}
            <form onSubmit={handleCustomSubmit} className="mt-3 flex gap-2">
              <input
                type="text"
                placeholder="AI에게 추가 질문하기..."
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
              >
                <span>질문</span>
                <Send className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Loading Skeleton / Pulse effect during AI inference */}
      {isLoadingFollowUp ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 animate-pulse">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>AI가 추가 분석을 수행하고 있습니다...</span>
          </div>
          <div className="h-4 bg-slate-200 rounded w-3/4"></div>
          <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          <div className="h-20 bg-slate-100 rounded"></div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* SECTION 1: 핵심 해석 */}
          <div className="flex gap-4 items-start">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
              1
            </div>
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight uppercase">
                  핵심 해석
                </h3>
              </div>

              {activeFollowUp ? (
                <div className="space-y-3">
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {renderFormattedText(activeFollowUp.answerText)}
                  </p>
                  {activeFollowUp.keyPoints && (
                    <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3.5 mt-3 space-y-1.5">
                      <div className="text-xs font-bold text-blue-900 mb-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                        주요 검토 포인트
                      </div>
                      {activeFollowUp.keyPoints.map((pt, i) => (
                        <li key={i} className="text-xs text-blue-950 font-medium list-none flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                          {pt}
                        </li>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
                  {renderFormattedText(event.detail.section1Text)}
                </p>
              )}
            </div>
          </div>

          {/* SECTION 2: 심층 분석 */}
          <div className="flex gap-4 items-start">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
              2
            </div>
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <FileText className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight uppercase">
                  심층 분석
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.detail.section2Points.map((point, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <h4 className="text-xs font-extrabold text-slate-900 mb-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      {point.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {renderFormattedText(point.content)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Event Specific Chart in Detail View */}
              <div className="pt-2">
                <div className="text-xs font-bold text-slate-500 mb-2">이벤트 시각화 보조 차트</div>
                <VisualizerDispatcher event={event} />
              </div>
            </div>
          </div>

          {/* SECTION 3: Key Metrics */}
          <div className="flex gap-4 items-start">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
              3
            </div>
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <h3 className="text-sm font-extrabold text-slate-900 tracking-tight uppercase border-b border-slate-100 pb-3 mb-4">
                Key Metrics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {event.detail.section3Metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 border-b border-slate-100 text-xs"
                  >
                    <span className="text-slate-500 font-semibold">{metric.label}</span>
                    <span
                      className={`font-bold ${
                        metric.highlight
                          ? 'text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60'
                          : 'text-slate-900'
                      }`}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 4: 출처 */}
          <div className="flex gap-4 items-start">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
              4
            </div>
            <div className="flex-1 bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs text-slate-500 whitespace-pre-line leading-relaxed">
              {event.detail.section4Source}
            </div>
          </div>

          {/* SECTION 5: 후속 질문 */}
          <div className="flex gap-4 items-start">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
              5
            </div>
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2 mb-3">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight uppercase">
                  후속 질문 추천
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {event.detail.followUpQuestions.map((fq, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleFollowUpClick(fq)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-white hover:bg-blue-50 border border-slate-300 hover:border-blue-300 px-3.5 py-2 rounded-full shadow-2xs transition-all hover:text-blue-700"
                  >
                    <span>{fq.question}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
