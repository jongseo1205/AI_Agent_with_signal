import { MarketEvent } from '../types';
import { companyLogos } from './companyLogos';

export const mockEvents: MarketEvent[] = [
  {
    id: 'evt-1',
    category: '수급',
    categoryLabel: '수급 급변',
    ticker: '005930',
    companyName: '삼성전자',
    logoSrc: companyLogos['삼성전자'],
    sentiment: 'BULLISH',
    tag: '외국인',
    title: '외국인 5일 연속 순매수,\n2년 만의 강도',
    shortDescription: '최근 평균을 크게 웃도는 외국인 집중 매수가 이어지고 있습니다.',
    metricsText: '누적 8,420억 원 · 60일 평균 대비 3.0배 · 시총 대비 0.21%',
    visualizationType: 'net_buy_bar',
    visualizationData: {
      items: [
        { date: '08.03', value: 4.2 },
        { date: '08.04', value: 2.8 },
        { date: '08.05', value: -1.5 },
        { date: '08.06', value: 6.1 },
        { date: '08.07', value: 3.5 },
      ],
      unit: '천억 원',
    },
    detail: {
      normalizedQuestion: '삼성전자 외국인 순매수가 최근 대비 얼마나 이례적인지, 과거 유사한 외국인 수급 이후의 주가 흐름과 현재 매수의 배경을 함께 분석해줘.',
      section1Summary: '메모리 가격 지표의 **4주 연속 반등**, **원/달러 환율 안정**, **실적 전망 상향** 등이 함께 나타난 시점입니다. 이번 외국인 순매수는 **최근 2년 내 최대 규모**이며, 과거 5년간 유사한 외국인 수급 사례 6회 중 **4회에서 이후 1개월 시장 대비 초과수익**이 나타났습니다.',
      section2Points: [
        {
          title: '이벤트 구도',
          content: 'DRAM Spot 가격 반등 신호와 주요 북미 고객사 반도체 출하량 증가 보도가 전해지며 외국인 패시브 및 액티브 자금이 동시 유입되었습니다.',
        },
        {
          title: '상대 수준',
          content: '최근 60일 일평균 외국인 순매수가 +560억 원 수준이었던 것과 비교할 때, 최근 5일간 누적 8,420억 원은 약 3.0배에 달하는 집중 매수세입니다.',
        },
        {
          title: '과거 패턴',
          content: '최근 5년 내 5일간 8,000억 이상 연속 순매수가 집계된 과거 6번의 국면에서, 매수 종료 후 20영업일 동안 코스피 대비 평균 +3.4%p 초과 상승했습니다.',
        },
        {
          title: '수급과의 관계',
          content: '기관 역시 최근 3일간 매도세를 멈추고 동반 순매수로 전환되어 외국인-기관 쌍끌이 장세 양상을 띠고 있습니다.',
        },
      ],
      section3Metrics: [
        { label: '누적 순매수', value: '8,420억 원', highlight: true },
        { label: '60일 평균 대비', value: '3.0배' },
        { label: '시총 대비 비중', value: '0.21%' },
        { label: '과거 유사 사례', value: '6회 중 4회 시장 상회' },
      ],
      section4Source: '출처: 한국거래소(KRX) 수급 데이터 · Bloomberg Intelligence 이벤트 캘린더 (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '기관·연기금 동향은? ↗',
        '과거 6회 사례 상세히 ↗',
        'SK하이닉스와 수급 비교 ↗',
      ],
      followUpAnswers: {
        '기관·연기금 동향은? ↗': {
          question: '기관·연기금 동향은? ↗',
          answerText: '최근 5일간 연기금은 **+1,250억 원 순매수**를 기록하며 외국인과 함께 하방을 견고하게 지지하고 있습니다. 특히 투신과 사모펀드는 8월 6일 대형 매수세 전환 후 순매수 기조를 유지 중입니다.',
          keyPoints: [
            '연기금 5일 연속 순매수 (+1,250억 원)',
            '금융투자 선물 연계 프로그램 매수세 유입 가능성',
            '기관 전체 수급합: +2,100억 원'
          ],
          additionalMetrics: [
            { label: '연기금 순매수', value: '+1,250억 원' },
            { label: '기관합계', value: '+2,100억 원' },
          ],
        },
        '과거 6회 사례 상세히 ↗': {
          question: '과거 6회 사례 상세히 ↗',
          answerText: '과거 6회 사례 중 반도체 업황 회복기와 겹쳤던 **2023년 11월과 2024년 3월** 사례에서는 각각 **+8.5%, +11.2%의 한 달 수익률**을 기록했습니다.',
          keyPoints: [
            '2024년 3월: 1개월 후 +11.2% (업황 반등기)',
            '2023년 11월: 1개월 후 +8.5%',
            '평균 20일 초과수익률: +3.4%p'
          ],
        },
        'SK하이닉스와 수급 비교 ↗': {
          question: 'SK하이닉스와 수급 비교 ↗',
          answerText: 'SK하이닉스는 고성능 HBM 모멘텀으로 연초 이후 외국인 지분율이 꾸준히 상승한 반면, 삼성전자는 최근 레거시 DRAM 반등 호재와 함께 **밸류에이션 갭 메우기 성격의 대규모 자금 유입**이 나타나고 있습니다.',
          keyPoints: [
            '삼성전자: 레거시 DRAM 반등 및 Valuation 갭 메우기 성격',
            'SK하이닉스: HBM 주도주 프리미엄 유지',
            '상대 밸류에이션: 삼성전자 PBR 1.25배 vs SK하이닉스 PBR 1.85배'
          ],
        },
      },
    },
  },
  {
    id: 'evt-2',
    category: '내부자',
    categoryLabel: '내부자 거래',
    ticker: 'MU',
    companyName: '마이크론 테크놀로지',
    logoSrc: companyLogos['마이크론 테크놀로지'],
    sentiment: 'BULLISH',
    tag: '클러스터 매수',
    title: 'CEO 포함 임원 3인 동반 매수',
    shortDescription: '경영진의 자발적 동반 장내 매수는 강한 저평가 신호로 해석됩니다.',
    metricsText: '총 $2.4M · 18개월 만의 클러스터 매수 · 52주 고점 대비 -22%',
    visualizationType: 'insider_table',
    visualizationData: {
      items: [
        { initials: 'SM', role: 'CEO', amount: '$1.2M', date: '07.28' },
        { initials: 'MB', role: 'CFO', amount: '$0.7M', date: '07.31' },
        { initials: 'JK', role: 'EVP', amount: '$0.5M', date: '08.04' },
      ],
    },
    detail: {
      normalizedQuestion: 'MU에서 CEO를 포함한 임원 3인이 2주 동안 총 $2.4M을 매수했습니다. 이번 클러스터 매수가 과거 내부자 거래 대비 어느 정도 규모이며 기업 전망 측면에서 어떤 의미가 있는지 분석해줘.',
      section1Summary: '이번 매수는 **18개월 만의 임원 클러스터**입니다. 주가는 52주 고점 대비 **약 -22% 조정**된 구간에 있습니다. 3명의 임원 매수 시점은 모두 **이후 2개 분기 내 실적 컨센서스를 상회**했던 과거 패턴과 유사합니다.',
      section2Points: [
        {
          title: '매수 주체 분해',
          content: 'CEO Sanjay Mehrotra가 $1.2M, CFO Mark Murphy가 $0.7M, EVP가 $0.5M를 각각 자기 자금으로 장내 직접 매수했습니다.',
        },
        {
          title: '과거 대비 비중',
          content: 'CEO의 $1.2M 매수 규모는 연간 기본 현금 보수의 약 60% 수준으로 개인 자산 대비 결코 작지 않은 규모입니다.',
        },
        {
          title: '거래 코드 분석',
          content: 'SEC Form 4 공시상 거래 코드는 전원 P(Open Market Purchase)로, 자동 매매 계획(10b5-1)이 아닌 경영진의 자발적 재량 장내 매수입니다.',
        },
        {
          title: '주가 위치와의 관계',
          content: '최근 사이클 우려로 주가가 고점 대비 -22% 하락한 시점에서 주요 의사결정권자들의 공통된 매수 행위는 단기 저점 신호로 해석될 수 있습니다.',
        },
      ],
      section3Metrics: [
        { label: '총 매수액', value: '$2.4M (3인)', highlight: true },
        { label: '최고 직급', value: 'CEO ($1.2M)' },
        { label: '거래 코드', value: '전원 P (장내 직매수)' },
        { label: '주가 위치', value: '52주 고점 대비 -22%' },
      ],
      section4Source: '출처: US SEC Form 4 Insider Trading Disclosures · SEC Edgar (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        'CEO 과거 매매 성적은? ↗',
        '동종업계 내부자 매매 비교 ↗',
        '다음 실적 컨센서스는? ↗',
      ],
      followUpAnswers: {
        'CEO 과거 매매 성적은? ↗': {
          question: 'CEO 과거 매매 성적은? ↗',
          answerText: 'Sanjay Mehrotra CEO는 지난 5년간 장내 직접 매수(Code P)를 단 2차례 진행했습니다. 해당 직후 6개월간 MU 주가는 **각각 +28%, +34% 상승**하여 매우 높은 예측 정확도를 보여왔습니다.',
          keyPoints: [
            '2022년 10월 매수: 6개월 후 +28%',
            '2020년 3월 매수: 6개월 후 +34%',
            '매수 직후 평균 승률 100%'
          ],
        },
        '동종업계 내부자 매매 비교 ↗': {
          question: '동종업계 내부자 매매 비교 ↗',
          answerText: '현재 엔비디아, 인텔 등 타 반도체 기업 내부자들은 주로 10b5-1 매도 계획에 따른 스톡옵션 실현 매도를 진행 중인 반면, **마이크론은 유일하게 경영진 자발 매수가 집중**되는 차별화된 모습을 보입니다.',
          keyPoints: [
            'MU: 자발적 장내 매수 (Bullish)',
            'NVDA/INTL: 정기 스톡옵션 매도 진행 중',
            '섹터 내 내부자 신뢰도 최고 수준'
          ],
        },
        '다음 실적 컨센서스는? ↗': {
          question: '다음 실적 컨센서스는? ↗',
          answerText: '다음 분기 매출 컨센서스는 $7.6B, EPS $1.08입니다. 임원 클러스터 매수 이후 가이던스 상향 가능성에 대한 시장의 기대감이 커지고 있습니다.',
          keyPoints: [
            '매출 예상: $7.6B',
            'EPS 예상: $1.08',
            '상향 가이던스 제시 기대감 반영 중'
          ],
        },
      },
    },
  },
  {
    id: 'evt-3',
    category: '옵션',
    categoryLabel: '대형 옵션거래',
    ticker: 'AMD',
    companyName: 'AMD',
    logoSrc: companyLogos['AMD'],
    sentiment: 'BULLISH',
    tag: 'OTM',
    title: '만기 1년 OTM 콜에 대규모 베팅',
    shortDescription: '1년 만기 장기 OTM 콜옵션에 $1.2M의 강한 기관 신규 매수가 유입되었습니다.',
    metricsText: '행사가 $260 · 현재가 $208.40 · 콜 프리미엄 $1.2M (850계약) · 만기 Jun 2027',
    visualizationType: 'option_payoff',
    visualizationData: {
      currentPrice: 208.40,
      strikePrice: 260.00,
      breakevenPrice: 274.00,
      premium: '$1.2M',
      contracts: 850,
      expiry: 'Jun 2027',
    },
    detail: {
      normalizedQuestion: 'AMD에서 $260 행사가의 장기 OTM 콜 850계약이 $1.2M 규모로 거래됐습니다. 이번 거래가 신규 방향성 베팅인지 판단하고 손익분기점과 향후 주요 이벤트를 함께 분석해줘.',
      section1Summary: '현재가 **$208.40** 대비 행사가 **$260.00**의 만기 2027년 6월 OTM 콜옵션 850계약 거래가 포착되었습니다. 손익분기점은 **약 $274.00**으로 현재가 대비 **+31.5%** 상승이 요구됩니다. 체결 직후 미결제약정(OI)이 기존 **420계약에서 1,270계약으로 약 3배 급증**하여 전형적인 신규 대형 기관 포지션 유입으로 해석됩니다.',
      section2Points: [
        {
          title: '손익 구조 분석',
          content: '프리미엄 지출 $1.2M은 만기 시 AMD 주가가 $274 이하일 경우 전액 손실되는 구조이므로, 매수 주체는 초대형 신규 제품 출시 또는 급격한 시장 점유율 확대에 강한 확신을 가진 것으로 보입니다.',
        },
        {
          title: '체결 방식 (Ask Sweep)',
          content: '여러 거래소의 매도호가를 한 번에 쓸어 담는 Ask Sweep 방식으로 체결되어 가격 승복성이 높은 시급한 매수 포지션입니다.',
        },
        {
          title: '미결제약정(OI) 변화',
          content: '기존 미결제약정 420계약 대비 체결량이 850계약에 달해 Volume / OI 비율이 2.02로 신규 포지션 오픈이 확실시됩니다.',
        },
        {
          title: '옵션 체인 유입비',
          content: '당일 AMD 전체 콜/풋 프리미엄 유입 비중은 2.4배로 전형적인 강세 베팅 우위 환경을 형성했습니다.',
        },
      ],
      section3Metrics: [
        { label: '손익분기점', value: '약 $274.00 (+31.5%)', highlight: true },
        { label: '체결 방식', value: 'Ask Sweep (블록체결)' },
        { label: 'OI 변화', value: '420 → 1,270계약 (3배 급증)' },
        { label: '체인 콜/풋 유입비', value: '2.4배' },
      ],
      section4Source: '출처: CBOE Options Market Data · OPRA Real-time Option Sweep Monitor (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '옵션 체인 분포는? ↗',
        '유사 베팅 과거 결과는? ↗',
        '주요 이벤트 캘린더는? ↗',
      ],
      followUpAnswers: {
        '옵션 체인 분포는? ↗': {
          question: '옵션 체인 분포는? ↗',
          answerText: '2027년 만기 체인에서는 **$250, $260, $300 행사가에 콜옵션 미결제약정이 집중**되어 있습니다. 시장 참여자들이 명확히 $250 이상을 장기 목표 구간으로 설정하고 있음을 알 수 있습니다.',
          keyPoints: [
            '$260 행사가 OI: 1,270계약 (최대)',
            '$300 행사가 OI: 980계약',
            '풋/콜 비율(PCR): 0.38 (강한 롱 우위)'
          ],
        },
        '유사 베팅 과거 결과는? ↗': {
          question: '유사 베팅 과거 결과는? ↗',
          answerText: '과거 AMD에서 1년 이상 장기 OTM 콜 스위프 거래가 $1M 이상 유입된 이전 4번의 사례 중 3번은 **만기 전 행사가를 조기 달성**하며 평균 +62%의 주가 상승을 기록했습니다.',
          keyPoints: [
            '성공 확률: 75% (4회 중 3회 성공)',
            '조기 달성 평균 소요기간: 약 7.2개월',
            '평균 옵션 수익률: +180%'
          ],
        },
        '주요 이벤트 캘린더는? ↗': {
          question: '주요 이벤트 캘린더는? ↗',
          answerText: '해당 옵션 만기(2027년 6월) 전까지 **신규 AI 가속기 MI350/MI400 시리즈 발표** 및 4차례의 핵심 대형 고객사 엑스포가 예정되어 있습니다.',
          keyPoints: [
            '2026년 Q4: MI350X 양산 본격화',
            '2027년 Q1: 차세대 데이터센터 칩셋 발표',
            '수주 모멘텀 가시화 시점'
          ],
        },
      },
    },
  },
  {
    id: 'evt-4',
    category: '공매도',
    categoryLabel: '공매도 급변',
    ticker: '셀트리온',
    companyName: '셀트리온',
    logoSrc: companyLogos['셀트리온'],
    sentiment: 'BEARISH',
    tag: '연중 최고',
    title: '공매도 잔고 3주 연속 증가',
    shortDescription: '공매도 잔고율이 4.8%로 연중 최고 수준까지 확대되었습니다.',
    metricsText: '공매도 잔고율 4.8% (연중 최고) · 바이오 평균 2.1% · 대차 2.1조 · 커버 5.2일',
    visualizationType: 'short_line',
    visualizationData: {
      points: [
        { label: '4주 전', value: 2.8 },
        { label: '3주 전', value: 3.1 },
        { label: '2주 전', value: 3.7 },
        { label: '1주 전', value: 4.2 },
        { label: '현재', value: 4.8 },
      ],
      currentValue: '4.8%',
      sectorAvg: '2.1%',
      marketAvg: '1.2%',
    },
    detail: {
      normalizedQuestion: '셀트리온 공매도 잔고가 3주 연속 증가해 잔고 비율이 4.8%로 연중 최고 수준입니다. 최근 공매도 포지션 변화가 의미하는 바와 향후 확인해야 할 요인을 분석해줘.',
      section1Summary: '잔고 비율 **4.8%**는 연중 최고이자 바이오 섹터 평균 **2.1%의 약 2.3배**, 시장 평균 **1.2%의 약 4배** 수준입니다.\n\n공매도 포지션이 평소보다 강하게 쌓인 상태로 볼 수 있지만, 공매도 잔고만으로 향후 주가 방향을 단정하기보다는 포지션 증가 시점과 향후 이벤트를 함께 확인할 필요가 있습니다.\n\n현재 커버 일수는 약 **5.2일**입니다.',
      section2Points: [
        {
          title: '이벤트 구도',
          content: '최근 약 3주 동안 공매도 잔고가 연속 증가했습니다. 최근 1년 동안의 잔고 비율 밴드는 약 2.0~4.2%였으며, 현재 4.8%는 기존 상단을 넘어선 수준입니다.',
        },
        {
          title: '수급의 반대편',
          content: '같은 기간 기관 순매수가 유지되고 있다면 시장 전체가 한 방향으로 움직이는 것보다는 롱과 숏의 포지션이 대립하는 구도로 해석할 여지가 있습니다.',
        },
        {
          title: '숏 스퀴즈 조건',
          content: '커버 일수 5.2일 상황에서 호재성 이벤트 발표 시 숏 스퀴즈(Short Squeeze)가 유발될 수 있는 수급적 환경이 조성되고 있습니다.',
        },
        {
          title: '이벤트 일정',
          content: '향후 주요 임상 결과 발표 D-25 일정을 앞두고 포지션 헤지 성격의 매도가 결합되었는지 확인할 필요가 있습니다.',
        },
      ],
      section3Metrics: [
        { label: '잔고 비율', value: '4.8% (연중 최고)', highlight: true },
        { label: '섹터 평균 대비', value: '2.3배' },
        { label: '커버 일수', value: '5.2일' },
        { label: '촉발 이벤트', value: '임상 결과 발표 D-25' },
      ],
      section4Source: '출처:\n공매도 잔고 공시 · 대차 데이터 · 이벤트 캘린더\n2026-08-07 기준\n\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '숏 스퀴즈 조건은? ↗',
        '임상 결과에 따라 어떻게 달라져? ↗',
        '공매도 잔고 상위 종목과 비교해줘 ↗',
      ],
      followUpAnswers: {
        '숏 스퀴즈 조건은? ↗': {
          question: '숏 스퀴즈 조건은? ↗',
          answerText: '커버 일수가 5.2일에 달하므로, **일거래량이 평소의 2배 이상으로 폭발하면서 주가가 +5% 이상 갭상승**할 경우 공매도 세력의 손절성 숏커버링 매수가 유입될 수 있습니다.',
          keyPoints: [
            '주요 분기점: 195,000원 돌파 여부',
            '필요 거래량: 일 150만 주 이상',
            '예상 숏커버 규모: 약 4,000억 원 이상'
          ],
        },
        '임상 결과에 따라 어떻게 달라져? ↗': {
          question: '임상 결과에 따라 어떻게 달라져? ↗',
          answerText: '임상 성공 및 FDA 승인 시 숏 스퀴즈와 함께 단기 +15~20% 반등 가능성이 있으며, 지연 또는 보완 요구 발생 시 공매도 세력의 익절로 추가 -8~10% 변동성이 나타날 수 있습니다.',
          keyPoints: [
            '긍정 시나리오: 숏스퀴즈 유발 (+15~20%)',
            '부정 시나리오: 추가 하락 변동성 (-8~10%)',
            '발표 예정일: D-25 전후'
          ],
        },
        '공매도 잔고 상위 종목과 비교해줘 ↗': {
          question: '공매도 잔고 상위 종목과 비교해줘 ↗',
          answerText: '현재 코스피 공매도 잔고 상위 종목 중 셀트리온(4.8%)은 HLB(5.2%)에 이어 바이오 2위 수준입니다. 타 종목 대비 기관 매수세가 뒷받침된다는 점에서 수급 탄력성이 상대적으로 높은 편입니다.',
          keyPoints: [
            'HLB: 5.2% (1위)',
            '셀트리온: 4.8% (2위)',
            '카카오뱅크: 3.9% (3위)'
          ],
        },
      },
    },
  },
  {
    id: 'evt-5',
    category: '가격',
    categoryLabel: '주요 가격변동',
    ticker: '000660',
    companyName: 'SK하이닉스',
    logoSrc: companyLogos['SK하이닉스'],
    sentiment: 'BULLISH',
    priceChange: '+7.2%',
    tag: '52주 신고가',
    title: '거래량 4배 동반한\n52주 신고가',
    shortDescription: '20일 평균의 4.1배 거래량이 터지며 52주 신고가를 돌파했습니다.',
    metricsText: '현재가 289,500원 · 당일 Range 271,000~291,000 · 거래량 20일 평균 대비 4.1배',
    visualizationType: 'price_range',
    visualizationData: {
      week52Low: 73400,
      week52High: 289500,
      dayLow: 271000,
      dayHigh: 291000,
      currentPrice: 289500,
      priceChangePercent: '+7.2%',
      volumeMultiple: '4.1배',
    },
    detail: {
      normalizedQuestion: 'SK하이닉스가 평소의 4.1배 거래량과 함께 +7.2% 상승하며 52주 신고가를 기록했습니다. 오늘 가격 변동의 배경과 추가 상승 또는 조정 여부를 판단할 때 확인해야 할 요인을 분석해줘.',
      section1Summary: '장 시작 전 **주요 고객사의 메모리 주문 확대 보도**와 오전 중 **증권사 실적 추정 상향**이 겹친 결과로 분석됩니다. 단순한 기술적 돌파라기보다 **새로운 수주 정보가 가격에 급격히 반영된 형태**에 가깝습니다.',
      section2Points: [
        {
          title: '주요 촉발 재료',
          content: '외신을 통해 주요 AI 빅테크 기업의 차세대 HBM3E 및 HBM4 대규모 장기 공급 계약 체결 소식이 보도되었습니다.',
        },
        {
          title: '시간대별 분봉 분석',
          content: '장 시작 후 +2%대 출발에서 오전 10시 주요 리포트 발간 시점부터 거래량이 폭발하며 매수세가 가속화되었습니다.',
        },
        {
          title: '수급 주체',
          content: '외국인(+3,400억 원)과 기관(+1,800억 원)이 동반 순매수하며 양대 주체의 적극적 수급 유입이 확인되었습니다.',
        },
        {
          title: '신고가 의미',
          content: '기존 매물대가 전혀 없는 영역으로 진입함에 따라 상방 저항선이 소멸되고 신고가 추세 추종 자금이 추가 유입되고 있습니다.',
        },
      ],
      section3Metrics: [
        { label: '등락률', value: '+7.2%', highlight: true },
        { label: '종가', value: '289,500원 (신고가)' },
        { label: '거래량', value: '20일 평균 대비 4.1배' },
        { label: '매수 주체', value: '외국인 · 기관 동반 순매수' },
      ],
      section4Source: '출처: KRX 실시간 시세 및 거래원 집계 · 주요 증권사 리서치 (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '오늘 수급 상세 분해 ↗',
        '조정 시 지지선은? ↗',
        '동종 종목 흐름은? ↗',
      ],
      followUpAnswers: {
        '오늘 수급 상세 분해 ↗': {
          question: '오늘 수급 상세 분해 ↗',
          answerText: '외국인은 메릴린치와 모건스탠리 창구를 통해 **약 110만 주를 순매수**했으며, 국내 기관 중에서는 사모펀드와 투신이 강한 추세 매수세를 보였습니다.',
          keyPoints: [
            '외국인 순매수: 1,120,000주 (+3,400억 원)',
            '기관 순매수: 620,000주 (+1,800억 원)',
            '개인 순매도: -1,710,000주 (차익실현)'
          ],
        },
        '조정 시 지지선은? ↗': {
          question: '조정 시 지지선은? ↗',
          answerText: '오늘 매수세가 집중되었던 **1차 지지선은 280,000원(전고점 돌파선)**이며, 2차 강력 지지선은 20일 이동평균선이 위치한 **265,000원** 선입니다.',
          keyPoints: [
            '1차 돌파 지지선: 280,000원',
            '2차 수급 지지선: 265,000원',
            '신고가 영역 손절/이익보존 라인 설정 권장'
          ],
        },
        '동종 종목 흐름은? ↗': {
          question: '동종 종목 흐름은? ↗',
          answerText: 'SK하이닉스의 신고가 경신과 함께 반도체 소부장 종목인 **한미반도체(+9.1%), 이수페타시스(+6.4%)** 등 HBM 밸류체인 전반으로 온기가 확산되었습니다.',
          keyPoints: [
            '한미반도체: +9.1% (동반 신고가)',
            '이수페타시스: +6.4%',
            '삼성전자: +1.8%'
          ],
        },
      },
    },
  },
  {
    id: 'evt-6',
    category: '애널리스트',
    categoryLabel: '애널리스트 목표가',
    ticker: 'AAPL',
    companyName: '애플',
    logoSrc: companyLogos['애플'],
    sentiment: 'BULLISH',
    tag: '목표가 상향',
    title: '4개사 연속 상향,\n컨센서스 최고치 경신',
    shortDescription: '일주일 사이 4개 대형 IB가 일제히 목표주가를 상향했습니다.',
    metricsText: '현재가 $264 · 평균 목표가 $312 · 평균 괴리율 +18.2% · 일주일 내 4개사',
    visualizationType: 'target_dot',
    visualizationData: {
      currentPrice: 264,
      targetPoints: [290, 300, 310, 312, 325, 340],
      meanTarget: 312,
      upside: '+18.2%',
    },
    detail: {
      normalizedQuestion: 'AAPL의 목표가가 일주일 사이 4개사에서 연속 상향되며 평균 목표가가 $312까지 높아졌습니다. 이번 목표가 상향의 강도가 과거 대비 어느 수준이며 현재 주가와의 괴리율이 의미하는 바를 분석해줘.',
      section1Summary: '현재가 **$264.00** 대비 평균 목표가가 **$312.00**으로 산출되어 평균 **+18.2%의 상승 여력**이 제시되고 있습니다. 일주일 내 4개 주요 IB가 서비스 매출 성장 및 AI 디바이스 사이클을 근거로 기존 $285 수준에서 상향 조정을 단행했습니다.',
      section2Points: [
        {
          title: '상향 주도 기관',
          content: 'Morgan Stanley ($325), Goldman Sachs ($310), J.P. Morgan ($340), Bank of America ($300) 등 대형 IB 4개사가 일제히 상향에 동참했습니다.',
        },
        {
          title: '주요 논리',
          content: 'Apple Intelligence 구독 모델 도입에 따른 서비스 마진율 개선과 교체 주기 도래에 따른 아이폰 출하량 +12% 증가 추정이 핵심 근거입니다.',
        },
        {
          title: '컨센서스 분산도',
          content: '목표가 밴드가 $290~$340로 상향 이동하면서 표준편차가 감소해, 기관 간 긍정적 시각에 대한 컨센서스가 한층 더 공고해졌습니다.',
        },
        {
          title: '수익성 추정 변경',
          content: '2027 회계연도 예상 EPS 컨센서스가 기존 $7.80에서 $8.45로 +8.3% 상향 조정되었습니다.',
        },
      ],
      section3Metrics: [
        { label: '현재가', value: '$264.00' },
        { label: '평균 목표가', value: '$312.00', highlight: true },
        { label: '평균 괴리율', value: '+18.2%' },
        { label: '참여 증권사', value: '일주일 내 4개 대형 IB' },
      ],
      section4Source: '출처: Bloomberg Consensus Analyst Estimates · Wall Street Research (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '증권사별 목표가 내역은? ↗',
        '실적 추정치 상향 폭은? ↗',
        '밸류에이션 부담 수준은? ↗',
      ],
      followUpAnswers: {
        '증권사별 목표가 내역은? ↗': {
          question: '증권사별 목표가 내역은? ↗',
          answerText: 'J.P. Morgan이 **$340(최고가)**를 제시했으며 Morgan Stanley가 $325, Goldman Sachs가 $310, BofA가 $300를 각각 책정했습니다.',
          keyPoints: [
            'J.P. Morgan: $340 (Bullish 최고)',
            'Morgan Stanley: $325',
            'Goldman Sachs: $310',
            'Bank of America: $300'
          ],
        },
        '실적 추정치 상향 폭은? ↗': {
          question: '실적 추정치 상향 폭은? ↗',
          answerText: '매출액 추정치는 **$410B에서 $435B로 +6.1%**, 영업이익률 추정치는 기존 31.2%에서 **33.5%로 +230bp 개선**될 것으로 상향 조정되었습니다.',
          keyPoints: [
            '매출 추정치: $435B (+6.1%)',
            '영업이익률: 33.5% (+230bp)',
            '서비스 비중: 전체 매출의 26%'
          ],
        },
        '밸류에이션 부담 수준은? ↗': {
          question: '밸류에이션 부담 수준은? ↗',
          answerText: '현재 12개월 선행 PER은 29.5배로 과거 5년 평균(26.8배)을 다소 상회하나, AI 구독 서비스 고마진 프리미엄을 감안할 때 타당한 범위 내에 있는 것으로 평가됩니다.',
          keyPoints: [
            'Forward PER: 29.5배',
            '5년 평균 PER: 26.8배',
            'PEG Ratio: 1.8배 (성장성 대비 적정)'
          ],
        },
      },
    },
  },
  {
    id: 'evt-7',
    category: '실적',
    categoryLabel: '실적 이벤트',
    ticker: 'NFLX',
    companyName: '넷플릭스',
    logoSrc: companyLogos['넷플릭스'],
    sentiment: 'BEARISH',
    tag: '어닝 쇼크',
    title: 'EPS 예상치 하회,\n가이던스 하향',
    shortDescription: '대작 콘텐츠 관련 일시적 상각비 집중으로 EPS가 예상치를 하회했습니다.',
    metricsText: 'EPS 예상 $4.40 vs 실제 $4.12 (-6.4%) · 매출 예상 $10.4B vs 실제 $10.2B',
    visualizationType: 'earnings_bar',
    visualizationData: {
      epsExpected: 4.40,
      epsActual: 4.12,
      revExpected: 10.4,
      revActual: 10.2,
      marginImpactContent: 150,
      marginImpactOther: 30,
    },
    detail: {
      normalizedQuestion: 'NFLX의 EPS가 $4.12로 예상치를 6.4% 하회했고 다음 분기 가이던스도 낮아졌습니다. 이번 실적 쇼크가 수요 둔화 때문인지 비용 요인 때문인지, 부진의 지속 가능성과 함께 분석해줘.',
      section1Summary: '이번 실적 부진은 유저 이탈이나 구독 수요 둔화보다는 **비용 집행의 일시적 집중에 따른 영향**이 더 큽니다. 가입자 순증(+410만 명)과 ARPU는 예상치에 부합했으나, 대작 콘텐츠 관련 **상각비가 해당 분기에 일시 집중**되면서 영업마진이 예상보다 **약 180bp 하락**했습니다.',
      section2Points: [
        {
          title: '비용 구조 세부 분석',
          content: '영업마진 하락폭 -180bp 중 콘텐츠 상각비 일시 반영 영향이 약 -150bp, 글로벌 마케팅비 집행이 -30bp를 차지했습니다.',
        },
        {
          title: '유저 지표',
          content: '유료 가입자 순증은 +410만 명으로 시장 컨센서스(+400만 명)를 소폭 상회해 수요 기반은 건재함을 확인했습니다.',
        },
        {
          title: '가이던스 하향 내역',
          content: '다음 분기 영업이익률 가이던스를 기존 28.0%에서 25.5%로 수정 발표하면서 단기 주가 조정 압력이 가중되었습니다.',
        },
        {
          title: '지속 가능성 평가',
          content: '일회성 상각비 부담이 해소되는 2분기 이후부터는 마진율 정상화가 기대되므로 장기 훼손보다는 단기 진통으로 해석됩니다.',
        },
      ],
      section3Metrics: [
        { label: 'EPS', value: '$4.12 (예상 대비 -6.4%)', highlight: true },
        { label: '가입자 순증', value: '+410만 명 (컨센서스 부합)' },
        { label: '영업마진 하락', value: '-180bp (상각비 -150bp)' },
        { label: '다음 분기 가이던스', value: '영업이익률 25.5%로 하향' },
      ],
      section4Source: '출처: Netflix Q2 Earnings Report & Conference Call Transcripts (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '컨콜 발언 요약 ↗',
        '세그먼트별 실적 ↗',
        '경쟁사와 비교 ↗',
      ],
      followUpAnswers: {
        '컨콜 발언 요약 ↗': {
          question: '컨콜 발언 요약 ↗',
          answerText: 'CFO Spencer Neumann은 **"대작 IP 라인업 전진 배치로 인한 단순 회계상 상각 타이밍 이슈"**라며 연간 영업이익률 목표(26%) 달성은 문제없다고 강조했습니다.',
          keyPoints: [
            'CFO: "일회성 콘텐츠 상각 집중에 따른 착시"',
            '연간 영업이익률 목표 26% 유지',
            '광고 요금제(Ad-tier) 매출 전년비 +150% 성장'
          ],
        },
        '세그먼트별 실적 ↗': {
          question: '세그먼트별 실적 ↗',
          answerText: '북미(UCAN) 지역 ARPU는 +5% 상승하며 견조했고, 남미(LATAM) 및 아시아태평양(APAC) 지역의 가입자 순증이 전체 성장을 견인했습니다.',
          keyPoints: [
            '북미 ARPU: $17.20 (+5.2%)',
            'APAC 가입자 순증: +180만 명 (최대)',
            '광고 요금제 가입 비중: 신규 유입의 45%'
          ],
        },
        '경쟁사와 비교 ↗': {
          question: '경쟁사와 비교 ↗',
          answerText: '디즈니플러스, 워너브라더스 등 경쟁사들이 여전히 스트리밍 적자에 허덕이는 반면, 넷플릭스는 20%+ 대의 잉여현금흐름(FCF) 마진을 유지하고 있어 압도적 1위 지위는 유지되고 있습니다.',
          keyPoints: [
            'NFLX FCF: $2.1B (흑자 유지)',
            'Disney+: 흑자 전환 초기 단계',
            '스트리밍 업계 점유율: 넷플릭스 8.2%로 1위'
          ],
        },
      },
    },
  },
  {
    id: 'evt-8',
    category: '공시',
    categoryLabel: '주요 공시',
    ticker: '005380',
    companyName: '현대차',
    logoSrc: companyLogos['현대차'],
    sentiment: 'BULLISH',
    tag: '자사주 소각',
    title: '1조 원 규모\n자사주 소각 결정',
    shortDescription: '시가총액의 약 2.1%에 달하는 대규모 자사주 소각을 발표했습니다.',
    metricsText: '소각 규모 1조 원 · 시총 대비 2.1% · 방식 이익소각 · 예정일 08.21',
    visualizationType: 'buyback_bar',
    visualizationData: {
      currentBuybackRatio: 2.1,
      avg5YrBuybackRatio: 0.9,
      amount: '1.0조 원',
      executionDate: '2026.08.21',
      method: '이익소각',
    },
    detail: {
      normalizedQuestion: '현대차가 시가총액의 약 2.1%에 해당하는 1조 원 규모의 자사주 소각을 결정했습니다. 이번 소각이 EPS와 주주환원, 기업가치에 영향을 미치는 경로를 과거 사례와 비교해 분석해줘.',
      section1Summary: '1조 원 규모의 자사주 이익소각 결정은 **유통주식수의 약 2.1%가 즉시 감소**하여 주당순이익(EPS)의 **기계적 +2.1% 상향 효과**를 가져옵니다. 최근 배당성향 상승과 결합된 강력한 주주환원 의지 신호로 해석할 수 있습니다.',
      section2Points: [
        {
          title: '경로 1: EPS 기계적 개선',
          content: '소각 완료 시 발행주식수가 감소하므로 실적 변동이 없더라도 주당 가치(EPS, BPS)가 자동으로 +2.1% 증대되는 직관적 효과가 발생합니다.',
        },
        {
          title: '경로 2: 주주환원 프리미엄',
          content: '최근 5년 평균 소각 비율(0.9%) 대비 2.3배에 달하는 대규모 소각으로, 코리아 디스카운트 해소 정책과 부합하는 대표 주주친화 기업으로 평가받게 됩니다.',
        },
        {
          title: '경로 3: 경영진 저평가 신호',
          content: '대규모 자사주 소각 결정 자체가 경영진이 현재 현대차 주가를 내부적 본질가치 대비 현저히 저평가되어 있다고 판단한다는 확실한 시장 신호입니다.',
        },
        {
          title: '과거 사례 통계',
          content: '최근 5년간 코스피 대형주의 1조 원 이상 자사주 소각 공시 12건 분석 결과, 공시 후 1개월간 평균 +2.6%p의 초과 수익률이 관측되었습니다.',
        },
      ],
      section3Metrics: [
        { label: '소각 규모', value: '1.0조 원', highlight: true },
        { label: '시총 대비 비중', value: '2.1%' },
        { label: '소각 방식', value: '이익소각' },
        { label: '소각 예정일', value: '2026.08.21' },
      ],
      section4Source: '출처: 금융감독원 전자공시시스템(DART) 주요사항보고서 · KRX 주주환원 통계 (2026-08-07 기준)\n본 분석은 정보 제공 목적이며 투자 권유가 아닙니다.',
      suggestedQuestions: [
        '과거 12건 상세히 ↗',
        '총환원율 추이 ↗',
        '동종업계 환원 비교 ↗',
      ],
      followUpAnswers: {
        '과거 12건 상세히 ↗': {
          question: '과거 12건 상세히 ↗',
          answerText: '대형주 자사주 소각 12건 중 **10건에서 1개월 내 상승세**를 보였습니다. 대표적으로 2024년 2월 메리츠금융지주(+8.4%), 2023년 4월 KB금융(+5.2%)이 강한 주가 상승을 이끌었습니다.',
          keyPoints: [
            '상승 확률: 83.3% (12건 중 10건 상승)',
            '공시 당일 평균 등락률: +3.8%',
            '1개월 평균 초과수익률: +2.6%p'
          ],
        },
        '총환원율 추이 ↗': {
          question: '총환원율 추이 ↗',
          answerText: '이번 1조 원 소각과 연간 배당금(약 3.2조 원)을 합산한 2026년 총주주환원율은 **당기순이익 대비 약 35%**로 글로벌 완성차 수준(TOYOTA 33%)을 상회하게 됩니다.',
          keyPoints: [
            '2026 총주주환원율: 약 35% (역대 최고)',
            '배당수익률 예상: 약 5.4%',
            '글로벌 완성차 평균(28%) 크게 상회'
          ],
        },
        '동종업계 환원 비교 ↗': {
          question: '동종업계 환원 비교 ↗',
          answerText: '기아는 연초 5,000억 원 소각을 진행했으나, 이번 현대차의 1조 원 소각 결정으로 현대차그룹 전체가 주주환원 정책 부문에서 시장 리더십을 공고히 다지게 되었습니다.',
          keyPoints: [
            '현대차: 1.0조 원 소각 (시총 2.1%)',
            '기아: 0.5조 원 소각 (시총 1.2%)',
            '도요타: 자사주 매입 1.2조 엔 진행 중'
          ],
        },
      },
    },
  },
];
