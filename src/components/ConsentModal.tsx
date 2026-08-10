import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export const CURRENT_CONSENT_VERSION = '1.0';
export const CONSENT_STORAGE_KEY = 'mstock_signal_consent';

export interface SignalConsent {
  accepted: boolean;
  acceptedAt?: string;
  version: string;
}

export function getStoredConsent(): SignalConsent | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: SignalConsent = JSON.parse(raw);
    if (parsed.version !== CURRENT_CONSENT_VERSION) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

export function saveConsent(): void {
  try {
    const consentObj: SignalConsent = {
      accepted: true,
      acceptedAt: new Date().toISOString(),
      version: CURRENT_CONSENT_VERSION,
    };
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consentObj));
  } catch (e) {
    console.error('Failed to save consent', e);
  }
}

export function resetConsent(): void {
  try {
    localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch (e) {
    console.error('Failed to reset consent', e);
  }
}

interface ConsentModalProps {
  isOpen: boolean;
  onAgree: () => void;
  onDecline: () => void;
}

export const ConsentModal: React.FC<ConsentModalProps> = ({
  isOpen,
  onAgree,
  onDecline,
}) => {
  const [isChecked, setIsChecked] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end transition-opacity duration-200">
      {/* Bottom Sheet Container */}
      <div
        className="bg-white rounded-t-2xl p-5 sm:p-6 shadow-2xl border-t border-slate-100 max-h-[85%] flex flex-col animate-slideUp select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Handle / Accent */}
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-4 shrink-0"></div>

        {/* Header Icon + Title */}
        <div className="flex items-center gap-2 mb-3.5 shrink-0">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
            <ShieldCheck className="w-5 h-5 stroke-[2]" />
          </div>
          <h2 className="text-[17px] sm:text-[18px] font-extrabold text-slate-900 tracking-tight leading-snug">
            AI 투자 시그널 이용 전 확인해주세요
          </h2>
        </div>

        {/* Scrollable Notice Body */}
        <div className="overflow-y-auto space-y-3 text-[12.5px] sm:text-[13px] text-slate-600 leading-relaxed bg-slate-50/70 p-3.5 rounded-xl border border-slate-100 mb-4 font-normal">
          <p>
            본 서비스는 인공지능(AI) 및 데이터 분석 기술을 활용하여 시장에서 발생한 주요 투자정보와 이벤트를 선별·분석하여 제공합니다.
          </p>

          <p>
            AI가 생성한 분석 결과는 데이터의 오류·지연 또는 AI의 해석 과정 등에 따라 실제 사실과 차이가 있을 수 있으므로,{' '}
            <strong className="font-bold text-slate-900 underline decoration-slate-300">
              투자 판단을 위한 참고자료로만 활용해 주세요.
            </strong>
          </p>

          <p>
            본 서비스에서 제공하는 정보는{' '}
            <strong className="font-bold text-slate-900 underline decoration-slate-300">
              특정 금융투자상품의 매수·매도를 권유하거나 투자수익을 보장하는 것이 아닙니다.
            </strong>
          </p>

          <p>
            최종 투자 판단과 그에 따른 책임은 투자자 본인에게 있습니다.
          </p>
        </div>

        {/* Checkbox Confirmation */}
        <div className="mb-4 shrink-0">
          <label className="flex items-center gap-2.5 cursor-pointer group py-1">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer accent-slate-900"
            />
            <span className="text-[13px] font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
              서비스 이용 유의사항을 확인했습니다.
            </span>
          </label>
        </div>

        {/* Actions: Primary & Secondary Buttons */}
        <div className="space-y-2 shrink-0 pt-1 border-t border-slate-100">
          <button
            onClick={() => {
              if (isChecked) {
                saveConsent();
                onAgree();
              }
            }}
            disabled={!isChecked}
            className={`w-full py-3 rounded-xl text-[14px] font-bold transition-all shadow-xs ${
              isChecked
                ? 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            동의하고 이용하기
          </button>

          <button
            onClick={onDecline}
            className="w-full py-2.5 text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors"
          >
            동의하지 않고 나가기
          </button>
        </div>
      </div>
    </div>
  );
};
