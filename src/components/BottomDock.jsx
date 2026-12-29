import { BookOpen, Home, MessageCircle, Sparkles, User } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import '../style/BottomDock.css';

const DOCK_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'chat', label: 'Chat', Icon: MessageCircle },
  { id: 'lessons', label: 'Lessons', Icon: BookOpen },
  { id: 'profile', label: 'Profile', Icon: User },
];

export default function BottomDock() {
  const { activeMobileTab, desktopView, navigateScreen } = useAppState();
  const currentTab = desktopView === 'workspace' ? activeMobileTab : desktopView;

  return (
    <div className="bottom-dock-wrapper">
      <nav className="bottom-dock-pill" aria-label="Mobile Navigation">
        {DOCK_ITEMS.map(({ id, label, Icon }) => {
          const isActive = currentTab === id;
          return (
            <button
              key={id}
              type="button"
              className={`bottom-dock-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => navigateScreen(id)}
              aria-label={label}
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
        aria-label="Open Kane AI Tutor"
        title="Kane AI Tutor"
      >
        <Sparkles size={22} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </div>
  );
}
