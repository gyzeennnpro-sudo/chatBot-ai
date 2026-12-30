import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import DashboardPanel from '../components/DashboardPanel';
import Modals from '../components/Modals';
import SmartChatPanel from '../components/SmartChatPanel';
import TutorPanel from '../components/TutorPanel';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import useTutorAnimations from '../hooks/useTutorAnimations';

export default function Home() {
  const { toast, resetConversation } = useAppState();
  const { t } = useLanguage();
  const stageRef = useRef(null);
  const [page, setPage] = useState(() =>
    window.location.hash === '#ai' ? 'chatbot' : 'landing',
  );
  useTutorAnimations(stageRef, page);

  useEffect(() => {
    if (window.location.hash === '#ai' && !window.history.state?.kaneAi) {
      window.history.replaceState({ kaneAi: true }, '', '#ai');
    }
    const handlePopState = (event) => {
      setPage(event.state?.kaneAi ? 'chatbot' : 'landing');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openAiPage = () => {
    window.history.pushState({ kaneAi: true }, '', '#ai');
    setPage('chatbot');
  };

  const openAiConversation = () => {
    window.history.pushState({ kaneAi: true }, '', '#ai');
    setPage('conversation');
  };

  const closeAiPage = () => {
    if (window.history.state?.kaneAi) {
      window.history.back();
      return;
    }
    setPage('landing');
  };

  const startConversation = () => {
    resetConversation();
    setPage('conversation');
  };

  if (page === 'chatbot' || page === 'conversation') {
    return (
      <div className="app-shell chatbot-page">
        <main className="chatbot-page-main" ref={stageRef}>
          {page === 'conversation' ? (
            <SmartChatPanel onBack={closeAiPage} />
          ) : (
            <TutorPanel
              onBack={closeAiPage}
              onPromptSubmit={startConversation}
              onEnterSubmit={startConversation}
              hideOptions={false}
            />
          )}
        </main>
        <Modals onOpenAiConversation={openAiConversation} />
        {toast && (
          <div className="app-toast" role="status" aria-live="polite">
            {toast.message}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="app-shell">
        <main className="workspace-stage section-page" ref={stageRef}>
          <section className="landing-section" aria-label={t('Bagian dasbor')}>
            <DashboardPanel />
          </section>
        </main>

        <Modals onOpenAiConversation={openAiConversation} />

        {toast && (
          <div className="app-toast" role="status" aria-live="polite">
            {toast.message}
          </div>
        )}
      </div>
      <button
        type="button"
        className="chatbot-fab"
        onClick={openAiPage}
        aria-label={t('Buka halaman obrolan')}
        title={t('Buka obrolan')}
      >
        <Sparkles size={22} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </>
  );
}
