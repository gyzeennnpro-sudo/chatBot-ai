import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Headphones,
  Mic,
  PenLine,
  Sparkles,
  SpellCheck,
} from 'lucide-react';
import { USER_PROFILE } from '../config/learningData';
import { useAppState } from '../context/AppStateContext';
import { useTheme } from '../context/ThemeContext';
import CircularProgress from './CircularProgress';
import CourseThumbnail from './CourseThumbnail';
import RobotMascot from './RobotMascot';
import UserAvatar from './UserAvatar';
import { applyTheme, ThemeToggle } from './ThemeToggle';
import '../style/DashboardPanel.css';

const SKILL_ICON_MAP = {
  speaking: Mic,
  listening: Headphones,
  reading: BookOpen,
  writing: PenLine,
  vocabulary: Sparkles,
  grammar: SpellCheck,
};

export default function DashboardPanel() {
  const {
    dailyGoal,
    practiceItems,
    courses,
    setActivePracticeModal,
    advanceCourse,
    navigateScreen,
    sendMessage,
    showToast,
  } = useAppState();
  const { theme } = useTheme();

  const [showAllPractice, setShowAllPractice] = useState(false);
  const [showAllCourses, setShowAllCourses] = useState(false);

  const goalPct = Math.round((dailyGoal.completedMinutes / dailyGoal.targetMinutes) * 100);
  const visiblePractice = showAllPractice ? practiceItems : practiceItems.slice(0, 4);
  const visibleCourses = showAllCourses ? courses : courses.slice(0, 1);


  return (
    <section className="phone-screen-card dashboard-panel" aria-label="Dashboard">
      <div className="phone-screen-body">
        {/* Top Greeting Header */}
        <header className="dash-header">
          <div className="dash-user-info">
            <UserAvatar size={42} />
            <div>
              <span className="dash-greeting">{USER_PROFILE.greeting}</span>
              <h2 className="dash-username">{USER_PROFILE.name}</h2>
            </div>
          </div>

          <ThemeToggle
            mode={theme}
            showLabel={false}
            className="dash-theme-icon-btn"
            onModeChange={(next, details) => {
              const isMobile = window.innerWidth <= 767;
              applyTheme(next, isMobile, undefined, { origin: details?.origin });
            }}
          />
        </header>

        {/* Daily Goals Hero Card */}
        <div className="daily-goal-card gsap-card-stagger">
          <div className="daily-goal-copy">
            <h3 className="daily-goal-title">Your Daily Goals</h3>
            <div className="daily-goal-meta">
              <span className="daily-goal-mins">
                {dailyGoal.completedMinutes} / {dailyGoal.targetMinutes} min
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
            <p className="daily-goal-quote">{dailyGoal.quote}</p>
          </div>

          <div className="daily-goal-mascot">
            <RobotMascot />
          </div>
        </div>

        {/* Quick Practice Section */}
        <div className="dash-section-head">
          <h3>Quick Practice</h3>
          <button
            type="button"
            className="dash-see-all-btn"
            onClick={() => setShowAllPractice((prev) => !prev)}
          >
            {showAllPractice ? 'Show Less' : 'See All'}
          </button>
        </div>

        <div className="practice-grid">
          {visiblePractice.map((item) => {
            const Icon = SKILL_ICON_MAP[item.id] || Sparkles;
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
                    <span className="practice-title">{item.title}</span>
                    <span className="practice-duration">{item.duration}</span>
                  </div>
                  <CircularProgress value={item.progress} color={item.color} size={42} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue Learning Section */}
        <div className="dash-section-head">
          <h3>Continue Learning</h3>
          <button
            type="button"
            className="dash-see-all-btn"
            onClick={() => setShowAllCourses((prev) => !prev)}
          >
            {showAllCourses ? 'Show Less' : 'See All'}
          </button>
        </div>

        <div className="continue-list">
          {visibleCourses.map((course) => (
            <div key={course.id} className="continue-card gsap-card-stagger">
              <CourseThumbnail flagCode={course.flagCode} size={54} />
              <div className="continue-info">
                <div className="continue-top-row">
                  <div>
                    <h4 className="continue-title">{course.title}</h4>
                    <p className="continue-lesson">{course.lesson}</p>
                  </div>
                  <button
                    type="button"
                    className="continue-arrow-btn"
                    onClick={() => {
                      advanceCourse(course.id);
                      sendMessage(`Let's continue ${course.title} (${course.lesson})`, {
                        focusChatOnMobile: true,
                      });
                      showToast(`Resumed ${course.title}`);
                    }}
                    aria-label={`Continue ${course.title}`}
                    title="Continue Lesson in Smart Chat"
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
            <span className="dash-inline-dot" /> Home
          </button>
          <button
            type="button"
            className="dash-inline-pill-btn"
            onClick={() => navigateScreen('chat')}
            tabIndex={-1}
          >
            Chat
          </button>
          <button
            type="button"
            className="dash-inline-pill-btn"
            onClick={() => navigateScreen('lessons')}
            tabIndex={-1}
          >
            Lessons
          </button>
          <button
            type="button"
            className="dash-inline-sparkle"
            onClick={() => navigateScreen('tutor')}
            tabIndex={-1}
            title="Open Kane AI Tutor"
          >
            <Sparkles size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
