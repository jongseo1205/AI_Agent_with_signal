import React, { useState } from 'react';
import { X, Bell, Check, Target, ShieldAlert } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  companyName: string;
  ticker: string;
  isHeld: boolean;
  currentPrice?: number;
  onSave: (settings: { options: string[]; targetPrice?: string; stopLoss?: string }) => void;
  onClose: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  companyName,
  ticker,
  isHeld,
  currentPrice = 75000,
  onSave,
  onClose,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    '가격 변동 (±3%)',
    '수급 급변 (외인·기관)',
  ]);
  const [targetPrice, setTargetPrice] = useState<string>(
    Math.round(currentPrice * 1.1).toLocaleString()
  );
  const [stopLoss, setStopLoss] = useState<string>(
    Math.round(currentPrice * 0.95).toLocaleString()
  );

  if (!isOpen) return null;

  const alertCategories = [
    { id: '가격 변동 (±3%)', label: '가격 변동', desc: '주가가 ±3% 이상 급등락 시' },
    { id: '목표가 도달', label: '목표가 도달', desc: '설정한 목표가 도달 시' },
    { id: '수급 급변 (외인·기관)', label: '수급 급변', desc: '외국인·기관 대량 매매 발생 시' },
    { id: '주요 공시', label: '주요 공시', desc: '실적, 무상증자 등 주요 공시 등록 시' },
    { id: '애널리스트 목표가 변경', label: '리포트 발행', desc: '증권사 목표가 상/하향 리포트 시' },
    { id: '공매도 잔고 급변', label: '공매도 과열', desc: '공매도 거래 비중 급증 시' },
  ];

  const toggleOption = (id: string) => {
    setSelectedOptions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    onSave({
      options: selectedOptions,
      targetPrice: isHeld ? targetPrice : undefined,
      stopLoss: isHeld ? stopLoss : undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-2xl p-5 sm:p-6 shadow-2xl border-t border-slate-100 max-h-[92%] overflow-y-auto flex flex-col animate-slideUp select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Handle */}
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-3 shrink-0"></div>

        {/* Modal Header */}
        <div className="flex items-start justify-between mb-4 shrink-0">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Bell className="w-3.5 h-3.5 text-blue-600" />
              <span>알림 및 감시 설정</span>
            </div>
            <h2 className="text-[18px] font-black text-slate-900 tracking-tight leading-snug flex items-center gap-2">
              <span>{companyName}</span>
              <span className="text-xs font-semibold text-slate-400">({ticker})</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Target & Stop Loss Inputs for Held Stock */}
        {isHeld && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mb-4 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-red-500" />
              <span>목표가 · 손절가 감시 설정</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-500 mb-1 block">목표가 (익절)</label>
                <div className="flex items-center border border-slate-300 rounded-lg bg-white px-2 py-1">
                  <input
                    type="text"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full text-right font-bold text-xs text-red-600 focus:outline-none"
                  />
                  <span className="text-[11px] font-bold text-slate-400 ml-1">원</span>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 mb-1 block">손절가 (차단)</label>
                <div className="flex items-center border border-slate-300 rounded-lg bg-white px-2 py-1">
                  <input
                    type="text"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    className="w-full text-right font-bold text-xs text-blue-600 focus:outline-none"
                  />
                  <span className="text-[11px] font-bold text-slate-400 ml-1">원</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notification Type Grid */}
        <div className="space-y-2 mb-5">
          <div className="text-xs font-bold text-slate-700">알림 항목 선택 (복수 선택 가능)</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {alertCategories.map((cat) => {
              const isSelected = selectedOptions.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleOption(cat.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-start justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-400 text-slate-900 shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <span>{cat.label}</span>
                    </div>
                    <div className="text-[10.5px] text-slate-500 font-normal mt-0.5">{cat.desc}</div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isSelected
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-slate-300 bg-slate-50'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Complete Action Button */}
        <button
          onClick={handleSave}
          className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-[14px] font-bold text-white transition-all shadow-xs cursor-pointer active:scale-98"
        >
          알림 설정 완료
        </button>

        <button
          onClick={onClose}
          className="w-full py-2.5 text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors mt-1 cursor-pointer"
        >
          취소
        </button>
      </div>
    </div>
  );
};
