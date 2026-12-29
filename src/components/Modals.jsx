import { useEffect } from 'react';
import { CheckCircle2, KeyRound, Sparkles, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { aiConfig, isAiConfigured } from '../lib/aiClient';
import '../style/Modals.css';

export default function Modals() {
  const {
    upgradeOpen,
    setUpgradeOpen,
    addCredits,
    activePracticeModal,
    setActivePracticeModal,
    boostPracticeSkill,
    sendMessage,
    envModalOpen,
    setEnvModalOpen,
  } = useAppState();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setUpgradeOpen(false);
        setActivePracticeModal(null);
        setEnvModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setActivePracticeModal, setEnvModalOpen, setUpgradeOpen]);

  return (
    <>
      {/* Quick Practice Interactive Modal */}
      {activePracticeModal && (
        <div
          className="modal-backdrop"
          onClick={() => setActivePracticeModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="practice-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="modal-eyebrow">{activePracticeModal.duration}</span>
                <h3 id="practice-modal-title">{activePracticeModal.title} Practice</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActivePracticeModal(null)}
                aria-label="Close practice modal"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-desc">{activePracticeModal.promptHint}</p>

            <div className="modal-progress-box">
              <span>Current Mastery</span>
              <strong>{activePracticeModal.progress}%</strong>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn-secondary"
                onClick={() => {
                  boostPracticeSkill(activePracticeModal.id);
                  setActivePracticeModal(null);
                }}
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Complete Quick Drill (+5%)</span>
              </button>
              <button
                type="button"
                className="modal-btn-primary"
                onClick={() => {
                  const prompt = activePracticeModal.samplePrompt;
                  setActivePracticeModal(null);
                  sendMessage(prompt, {
                    focusChatOnMobile: true,
                    mode: activePracticeModal.id,
                  });
                }}
              >
                <Sparkles size={16} aria-hidden="true" />
                <span>Practice with Kane AI</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Credits Modal */}
      {upgradeOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setUpgradeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upgrade-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="modal-eyebrow">UI Preview Plan</span>
                <h3 id="upgrade-modal-title">Add Learning Credits</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setUpgradeOpen(false)}
                aria-label="Close upgrade modal"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-desc">
              Top up preview credits to test extended conversations with Kane AI Tutor and Smart Chat.
            </p>

            <div className="upgrade-packs">
              <button
                type="button"
                className="upgrade-pack-btn"
                onClick={() => addCredits(300)}
              >
                <strong>+300 Credits</strong>
                <span>Standard Practice Pack</span>
              </button>
              <button
                type="button"
                className="upgrade-pack-btn is-highlighted"
                onClick={() => addCredits(1000)}
              >
                <strong>+1,000 Credits</strong>
                <span>Unlimited Preview Fluency</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* .env AI API Configuration Modal */}
      {envModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setEnvModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="env-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div className="modal-title-icon">
                <KeyRound size={18} color="#7c5dfa" aria-hidden="true" />
                <h3 id="env-modal-title">AI API Environment (.env)</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setEnvModalOpen(false)}
                aria-label="Close environment modal"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-desc">
              This project is currently running in <strong>UI-only mode</strong>. When ready to connect a live AI model, add your key inside <code>.env</code> at the project root.
            </p>

            <div className="env-status-list">
              <div className="env-row">
                <span>VITE_AI_PROVIDER</span>
                <code>{aiConfig.provider}</code>
              </div>
              <div className="env-row">
                <span>VITE_AI_MODEL</span>
                <code>{aiConfig.model}</code>
              </div>
              <div className="env-row">
                <span>VITE_AI_API_KEY</span>
                <code className={isAiConfigured ? 'is-ok' : 'is-empty'}>
                  {isAiConfigured ? 'Configured (hidden)' : 'Empty (UI Preview)'}
                </code>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn-primary"
                onClick={() => setEnvModalOpen(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
