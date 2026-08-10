import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { TradeIntent } from '../utils/tradeParser';

interface OrderSheetModalProps {
  isOpen: boolean;
  companyName: string;
  ticker: string;
  initialSide: 'BUY' | 'SELL';
  isHeld: boolean;
  holdingQty?: number;
  currentPrice?: number;
  onProceedToConfirm: (intent: TradeIntent) => void;
  onClose: () => void;
}

export const OrderSheetModal: React.FC<OrderSheetModalProps> = ({
  isOpen,
  companyName,
  ticker,
  initialSide,
  isHeld,
  holdingQty = 12,
  currentPrice = 75000,
  onProceedToConfirm,
  onClose,
}) => {
  const [side, setSide] = useState<'BUY' | 'SELL'>(initialSide);
  const [quantity, setQuantity] = useState<number>(10);
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [limitPrice, setLimitPrice] = useState<number>(currentPrice);

  useEffect(() => {
    if (isOpen) {
      setSide(initialSide);
      setQuantity(initialSide === 'SELL' && isHeld ? Math.min(5, holdingQty) : 10);
      setOrderType('MARKET');
      setLimitPrice(currentPrice);
    }
  }, [isOpen, initialSide, isHeld, holdingQty, currentPrice]);

  if (!isOpen) return null;

  const isBuy = side === 'BUY';
  const totalPrice = orderType === 'LIMIT' ? quantity * limitPrice : null;

  const handleConfirmClick = () => {
    const intent: TradeIntent = {
      intent: 'TRADE',
      companyName,
      symbol: ticker,
      side,
      quantity,
      orderType,
      limitPrice: orderType === 'LIMIT' ? limitPrice : null,
      isComplete: true,
    };
    onProceedToConfirm(intent);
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
        {/* Top bar handle */}
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-3 shrink-0"></div>

        {/* Modal Header */}
        <div className="flex items-start justify-between mb-3 shrink-0">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <span>M-STOCK 주문</span>
              {isHeld && (
                <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-[10px] border border-blue-100">
                  보유 {holdingQty}주
                </span>
              )}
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

        {/* Segmented Control: Buy / Sell */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl mb-4 border border-slate-200/80">
          <button
            onClick={() => {
              setSide('BUY');
              if (quantity > 100) setQuantity(10);
            }}
            className={`py-2.5 rounded-lg font-black text-xs transition-all cursor-pointer ${
              side === 'BUY'
                ? 'bg-red-500 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            매수
          </button>
          <button
            onClick={() => {
              setSide('SELL');
              if (isHeld) setQuantity(Math.min(quantity, holdingQty));
            }}
            className={`py-2.5 rounded-lg font-black text-xs transition-all cursor-pointer ${
              side === 'SELL'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            매도
          </button>
        </div>

        {/* Quantity Selection */}
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-slate-700">주문수량</span>
            {side === 'SELL' && isHeld && (
              <span className="text-[11px] text-slate-500 font-medium">
                보유수량 <strong className="text-slate-900 font-bold">{holdingQty}주</strong>
              </span>
            )}
          </div>

          <div className="flex items-center justify-between border border-slate-200 rounded-xl p-1.5 bg-slate-50">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-lg bg-white border border-slate-200 font-black text-slate-700 text-lg flex items-center justify-center hover:bg-slate-100 active:scale-95 cursor-pointer"
            >
              -
            </button>
            <div className="flex items-baseline gap-1">
              <input
                type="number"
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 1;
                  setQuantity(side === 'SELL' && isHeld ? Math.min(val, holdingQty) : Math.max(1, val));
                }}
                className="w-20 text-center font-black text-lg text-slate-900 bg-transparent focus:outline-none"
              />
              <span className="text-xs font-bold text-slate-600">주</span>
            </div>
            <button
              onClick={() => {
                if (side === 'SELL' && isHeld && quantity >= holdingQty) return;
                setQuantity(quantity + 1);
              }}
              className="w-10 h-10 rounded-lg bg-white border border-slate-200 font-black text-slate-700 text-lg flex items-center justify-center hover:bg-slate-100 active:scale-95 cursor-pointer"
            >
              +
            </button>
          </div>

          {/* Preset Buttons */}
          <div className="flex gap-1.5">
            {[5, 10, 20, 50].map((qtyVal) => (
              <button
                key={qtyVal}
                onClick={() => {
                  if (side === 'SELL' && isHeld) {
                    setQuantity(Math.min(qtyVal, holdingQty));
                  } else {
                    setQuantity(qtyVal);
                  }
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  quantity === qtyVal
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {qtyVal}주
              </button>
            ))}
            {side === 'SELL' && isHeld && (
              <button
                onClick={() => setQuantity(holdingQty)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  quantity === holdingQty
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                }`}
              >
                전량
              </button>
            )}
          </div>
        </div>

        {/* Order Type Selection */}
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-slate-700">주문유형</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setOrderType('MARKET')}
              className={`py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                orderType === 'MARKET'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              시장가
            </button>
            <button
              onClick={() => setOrderType('LIMIT')}
              className={`py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                orderType === 'LIMIT'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              지정가
            </button>
          </div>

          {orderType === 'LIMIT' && (
            <div className="flex items-center justify-between border border-slate-200 rounded-xl p-2.5 bg-slate-50 animate-fadeIn">
              <span className="text-xs font-bold text-slate-600">지정가격</span>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={limitPrice}
                  step={100}
                  onChange={(e) => setLimitPrice(parseInt(e.target.value) || 0)}
                  className="w-28 text-right font-bold text-sm text-slate-900 bg-white border border-slate-300 rounded px-2 py-1"
                />
                <span className="text-xs font-bold text-slate-700">원</span>
              </div>
            </div>
          )}

          {totalPrice !== null && (
            <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
              <span className="font-bold text-slate-600">예상 주문금액</span>
              <span className="font-black text-slate-900 text-sm">{totalPrice.toLocaleString()}원</span>
            </div>
          )}
        </div>

        {/* Safety Disclaimer */}
        <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 mb-4 text-[10.5px] text-slate-500 font-medium flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
          <span>AI 분석 결과와 주문 기능은 별개이며, 최종 주문 판단은 사용자가 직접 확인해야 합니다.</span>
        </div>

        {/* Action Button */}
        <button
          onClick={handleConfirmClick}
          className={`w-full py-3.5 rounded-xl text-[14px] font-bold text-white transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 ${
            isBuy ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          <span>주문내용 확인</span>
          <ChevronRight className="w-4 h-4" />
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
