import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { KeyRound, LayoutGrid, Moon, Sparkles, Sun } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { isAiConfigured } from '../lib/aiClient';
import AiOrb from './AiOrb';
import '../style/Navbar.css';

const DESKTOP_TABS = [
  { id: 'workspace', label: 'Semua Tampilan' },
  { id: 'home', label: 'Dasbor' },
  { id: 'tutor', label: 'Tutor AI MediTalk' },
  { id: 'chat', label: 'Obrolan Cerdas' },
  { id: 'lessons', label: 'Materi' },
];

export default function Navbar() {
  const { desktopView, openFocusedView, credits, setUpgradeOpen, setEnvModalOpen } = useAppState();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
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
          aria-label={t('Kembali ke semua tampilan')}
        >
          <AiOrb size={30} />
          <span className="top-nav-brand-text">
            <strong>MediTalk</strong> {t('Tutor AI')}
          </span>
        </button>

        <nav className="top-nav-links" aria-label={t('Pilihan tampilan')}>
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
                <span>{t(tab.label)}</span>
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
            title={t('Konfigurasi API AI (.env)')}
          >
            <KeyRound size={14} aria-hidden="true" />
            <span>{t(isAiConfigured ? 'Kunci API siap' : 'Pratinjau .env')}</span>
          </button>

          <button
            type="button"
            className="credits-chip-btn"
            onClick={() => setUpgradeOpen(true)}
            title={t('Kelola kredit belajar')}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>{t('{count} kredit', { count: credits })}</span>
          </button>

          <button
            type="button"
            className="theme-icon-btn"
            onClick={toggleTheme}
            aria-label={t(theme === 'light' ? 'Beralih ke mode gelap' : 'Beralih ke mode terang')}
            title={t(theme === 'light' ? 'Mode gelap' : 'Mode terang')}
          >
            {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
