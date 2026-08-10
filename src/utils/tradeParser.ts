export interface TradeIntent {
  intent: 'TRADE';
  symbol: string;
  companyName: string;
  side: 'BUY' | 'SELL' | null;
  quantity: number | null;
  orderType: 'MARKET' | 'LIMIT' | null;
  limitPrice?: number | null;
  isComplete: boolean;
}

export interface StockInfo {
  name: string;
  ticker: string;
  mockHoldingQty: number;
}

export const KNOWN_STOCKS: StockInfo[] = [
  { name: '삼성전자', ticker: '005930', mockHoldingQty: 12 },
  { name: '마이크론 테크놀로지', ticker: 'MU', mockHoldingQty: 15 },
  { name: 'AMD', ticker: 'AMD', mockHoldingQty: 10 },
  { name: '셀트리온', ticker: '068270', mockHoldingQty: 8 },
  { name: 'SK하이닉스', ticker: '000660', mockHoldingQty: 20 },
  { name: '애플', ticker: 'AAPL', mockHoldingQty: 5 },
  { name: '넷플릭스', ticker: 'NFLX', mockHoldingQty: 3 },
  { name: '현대차', ticker: '005380', mockHoldingQty: 14 },
];

// Ambiguous keyword match map
export const AMBIGUOUS_STOCKS: Record<string, { name: string; ticker: string }[]> = {
  '삼성': [
    { name: '삼성전자', ticker: '005930' },
    { name: '삼성물산', ticker: '028260' },
    { name: '삼성SDI', ticker: '006400' },
  ],
};

/**
 * Checks if a text input is an explicit trade execution command rather than an inquiry, analysis, or data exploration request.
 */
export function isTradeIntentText(text: string): boolean {
  const clean = text.trim();

  // Non-trade keywords that indicate analysis, inquiry, data exploration, or event calendar
  const nonTradeKeywords = [
    '캘린더', '이벤트', '옵션', '결과', '동향', '사례', '컨센서스',
    '추이', '비교', '가격', '분포', '실적', '보여줘', '알려줘', '설명',
    '전망', '분석', '의견', '살까', '매수할까', '매도할까', '체인',
    '어때', '생각해', '추천', '이유', '목표가', '얼마야', '후에는',
    '사는 게', '팔아야', '좋을까', '괜찮을까', '가능할까', '상세히',
    '비중', '지표', '동반매수', '흐름', '가능성', '역사'
  ];

  for (const kw of nonTradeKeywords) {
    if (clean.includes(kw)) {
      return false;
    }
  }

  // Explicit trade execution phrases
  const explicitExecutionPatterns = [
    /매수해줘/, /매도해줘/, /사줘/, /팔아줘/, /주문해줘/, /매수진행/, /매도진행/,
    /(\d+)\s*주\s*(매수|매도|사|팔)/,
    /(매수|매도)\s*(\d+)\s*주/,
    /(전량)\s*(매수|매도|사|팔)/,
    /시장가로\s*(매수|매도)/, /지정가로\s*(매수|매도)/,
    /주문하기/
  ];

  return explicitExecutionPatterns.some((pattern) => pattern.test(clean));
}

/**
 * Parses user natural language text into a structured TradeIntent.
 */
