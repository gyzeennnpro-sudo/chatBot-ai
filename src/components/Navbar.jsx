import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { KeyRound, LayoutGrid, Moon, Sparkles, Sun } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { useTheme } from '../context/ThemeContext';
import { isAiConfigured } from '../lib/aiClient';
import AiOrb from './AiOrb';
import '../style/Navbar.css';

const DESKTOP_TABS = [
  { id: 'workspace', label: 'All Screens' },
  { id: 'home', label: 'Dashboard' },
  { id: 'tutor', label: 'Kane AI Tutor' },
  { id: 'chat', label: 'Smart Chat' },
  { id: 'lessons', label: 'Lessons' },
];

export default function Navbar() {
  const { desktopView, openFocusedView, credits, setUpgradeOpen, setEnvModalOpen } = useAppState();
  const { theme, toggleTheme } = useTheme();
  const navRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const pill = navRef.current?.querySelector('.top-nav-item.is-active .top-nav-pill');
    if (!pill) return undefined;

    const tween = gsap.fromTo(
      pill,
      { autoAlpha: 0.4, scale: 0.88 },
      { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.7)' },
    );

    return () => {
      tween.kill();
    };
  }, [desktopView]);

  return (
    <header className="top-nav-shell" ref={navRef}>
      <div className="top-nav-bar">
        <button
          type="button"
          className="top-nav-brand"
          onClick={() => openFocusedView('workspace')}
          aria-label="Reset to All Screens Workspace"
        >
          <AiOrb size={30} />
          <span className="top-nav-brand-text">
            <strong>Kane</strong> AI Tutor
          </span>
        </button>

        <nav className="top-nav-links" aria-label="Workspace Views">
          {DESKTOP_TABS.map((tab) => {
            const isActive = desktopView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`top-nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => openFocusedView(tab.id)}
              >
                {tab.id === 'workspace' && <LayoutGrid size={15} aria-hidden="true" />}
                <span>{tab.label}</span>
                {isActive && <span className="top-nav-pill" aria-hidden="true" />}
              </button>
            );
          })}
        </nav>

        <div className="top-nav-actions">
          <button
            type="button"
            className={`env-status-btn ${isAiConfigured ? 'is-configured' : ''}`}
            onClick={() => setEnvModalOpen(true)}
            title="AI API Configuration (.env)"
          >
            <KeyRound size={14} aria-hidden="true" />
            <span>{isAiConfigured ? 'AI Key Ready' : '.env Preview'}</span>
          </button>

          <button
            type="button"
            className="credits-chip-btn"
            onClick={() => setUpgradeOpen(true)}
            title="Manage Learning Credits"
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>{credits} Credits</span>
          </button>

          <button
            type="button"
            className="theme-icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
