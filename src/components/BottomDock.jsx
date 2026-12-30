import { BookOpen, Home, MessageCircle, Sparkles, User } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import '../style/BottomDock.css';

const DOCK_ITEMS = [
  { id: 'home', label: 'Beranda', Icon: Home },
  { id: 'chat', label: 'Obrolan', Icon: MessageCircle },
  { id: 'lessons', label: 'Materi', Icon: BookOpen },
  { id: 'profile', label: 'Profil', Icon: User },
];

export default function BottomDock() {
  const { activeMobileTab, desktopView, navigateScreen } = useAppState();
  const { t } = useLanguage();
  const currentTab = desktopView === 'workspace' ? activeMobileTab : desktopView;

  return (
    <div className="bottom-dock-wrapper">
      <nav className="bottom-dock-pill" aria-label={t('Navigasi seluler')}>
        {DOCK_ITEMS.map(({ id, label, Icon }) => {
          const isActive = currentTab === id;
          return (
            <button
              key={id}
              type="button"
              className={`bottom-dock-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => navigateScreen(id)}
              aria-label={t(label)}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={19} strokeWidth={2.1} aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        className={`bottom-dock-ai-fab ${currentTab === 'tutor' ? 'is-active' : ''}`}
        onClick={() => navigateScreen('tutor')}
        aria-label={t('Buka Tutor AI MediTalk')}
        title={t('Tutor AI MediTalk')}
      >
        <Sparkles size={22} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </div>
  );
}