export function parseTradeIntent(
  text: string,
  contextStockName?: string,
  existingIntent?: TradeIntent | null
): {
  intent: TradeIntent | null;
  needsClarification?: 'STOCK_AMBIGUOUS' | 'QTY_EXCEEDS_HOLDING' | 'MISSING_SIDE' | 'MISSING_QTY' | 'MISSING_ORDER_TYPE' | 'MISSING_PRICE';
  ambiguousOptions?: { name: string; ticker: string }[];
  holdingLimit?: number;
} {
  const clean = text.trim();

  // 1. Identify Stock
  let matchedStock: StockInfo | undefined;
  let isAmbiguous = false;
  let ambiguousOpts: { name: string; ticker: string }[] = [];

  // Check ambiguous triggers first (e.g. "삼성")
  for (const key of Object.keys(AMBIGUOUS_STOCKS)) {
    // If text contains "삼성" but NOT "삼성전자", "삼성물산", "삼성SDI"
    if (clean.includes(key) && !KNOWN_STOCKS.some((s) => clean.includes(s.name))) {
      isAmbiguous = true;
      ambiguousOpts = AMBIGUOUS_STOCKS[key];
      break;
    }
  }

  if (!isAmbiguous) {
    // Check known stocks
    matchedStock = KNOWN_STOCKS.find((s) => clean.includes(s.name) || clean.includes(s.ticker));
    
    // Fallback to current context stock if available
    if (!matchedStock && contextStockName) {
      matchedStock = KNOWN_STOCKS.find((s) => s.name === contextStockName || s.ticker === contextStockName);
    }
  }

  if (isAmbiguous) {
    return {
      intent: null,
      needsClarification: 'STOCK_AMBIGUOUS',
      ambiguousOptions: ambiguousOpts,
    };
  }

  if (!matchedStock && !existingIntent) {
    return { intent: null };
  }

  const finalStock = matchedStock || (existingIntent ? { name: existingIntent.companyName, ticker: existingIntent.symbol, mockHoldingQty: 12 } : null);
  if (!finalStock) return { intent: null };

  // 2. Identify Side (BUY vs SELL)
  let side: 'BUY' | 'SELL' | null = existingIntent?.side || null;
  if (clean.includes('매도') || clean.includes('팔아') || clean.includes('팔자')) {
    side = 'SELL';
  } else if (clean.includes('매수') || clean.includes('사줘') || clean.includes('사자') || clean.includes('구매')) {
    side = 'BUY';
  }

  // 3. Identify Quantity
  let quantity: number | null = existingIntent?.quantity || null;

  if (clean.includes('전량')) {
    quantity = finalStock.mockHoldingQty;
  } else {
    // Extract number before 주, 개, or standalone number
    const qtyMatch = clean.match(/(\d+)\s*(주|개)/) || clean.match(/(\d+)\s*주/) || clean.match(/(\d+)/);
    if (qtyMatch) {
      const parsedQty = parseInt(qtyMatch[1], 10);
      if (!isNaN(parsedQty) && parsedQty > 0) {
        quantity = parsedQty;
      }
    }
  }

  // 4. Validate SELL quantity against holding
  if (side === 'SELL' && quantity !== null && quantity > finalStock.mockHoldingQty) {
    return {
      intent: {
        intent: 'TRADE',
        symbol: finalStock.ticker,
        companyName: finalStock.name,
        side,
        quantity,
        orderType: null,
        isComplete: false,
      },
      needsClarification: 'QTY_EXCEEDS_HOLDING',
      holdingLimit: finalStock.mockHoldingQty,
    };
  }

  // 5. Identify Order Type & Price
  let orderType: 'MARKET' | 'LIMIT' | null = existingIntent?.orderType || null;
  let limitPrice: number | null = existingIntent?.limitPrice || null;

  if (clean.includes('시장가')) {
    orderType = 'MARKET';
  } else if (clean.includes('지정가') || clean.includes('만원') || clean.includes('원') || clean.includes('$')) {
    orderType = 'LIMIT';
  }

  // Price extraction e.g. "7만원", "70,000원", "70000원", "180달러", "180$"
  const priceMatch1 = clean.match(/(\d+)\s*만\s*원/);
  if (priceMatch1) {
    limitPrice = parseInt(priceMatch1[1], 10) * 10000;
    orderType = 'LIMIT';
  } else {
    const priceMatch2 = clean.match(/([\d,]+)\s*(원|달러|\$)/);
    if (priceMatch2) {
      const p = parseInt(priceMatch2[1].replace(/,/g, ''), 10);
      if (!isNaN(p) && p > 0) {
        limitPrice = p;
        orderType = 'LIMIT';
      }
    }
  }

  const isComplete = Boolean(
    finalStock &&
    side !== null &&
    quantity !== null &&
    orderType !== null &&
    (orderType !== 'LIMIT' || limitPrice !== null)
  );

  const intentObj: TradeIntent = {
    intent: 'TRADE',
    symbol: finalStock.ticker,
    companyName: finalStock.name,
    side,
    quantity,
    orderType,
    limitPrice,
    isComplete,
  };

  if (side === null) {
    return {
      intent: intentObj,
      needsClarification: 'MISSING_SIDE',
    };
  }

  if (quantity === null) {
    return {
      intent: intentObj,
      needsClarification: 'MISSING_QTY',
    };
  }

  if (orderType === null) {
    return {
      intent: intentObj,
      needsClarification: 'MISSING_ORDER_TYPE',
    };
  }

  if (orderType === 'LIMIT' && limitPrice === null) {
    return {
      intent: intentObj,
      needsClarification: 'MISSING_PRICE',
    };
  }

  return {
    intent: intentObj,
  };
}
