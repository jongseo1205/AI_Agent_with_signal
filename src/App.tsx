import React, { useState, useMemo } from 'react';
import { MarketEvent, Category, MainTab } from './types';
import { mockEvents } from './data/mockEvents';
import { MTSHeader } from './components/MTSHeader';
import { EventCard } from './components/EventCard';
import { AgentView } from './components/AgentView';
import { BottomNavigation } from './components/BottomNavigation';
import { ConsentModal, getStoredConsent, saveConsent } from './components/ConsentModal';
import { Sparkles, ArrowRight } from 'lucide-react';

export function App() {
  const [selectedTab, setSelectedTab] = useState<MainTab>('시그널');
  const [prevTab, setPrevTab] = useState<MainTab>('브리프');
  const [selectedCategory, setSelectedCategory] = useState<Category>('전체');
  const [activeEvent, setActiveEvent] = useState<MarketEvent | null>(null);

  // Consent state management
  const [consentAccepted, setConsentAccepted] = useState<boolean>(() => {
    return getStoredConsent() !== null;
  });

  const [showConsentModal, setShowConsentModal] = useState<boolean>(() => {
    return getStoredConsent() === null && selectedTab === '시그널';
  });

  // Filter events based on selected category
  const filteredEvents = useMemo(() => {
    if (selectedCategory === '전체') {
      return mockEvents;
    }
    return mockEvents.filter((evt) => evt.category === selectedCategory);
  }, [selectedCategory]);

  // Handle Tab Switch with Consent Gate Interceptor
  const handleSelectTab = (tab: MainTab) => {
    if (tab === '시그널') {
      if (!consentAccepted) {
        setShowConsentModal(true);
      } else {
        setSelectedTab('시그널');
        setActiveEvent(null);
      }
    } else {
      setPrevTab(selectedTab === '시그널' ? prevTab : selectedTab);
      setSelectedTab(tab);
      setActiveEvent(null);
      setShowConsentModal(false);
    }
  };

  // Handle Consent Agreement
  const handleAgreeConsent = () => {
    saveConsent();
    setConsentAccepted(true);
    setShowConsentModal(false);
    setSelectedTab('시그널');
  };

  // Handle Consent Decline (Fall back to previous tab)
  const handleDeclineConsent = () => {
    setShowConsentModal(false);
    setSelectedTab(prevTab);
    setActiveEvent(null);
  };

  // Guard for opening an event card
  const handleSelectEvent = (event: MarketEvent) => {
    if (!consentAccepted) {
      setShowConsentModal(true);
      return;
    }
    setActiveEvent(event);
  };

  return (
    <div className="min-h-screen bg-slate-200/80 flex justify-center items-center sm:py-6 font-sans antialiased text-slate-900">
      {/* Smartphone Viewport Container (390-420px mobile frame) */}
      <div className="w-full max-w-[420px] h-screen sm:h-[840px] bg-white sm:rounded-[36px] border-0 sm:border-[8px] sm:border-slate-800 shadow-2xl flex flex-col relative overflow-hidden">
        
        {/* Dynamic M-STOCK Top Header */}
        <MTSHeader
          viewMode={activeEvent ? 'agent' : 'feed'}
          onBack={() => setActiveEvent(null)}
          selectedTab={selectedTab}
          onSelectTab={handleSelectTab}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          activeStockName={activeEvent?.companyName}
          activeTicker={activeEvent?.ticker}
        />

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden relative bg-white">
          {activeEvent && consentAccepted ? (
            /* Screen 2: Individual Event AI Agent Q&A Report View */
            <AgentView
              event={activeEvent}
              onBack={() => setActiveEvent(null)}
            />
          ) : selectedTab === '시그널' && consentAccepted ? (
            /* Screen 1: Investment Intelligence Event Feed (M-STOCK Compact Signal Blocks Feed) */
            <div className="h-full overflow-y-auto bg-white divide-y divide-[#ECEDEF] scrollbar-none pb-16">
              {filteredEvents.length > 0 ? (
                filteredEvents.map((event, index) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    index={index}
                    onSelectEvent={handleSelectEvent}
                  />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center p-6 text-slate-400 bg-white rounded-xl border border-slate-200">
                  <p className="text-sm font-bold">선택한 카테고리의 시그널이 없습니다.</p>
                  <button
                    onClick={() => setSelectedCategory('전체')}
                    className="mt-3 text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200"
                  >
                    전체 보기로 돌아가기
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Other M-STOCK Tabs Placeholder (e.g. 브리프, 뉴스, 리서치, 투자이야기) */
            <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-white">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1">
                {selectedTab} 메뉴
              </h3>
              <p className="text-xs text-slate-500 mb-5 max-w-[240px] leading-relaxed">
                M-STOCK 투자NOW의 신규 AI 서비스는 <br />
                <span className="font-extrabold text-slate-800">[시그널]</span> 탭에서 확인하실 수 있습니다.
              </p>
              <button
                onClick={() => handleSelectTab('시그널')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors shadow-xs"
              >
                <span>AI 시그널 바로가기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Fixed Mobile M-STOCK Bottom Navigation */}
        <BottomNavigation />

        {/* Mandatory First-Time AI Signal Usage Notice & Consent Modal */}
        <ConsentModal
          isOpen={showConsentModal}
          onAgree={handleAgreeConsent}
          onDecline={handleDeclineConsent}
        />
      </div>
    </div>
  );
}

export default App;
