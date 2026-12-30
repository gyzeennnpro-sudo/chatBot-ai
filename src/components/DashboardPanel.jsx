import { useState } from 'react';
import {
  Activity,
  Apple,
  ArrowRight,
  ArrowUpRight,
  Brain,
  HeartPulse,
  Moon,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { USER_PROFILE } from '../config/learningData';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import nutritionCourseArt from '../assets/course-nutrition.svg';
import mentalHealthCourseArt from '../assets/course-mental-health.svg';
import physicalActivityCourseArt from '../assets/course-physical-activity.svg';
import CircularProgress from './CircularProgress';
import RobotMascot from './RobotMascot';
import UserAvatar from './UserAvatar';
import { applyTheme, ThemeToggle } from './ThemeToggle';
import '../style/DashboardPanel.css';

const HEALTH_ICON_MAP = {
  speaking: Apple,
  listening: Brain,
  reading: Activity,
  writing: Moon,
  vocabulary: Sparkles,
  grammar: ShieldCheck,
};

const HEALTH_TOPICS = [
  {
    id: 'speaking',
    title: 'Gizi Seimbang',
    duration: '5-10 menit',
    promptHint: 'Pelajari prinsip dasar gizi seimbang, variasi makanan, dan hidrasi. Materi ini untuk edukasi umum, bukan saran diet personal.',
    samplePrompt: 'Jelaskan prinsip dasar gizi seimbang dan hidrasi untuk edukasi umum. Hindari saran diet individual dan sarankan konsultasi tenaga kesehatan untuk kebutuhan khusus.',
  },
  {
    id: 'listening',
    title: 'Kesehatan Mental',
    duration: '5-10 menit',
    promptHint: 'Kenali kebiasaan umum yang mendukung kesejahteraan mental dan kapan perlu mencari bantuan profesional.',
    samplePrompt: 'Jelaskan kebiasaan umum yang mendukung kesehatan mental dan kapan seseorang sebaiknya mencari bantuan profesional. Jangan mendiagnosis.',
  },
  {
    id: 'reading',
    title: 'Aktivitas Fisik',
    duration: '5-10 menit',
    promptHint: 'Kenali manfaat aktivitas fisik dan cara membangun kebiasaan bergerak secara bertahap.',
    samplePrompt: 'Jelaskan manfaat umum aktivitas fisik dan cara memulai kebiasaan bergerak secara bertahap dan aman.',
  },
  {
    id: 'writing',
    title: 'Tidur Berkualitas',
    duration: '5-10 menit',
    promptHint: 'Pelajari kebiasaan tidur sehat dan faktor yang membantu menjaga kualitas istirahat.',
    samplePrompt: 'Berikan edukasi umum tentang kebiasaan tidur sehat dan kapan masalah tidur sebaiknya dikonsultasikan ke tenaga kesehatan.',
  },
  {
    id: 'vocabulary',
    title: 'Kebersihan Diri',
    duration: '5-10 menit',
    promptHint: 'Pahami kebiasaan kebersihan sehari-hari yang membantu menjaga kesehatan.',
    samplePrompt: 'Jelaskan kebiasaan kebersihan diri sehari-hari yang membantu menjaga kesehatan secara umum.',
  },
  {
    id: 'grammar',
    title: 'Pencegahan Penyakit',
    duration: '5-10 menit',
    promptHint: 'Pelajari langkah pencegahan umum seperti kebersihan, vaksinasi sesuai anjuran, dan pemeriksaan rutin.',
    samplePrompt: 'Jelaskan langkah pencegahan penyakit secara umum, tanpa menggantikan anjuran tenaga kesehatan.',
  },
];

const HEALTH_COURSES = [
  {
    id: 'nutrition-basics',
    title: 'Dasar Gizi Seimbang',
    lesson: 'Pola makan dan hidrasi',
    progress: 80,
    thumbnail: nutritionCourseArt,
  },
  {
    id: 'mental-wellbeing',
    title: 'Menjaga Kesehatan Mental',
    lesson: 'Kesejahteraan emosional',
    progress: 64,
    thumbnail: mentalHealthCourseArt,
  },
  {
    id: 'daily-activity',
    title: 'Aktivitas Fisik Sehari-hari',
    lesson: 'Gerak aman dan konsisten',
    progress: 45,
    thumbnail: physicalActivityCourseArt,
  },
];

export default function DashboardPanel() {
  const {
    dailyGoal,
    practiceItems,
    setActivePracticeModal,
    navigateScreen,
    sendMessage,
    showToast,
  } = useAppState();
  const { theme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  const [showAllPractice, setShowAllPractice] = useState(false);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [healthCourseProgress, setHealthCourseProgress] = useState(() =>
    Object.fromEntries(HEALTH_COURSES.map((course) => [course.id, course.progress])),
  );

  const goalPct = Math.round((dailyGoal.completedMinutes / dailyGoal.targetMinutes) * 100);
  const healthTopics = HEALTH_TOPICS.map((topic) => {
    const progress = practiceItems.find((item) => item.id === topic.id);
    return {
      ...topic,
      progress: progress?.progress ?? 0,
      color: progress?.color ?? '#8b6df7',
      bgTint: progress?.bgTint ?? 'rgba(139, 109, 247, 0.14)',
    };
  });
  const healthCourses = HEALTH_COURSES.map((course) => ({
    ...course,
    progress: healthCourseProgress[course.id],
  }));
  const visiblePractice = showAllPractice ? healthTopics : healthTopics.slice(0, 4);
  const visibleCourses = showAllCourses ? healthCourses : healthCourses.slice(0, 1);


  return (
    <section className="phone-screen-card dashboard-panel" aria-label={t('Dasbor')}>
      <div className="phone-screen-body">
        {/* Top Greeting Header */}
        <header className="dash-header">
          <div className="dash-user-info">
            <UserAvatar size={42} />
            <div>
              <span className="dash-greeting">{t(USER_PROFILE.greeting)}</span>
              <h2 className="dash-username">{t(USER_PROFILE.name)}</h2>
            </div>
          </div>

          <div className="dash-header-controls">
            <button
              type="button"
              className="dash-language-toggle"
              onClick={toggleLanguage}
              aria-label={t(
                language === 'id' ? 'Ganti bahasa ke Inggris' : 'Ganti bahasa ke Indonesia',
              )}
              title={t(language === 'id' ? 'Ganti bahasa ke Inggris' : 'Ganti bahasa ke Indonesia')}
            >
              {language.toUpperCase()}
            </button>
            <ThemeToggle
              mode={theme}
              showLabel={false}
              className="dash-theme-icon-btn"
              aria-label={t(theme === 'dark' ? 'Mode gelap aktif' : 'Mode terang aktif')}
              title={t(theme === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap')}
              onModeChange={(next, details) => {
                const isMobile = window.innerWidth <= 767;
                applyTheme(next, isMobile, undefined, { origin: details?.origin });
              }}
            />
          </div>
        </header>

        {/* Daily Goals Hero Card */}
        <div className="daily-goal-card gsap-card-stagger">
          <div className="daily-goal-copy">
            <h3 className="daily-goal-title">{t('Target Kesehatan Harian')}</h3>
            <div className="daily-goal-meta">
              <span className="daily-goal-mins">
                {dailyGoal.completedMinutes} / {dailyGoal.targetMinutes} {t('menit')}
              </span>
              <span className="daily-goal-pct">{goalPct}%</span>
            </div>
            <div className="daily-goal-bar-track" aria-hidden="true">
              <div
                className="daily-goal-bar-fill"
                style={{ width: `${goalPct}%` }}
                data-gsap-progress={`${goalPct}%`}
              />
            </div>
            <p className="daily-goal-quote">
              {t('Langkah kecil yang konsisten membantu menjaga kesehatan.')}
            </p>
          </div>

          <div className="daily-goal-mascot">
            <RobotMascot />
          </div>
        </div>

        {/* Quick Practice Section */}
        <div className="dash-section-head">
          <h3>{t('Topik Kesehatan')}</h3>
          <button
            type="button"
            className="dash-see-all-btn"
            onClick={() => setShowAllPractice((prev) => !prev)}
          >
            {t(showAllPractice ? 'Lebih Sedikit' : 'Lihat Semua')}
          </button>
        </div>

        <div className="practice-grid">
          {visiblePractice.map((item) => {
            const Icon = HEALTH_ICON_MAP[item.id] || HeartPulse;
            return (
              <button
                key={item.id}
                type="button"
                className="practice-card gsap-card-stagger"
                onClick={() => setActivePracticeModal(item)}
              >
                <div className="practice-card-top">
                  <span
                    className="practice-icon-badge"
                    style={{ background: item.bgTint, color: item.color }}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={16} className="practice-arrow" aria-hidden="true" />
                </div>

                <div className="practice-card-bottom">
                  <div className="practice-text">
                    <span className="practice-title">{t(item.title)}</span>
                    <span className="practice-duration">{t(item.duration)}</span>
                  </div>
                  <CircularProgress value={item.progress} color={item.color} size={42} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue Learning Section */}
        <div className="dash-section-head">
          <h3>{t('Lanjutkan Materi')}</h3>
          <button
            type="button"
            className="dash-see-all-btn"
            onClick={() => setShowAllCourses((prev) => !prev)}
          >
            {t(showAllCourses ? 'Lebih Sedikit' : 'Lihat Semua')}
          </button>
        </div>

        <div className="continue-list">
          {visibleCourses.map((course) => (
            <div key={course.id} className="continue-card gsap-card-stagger">
              <img
                className="continue-course-thumbnail"
                src={course.thumbnail}
                alt=""
                aria-hidden="true"
                width="54"
                height="54"
              />
              <div className="continue-info">
                <div className="continue-top-row">
                  <div>
                    <h4 className="continue-title">{t(course.title)}</h4>
                    <p className="continue-lesson">{t(course.lesson)}</p>
                  </div>
                  <button
                    type="button"
                    className="continue-arrow-btn"
                    onClick={() => {
                      setHealthCourseProgress((progress) => ({
                        ...progress,
                        [course.id]: Math.min(100, progress[course.id] + 5),
                      }));
                      sendMessage(
                        t(
                          'Jelaskan materi kesehatan "{title}: {lesson}" sebagai edukasi umum. Jangan mendiagnosis atau memberi saran pengobatan personal.',
                          { title: t(course.title), lesson: t(course.lesson) },
                        ),
                        { focusChatOnMobile: true },
                      );
                      showToast(t('Melanjutkan materi {title}', { title: t(course.title) }));
                    }}
                    aria-label={t('Lanjutkan materi kesehatan di Obrolan Cerdas')}
                    title={t('Lanjutkan materi kesehatan di Obrolan Cerdas')}
                  >
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>

                <div className="continue-progress-row">
                  <div className="continue-bar-track" aria-hidden="true">
                    <div
                      className="continue-bar-fill"
                      style={{ width: `${course.progress}%` }}
                      data-gsap-progress={`${course.progress}%`}
                    />
                  </div>
                  <span className="continue-pct">{course.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop quick-jump bar inside phone card mirroring the mobile dock visual */}
        <div className="dash-inline-dock" aria-hidden="true">
          <button
            type="button"
            className="dash-inline-pill-btn is-active"
            onClick={() => navigateScreen('home')}
            tabIndex={-1}
          >
            <span className="dash-inline-dot" /> {t('Beranda')}
          </button>
          <button
            type="button"
            className="dash-inline-pill-btn"
            onClick={() => navigateScreen('chat')}
            tabIndex={-1}
          >
            {t('Obrolan')}
          </button>
          <button
            type="button"
            className="dash-inline-pill-btn"
            onClick={() => navigateScreen('lessons')}
            tabIndex={-1}
          >
            {t('Materi')}
          </button>
          <button
            type="button"
            className="dash-inline-sparkle"
            tabIndex={-1}
          >
            <Sparkles size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
