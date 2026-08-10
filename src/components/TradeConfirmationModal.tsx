import React, { useState, useEffect } from 'react';
import { TradeIntent } from '../utils/tradeParser';
import { X, SlidersHorizontal, ArrowRight, CheckCircle2 } from 'lucide-react';

interface TradeConfirmationModalProps {
  isOpen: boolean;
  intent: TradeIntent | null;
  onConfirm: (finalIntent: TradeIntent) => void;
  onCancel: () => void;
}

export const TradeConfirmationModal: React.FC<TradeConfirmationModalProps> = ({
  isOpen,
  intent,
  onConfirm,
  onCancel,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editableQty, setEditableQty] = useState<number>(10);
  const [editableOrderType, setEditableOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [editablePrice, setEditablePrice] = useState<number>(70000);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (intent) {
      setEditableQty(intent.quantity || 10);
      setEditableOrderType(intent.orderType || 'MARKET');
      setEditablePrice(intent.limitPrice || 70000);
      setIsEditing(false);
      setIsLoading(false);
    }
  }, [intent, isOpen]);

  if (!isOpen || !intent) return null;

  const isBuy = intent.side === 'BUY';
  const displayQty = editableQty;
  const displayOrderType = editableOrderType;
  const displayPrice = editablePrice;
  const isUS = !/^\d+$/.test(intent.symbol);

  // Calculate total price if LIMIT or MARKET estimation
  const estUnitPrice = displayOrderType === 'LIMIT' ? displayPrice : (isUS ? 125 : 75000);
  const totalPrice = displayQty * estUnitPrice;

  const handleExecute = () => {
    setIsLoading(true);
    setTimeout(() => {
      const finalIntent: TradeIntent = {
        ...intent,
        quantity: displayQty,
        orderType: displayOrderType,
        limitPrice: displayOrderType === 'LIMIT' ? displayPrice : null,
        isComplete: true,
      };
      setIsLoading(false);
      onConfirm(finalIntent);
    }, 700);
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end transition-opacity duration-200">
      <div
        className="bg-white rounded-t-2xl p-5 sm:p-6 shadow-2xl border-t border-slate-100 max-h-[90%] flex flex-col animate-slideUp select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle bar */}
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-3 shrink-0"></div>

        {/* Modal Header */}
        <div className="flex items-start justify-between mb-3 shrink-0">
          <div>
            <span className="text-[11px] font-bold text-slate-400">
              AI Agent 주문 연동
            </span>
            <h2 className="text-[18px] font-black text-slate-900 tracking-tight leading-snug">
              주문 내용을 확인해주세요
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stock Header Banner */}
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 mb-3 flex items-center justify-between">
          <div>
            <div className="text-[16px] font-bold text-slate-900">
              {intent.companyName}
            </div>
            <div className="text-[12px] font-medium text-slate-400">
              {intent.symbol}
            </div>
          </div>
          <span
            className={`text-xs font-extrabold px-2.5 py-1 rounded-md ${
              isBuy
                ? 'bg-red-50 text-red-600 border border-red-200'
                : 'bg-blue-50 text-blue-600 border border-blue-200'
            }`}
          >
            {isBuy ? '매수' : '매도'}
          </span>
        </div>

        {/* Order Details Body */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5 mb-3 text-xs">
          {/* Row 1: 주문구분 */}
          <div className="flex justify-between items-center py-1 border-b border-slate-100">
            <span className="text-slate-500 font-medium">주문구분</span>
            <span
              className={`font-extrabold text-xs ${
                isBuy ? 'text-red-600' : 'text-blue-600'
              }`}
            >
              {isBuy ? '매수' : '매도'}
            </span>
          </div>

          {/* Row 2: 수량 */}
          <div className="flex justify-between items-center py-1 border-b border-slate-100">
            <span className="text-slate-500 font-medium">주문수량</span>
            {isEditing ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setEditableQty(Math.max(1, editableQty - 1))}
                  className="w-6 h-6 rounded bg-slate-100 font-bold text-slate-700"
                >
                  -
                </button>
                <input
                  type="number"
                  value={editableQty}
                  onChange={(e) => setEditableQty(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-14 text-center border border-slate-300 rounded font-bold py-0.5"
                />
                <button
                  onClick={() => setEditableQty(editableQty + 1)}
                  className="w-6 h-6 rounded bg-slate-100 font-bold text-slate-700"
                >
                  +
                </button>
                <span className="text-slate-600 font-bold">주</span>
              </div>
            ) : (
              <span className="font-extrabold text-slate-900 text-sm">
                {displayQty}주
              </span>
            )}
          </div>

          {/* Row 3: 주문유형 */}
          <div className="flex justify-between items-center py-1 border-b border-slate-100">
            <span className="text-slate-500 font-medium">주문유형</span>
            {isEditing ? (
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                <button
                  onClick={() => setEditableOrderType('MARKET')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    editableOrderType === 'MARKET' ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  시장가
                </button>
                <button
                  onClick={() => setEditableOrderType('LIMIT')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    editableOrderType === 'LIMIT' ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  지정가
                </button>
              </div>
            ) : (
              <span className="font-bold text-slate-900">
                {displayOrderType === 'MARKET' ? '시장가' : '지정가'}
              </span>
            )}
          </div>

          {/* Row 4: Limit Price (If LIMIT) */}
          {displayOrderType === 'LIMIT' && (
            <div className="flex justify-between items-center py-1 border-b border-slate-100">
              <span className="text-slate-500 font-medium">주문가격</span>
              {isEditing ? (
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={editablePrice}
                    step={isUS ? 1 : 500}
                    onChange={(e) => setEditablePrice(parseFloat(e.target.value) || 0)}
                    className="w-24 text-right border border-slate-300 rounded font-bold px-1.5 py-0.5"
                  />
                  <span className="text-slate-600 font-bold">{isUS ? 'USD' : '원'}</span>
                </div>
              ) : (
                <span className="font-bold text-slate-900">
                  {isUS ? `$${displayPrice.toLocaleString()}` : `${displayPrice.toLocaleString()}원`}
                </span>
              )}
            </div>
          )}

          {/* Total Price */}
          {totalPrice !== null && (
            <div className="flex justify-between items-center pt-1 font-bold">
              <span className="text-slate-700">예상 주문금액</span>
              <span className="text-orange-700 text-sm font-black">
                {isUS ? `$${totalPrice.toLocaleString()}` : `${totalPrice.toLocaleString()}원`}
              </span>
            </div>
          )}
        </div>

        {/* Edit Button Toggle */}
        <div className="flex justify-between items-center mb-3 text-[11.5px]">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900 transition-colors underline decoration-slate-300"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isEditing ? '수정 완료' : '주문 내용 수정'}</span>
          </button>
          <span className="text-slate-400">주문 내용을 확인해주세요</span>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={handleExecute}
          disabled={isLoading}
          className={`w-full py-3 rounded-xl text-[14px] font-bold text-white transition-all shadow-xs flex items-center justify-center gap-2 ${
            isBuy
              ? 'bg-slate-900 hover:bg-slate-800'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span>주문 요청 중...</span>
              <span className="flex gap-1 text-white">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce [animation-delay:0.15s]">●</span>
                <span className="animate-bounce [animation-delay:0.3s]">●</span>
              </span>
            </span>
          ) : (
            <>
              <span>{displayQty}주 {isBuy ? '매수' : '매도'} 확인</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Cancel Secondary Button */}
        <button
          onClick={onCancel}
          disabled={isLoading}
          className="w-full py-2.5 text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors mt-1"
        >
          취소
        </button>

        {/* Prototype Safety Notice Label */}
        <div className="text-[10.5px] text-center text-slate-400 mt-2 font-normal">
          프로토타입 화면으로 실제 주문은 실행되지 않습니다.
        </div>
      </div>
    </div>
  );
};
