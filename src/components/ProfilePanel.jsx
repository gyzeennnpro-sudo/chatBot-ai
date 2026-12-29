import { ChevronLeft, Flame, KeyRound, Sparkles, Trophy } from 'lucide-react';
import { USER_PROFILE } from '../config/learningData';
import { useAppState } from '../context/AppStateContext';
import { aiConfig, isAiConfigured } from '../lib/aiClient';
import UserAvatar from './UserAvatar';
import '../style/SecondaryPanels.css';

export default function ProfilePanel() {
  const { dailyGoal, credits, navigateScreen, setUpgradeOpen, setEnvModalOpen } = useAppState();

  return (
    <section className="phone-screen-card secondary-panel" aria-label="Profile">
      <div className="phone-screen-body">
        <header className="screen-top-bar">
          <button
            type="button"
            className="screen-circle-btn"
            onClick={() => navigateScreen('home')}
            aria-label="Back to Dashboard"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <h2 className="screen-title">Profile</h2>
          <span style={{ width: 38 }} aria-hidden="true" />
        </header>

        <div className="profile-hero-card gsap-card-stagger">
          <UserAvatar size={68} />
          <h3>{USER_PROFILE.name}</h3>
          <span className="profile-level-badge">{USER_PROFILE.level}</span>
        </div>

        <div className="profile-stats-grid">
          <div className="profile-stat-card gsap-card-stagger">
            <Flame size={18} color="#f59e0b" aria-hidden="true" />
            <strong>{USER_PROFILE.streakDays} Days</strong>
            <span>Study Streak</span>
          </div>
          <div className="profile-stat-card gsap-card-stagger">
            <Trophy size={18} color="#7c5dfa" aria-hidden="true" />
            <strong>
              {dailyGoal.completedMinutes}/{dailyGoal.targetMinutes}m
            </strong>
            <span>Today&apos;s Goal</span>
          </div>
          <div className="profile-stat-card gsap-card-stagger">
            <Sparkles size={18} color="#46b96d" aria-hidden="true" />
            <strong>{credits}</strong>
            <span>Credits</span>
          </div>
        </div>

        <div className="profile-settings-card gsap-card-stagger">
          <div className="profile-setting-row">
            <div>
              <strong>AI API Connection (.env)</strong>
              <p>
                Provider: {aiConfig.provider} •{' '}
                {isAiConfigured ? 'API Key Configured' : 'UI Preview Mode'}
              </p>
            </div>
            <button
              type="button"
              className="lesson-secondary-btn"
              onClick={() => setEnvModalOpen(true)}
            >
              <KeyRound size={14} aria-hidden="true" />
              <span>Inspect</span>
            </button>
          </div>

          <div className="profile-setting-row">
            <div>
              <strong>Tutor Credits</strong>
              <p>{credits} remaining for voice and chat sessions</p>
            </div>
            <button
              type="button"
              className="lesson-primary-btn"
              onClick={() => setUpgradeOpen(true)}
            >
              <span>Upgrade</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
