import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, MoreVertical } from 'lucide-react';
import { USER_PROFILE } from '../config/learningData';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import AiOrb from './AiOrb';
import PromptComposer from './PromptComposer';
import '../style/TutorPanel.css';

export default function TutorPanel({
  elevated = false,
  onBack,
  onPromptSubmit,
  onEnterSubmit,
  hideOptions = false,
}) {
  const {
    navigateScreen,
    setEnvModalOpen,
    selectedAiModel,
    updateSelectedAiModel,
    resetConversation,
  } = useAppState();
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleOutsidePointerDown = (event) => {
      const target = event.target;
      if (target instanceof Node && !menuRef.current?.contains(target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown);
  }, [menuOpen]);

  return (
    <section
      className={`phone-screen-card tutor-panel ${elevated ? 'phone-screen-card--elevated' : ''}`}
      aria-label={t('Tutor AI MediTalk')}
    >
      <div className="phone-screen-body tutor-body">
        {/* Top Screen Bar */}
        <header className="screen-top-bar">
          <button
            type="button"
            className="screen-circle-btn"
            onClick={onBack || (() => navigateScreen('home'))}
            aria-label={t('Kembali ke dasbor')}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <h2 className="screen-title">{t('MediTalk AI')}</h2>

          {!hideOptions && (
            <div className="screen-more-wrap" ref={menuRef}>
              <button
                type="button"
                className="screen-circle-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={t('Opsi tutor')}
                aria-expanded={menuOpen}
              >
                <MoreVertical size={17} aria-hidden="true" />
              </button>

              {menuOpen && (
                <div className="screen-dropdown-menu" role="menu">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      if (window.confirm(t('Mulai percakapan baru? Pesan saat ini akan dihapus.'))) {
                        resetConversation({ notify: true });
                      }
                    }}
                  >
                    {t('Mulai percakapan baru')}
                  </button>
                </div>
              )}
            </div>

          )}
        </header>

        {/* Central AI Orb + Greeting */}
        <div className="tutor-orb-stage">
          <AiOrb size={125} />

          <div className="tutor-greeting-block">
            <p className="tutor-hello">{t('Halo, ')}</p>
            <h3 className="tutor-headline">{t('Ada yang bisa saya bantu?')}</h3>
          </div>
        </div>

        {/* Bottom Credit + Prompt Input */}
        <PromptComposer
          placeholder={t('Tanya apa saja ...')}
          focusChatOnMobile
          mode="tutor"
          onSubmit={onPromptSubmit}
          onEnterSubmit={onEnterSubmit}
          fixed={Boolean(onPromptSubmit)}
          hideCredits={Boolean(onPromptSubmit)}
        />
      </div>
    </section>
  );
}
