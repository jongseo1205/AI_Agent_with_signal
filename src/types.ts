export type Category = 
  | '전체' 
  | '수급' 
  | '내부자' 
  | '옵션' 
  | '공매도' 
  | '가격' 
  | '애널리스트' 
  | '실적' 
  | '공시';

export type MainTab = '브리프' | '뉴스' | '리서치' | '투자이야기' | '시그널';

export type Sentiment = 'BULLISH' | 'BEARISH' | 'NEUTRAL';

export type VisualizationType = 
  | 'net_buy_bar' 
  | 'insider_table' 
  | 'option_payoff' 
  | 'short_line' 
  | 'price_range' 
  | 'target_dot' 
  | 'earnings_bar' 
  | 'buyback_bar';

export interface InsiderItem {
  initials: string;
  role: string;
  amount: string;
  date: string;
}

export interface MetricItem {
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}

export interface DeepAnalysisPoint {
  title: string;
  content: string;
}

export interface FollowUpData {
  question: string;
  answerText: string;
  keyPoints?: string[];
  additionalMetrics?: MetricItem[];
}

export interface AgentChatMessage {
  id: string;
  sender: 'user' | 'agent';
  content: string;
  timestamp: string;
  keyPoints?: string[];
  metrics?: MetricItem[];
}

export interface EventDetailData {
  normalizedQuestion: string;
  section1Summary: string;
  section2Points: DeepAnalysisPoint[];
  section2ChartData?: any;
  section3Metrics: MetricItem[];
  section4Source: string;
  suggestedQuestions: string[];
  followUpAnswers?: Record<string, FollowUpData>;
}

export interface MarketEvent {
  id: string;
  category: Category;
  categoryLabel: string;
  ticker: string;
  companyName: string;
  logoSrc?: string;
  sentiment: Sentiment;
  priceChange?: string;
  tag: string;
  title: string;
  summary?: string;
  metricsText: string;
  shortDescription?: string;
  visualizationType: VisualizationType;
  visualizationData: any;
  detail: EventDetailData;
}
