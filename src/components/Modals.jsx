import { useEffect } from 'react';
import { CheckCircle2, KeyRound, Sparkles, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import { aiConfig, isAiConfigured } from '../lib/aiClient';
import '../style/Modals.css';

export default function Modals({ onOpenAiConversation }) {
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
  const { t } = useLanguage();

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
      {/* Modal Latihan Cepat */}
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
                <span className="modal-eyebrow">{t(activePracticeModal.duration)}</span>
                <h3 id="practice-modal-title">{t(activePracticeModal.title)}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActivePracticeModal(null)}
                aria-label={t('Tutup jendela latihan')}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-desc">{t(activePracticeModal.promptHint)}</p>

            <div className="modal-progress-box">
              <span>{t('Kemajuan Materi')}</span>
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
                <span>{t('Tandai Selesai (+5%)')}</span>
              </button>
              <button
                type="button"
                className="modal-btn-primary"
                onClick={() => {
                  const prompt = t(activePracticeModal.samplePrompt);
                  setActivePracticeModal(null);
                  onOpenAiConversation?.();
                  sendMessage(prompt, {
                    focusChatOnMobile: true,
                    mode: 'chat',
                  });
                }}
              >
                <Sparkles size={16} aria-hidden="true" />
                <span>{t('Diskusikan dengan MediTalk')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Penambahan Kredit */}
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
                <span className="modal-eyebrow">{t('Paket Pratinjau UI')}</span>
                <h3 id="upgrade-modal-title">{t('Tambah Kredit Belajar')}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setUpgradeOpen(false)}
                aria-label={t('Tutup jendela kredit')}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-desc">
              {t('Tambahkan kredit pratinjau untuk mencoba percakapan lebih panjang dengan Tutor AI MediTalk dan Obrolan Cerdas.')}
            </p>

            <div className="upgrade-packs">
              <button
                type="button"
                className="upgrade-pack-btn"
                onClick={() => addCredits(300)}
              >
                <strong>{t('+300 kredit')}</strong>
                <span>{t('Paket Latihan Standar')}</span>
              </button>
              <button
                type="button"
                className="upgrade-pack-btn is-highlighted"
                onClick={() => addCredits(1000)}
              >
                <strong>{t('+1.000 kredit')}</strong>
                <span>{t('Pratinjau Kelancaran Tanpa Batas')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfigurasi API AI (.env) */}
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
                <h3 id="env-modal-title">{t('Konfigurasi API AI (.env)')}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setEnvModalOpen(false)}
                aria-label={t('Tutup jendela konfigurasi')}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-desc">
              {t('Saat ini proyek berjalan dalam')} <strong>{t('mode tampilan saja')}</strong>.{' '}
              {t('Untuk menghubungkan model AI, tambahkan kunci API ke file')} <code>.env</code>{' '}
              {t('di folder utama proyek.')}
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
                  {t(isAiConfigured ? 'Sudah diatur (disembunyikan)' : 'Kosong (pratinjau UI)')}
                </code>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn-primary"
                onClick={() => setEnvModalOpen(false)}
              >
                {t('Mengerti')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
