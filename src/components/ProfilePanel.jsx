import { ChevronLeft, Flame, KeyRound, Sparkles, Trophy } from 'lucide-react';
import { USER_PROFILE } from '../config/learningData';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import { aiConfig, isAiConfigured } from '../lib/aiClient';
import UserAvatar from './UserAvatar';
import '../style/SecondaryPanels.css';

export default function ProfilePanel() {
  const { dailyGoal, credits, navigateScreen, setUpgradeOpen, setEnvModalOpen } = useAppState();
  const { t } = useLanguage();

  return (
    <section className="phone-screen-card secondary-panel" aria-label={t('Profil')}>
      <div className="phone-screen-body">
        <header className="screen-top-bar">
          <button
            type="button"
            className="screen-circle-btn"
            onClick={() => navigateScreen('home')}
            aria-label={t('Kembali ke dasbor')}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <h2 className="screen-title">{t('Profil')}</h2>
          <span style={{ width: 38 }} aria-hidden="true" />
        </header>

        <div className="profile-hero-card gsap-card-stagger">
          <UserAvatar size={68} />
          <h3>{t(USER_PROFILE.name)}</h3>
          <span className="profile-level-badge">{t(USER_PROFILE.level)}</span>
        </div>

        <div className="profile-stats-grid">
          <div className="profile-stat-card gsap-card-stagger">
            <Flame size={18} color="#f59e0b" aria-hidden="true" />
            <strong>{USER_PROFILE.streakDays} {t('hari')}</strong>
            <span>{t('Hari belajar berturut-turut')}</span>
          </div>
          <div className="profile-stat-card gsap-card-stagger">
            <Trophy size={18} color="#7c5dfa" aria-hidden="true" />
            <strong>
              {dailyGoal.completedMinutes}/{dailyGoal.targetMinutes}m
            </strong>
            <span>{t('Target hari ini')}</span>
          </div>
          <div className="profile-stat-card gsap-card-stagger">
            <Sparkles size={18} color="#46b96d" aria-hidden="true" />
            <strong>{credits}</strong>
            <span>{t('Kredit')}</span>
          </div>
        </div>

        <div className="profile-settings-card gsap-card-stagger">
          <div className="profile-setting-row">
            <div>
              <strong>{t('Koneksi API AI (.env)')}</strong>
              <p>
                {t('Penyedia:')} {aiConfig.provider} •{' '}
                {t(isAiConfigured ? 'Kunci API sudah diatur' : 'Mode pratinjau UI')}
              </p>
            </div>
            <button
              type="button"
              className="lesson-secondary-btn"
              onClick={() => setEnvModalOpen(true)}
            >
              <KeyRound size={14} aria-hidden="true" />
              <span>{t('Lihat')}</span>
            </button>
          </div>

          <div className="profile-setting-row">
            <div>
              <strong>{t('Kredit tutor')}</strong>
              <p>
                {t('{count} kredit tersisa untuk sesi suara dan obrolan', { count: credits })}
              </p>
            </div>
            <button
              type="button"
              className="lesson-primary-btn"
              onClick={() => setUpgradeOpen(true)}
            >
              <span>{t('Tingkatkan')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
