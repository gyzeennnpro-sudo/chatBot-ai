import { useState } from 'react';
import { ChevronLeft, MoreVertical } from 'lucide-react';
import { USER_PROFILE } from '../config/learningData';
import { useAppState } from '../context/AppStateContext';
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
    orbListening,
    setOrbListening,
    navigateScreen,
    setEnvModalOpen,
    showToast,
    selectedAiModel,
    updateSelectedAiModel,
  } = useAppState();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleOrbClick = () => {
    const next = !orbListening;
    setOrbListening(next);
    showToast(
      next
        ? 'Kane AI Orb listening... tap again or type below'
        : 'Voice standby paused',
    );
  };

  return (
    <section
      className={`phone-screen-card tutor-panel ${elevated ? 'phone-screen-card--elevated' : ''}`}
      aria-label="Kane AI Tutor"
    >
      <div className="phone-screen-body tutor-body">
        {/* Top Screen Bar */}
        <header className="screen-top-bar">
          <button
            type="button"
            className="screen-circle-btn"
            onClick={onBack || (() => navigateScreen('home'))}
            aria-label="Back to Dashboard"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <h2 className="screen-title">Kane AI Tutor</h2>

          {!hideOptions && (
            <div className="screen-more-wrap">
            <button
              type="button"
              className="screen-circle-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Tutor options"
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
                    navigateScreen('chat');
                  }}
                >
                  Open Smart Chat
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setEnvModalOpen(true);
                  }}
                >
                  API Key (.env) Status
                </button>
              </div>
            )}
            </div>

          )}
        </header>

        {/* Central Interactive AI Orb + Greeting */}
        <div className="tutor-orb-stage">
          <AiOrb
            size={150}
            interactive
            listening={orbListening}
            onClick={handleOrbClick}
            ariaLabel="Toggle Kane AI voice tutor"
          />

          <div className="tutor-greeting-block">
            <p className="tutor-hello">
              {orbListening ? 'Listening to you, ' : 'Hello, '}
              {USER_PROFILE.firstName}
            </p>
            <h3 className="tutor-headline">
              {orbListening ? 'Speak naturally anytime' : 'How Can i help you?'}
            </h3>
          </div>
        </div>

        {/* Bottom Credit + Prompt Input */}
        <PromptComposer
          placeholder="Ask anything about your learning..."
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
