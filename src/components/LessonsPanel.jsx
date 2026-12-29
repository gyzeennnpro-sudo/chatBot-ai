import { ArrowRight, ChevronLeft, PlayCircle } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import CourseThumbnail from './CourseThumbnail';
import '../style/SecondaryPanels.css';

export default function LessonsPanel() {
  const { courses, advanceCourse, navigateScreen, sendMessage, showToast } = useAppState();

  return (
    <section className="phone-screen-card secondary-panel" aria-label="Lessons">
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
          <h2 className="screen-title">My Lessons</h2>
          <span style={{ width: 38 }} aria-hidden="true" />
        </header>

        <div className="secondary-list">
          {courses.map((course) => (
            <article key={course.id} className="lesson-detail-card gsap-card-stagger">
              <div className="lesson-detail-head">
                <CourseThumbnail flagCode={course.flagCode} size={58} />
                <div className="lesson-detail-copy">
                  <h3>{course.title}</h3>
                  <span className="lesson-subtitle">{course.lesson}</span>
                  <p className="lesson-summary">{course.summary}</p>
                </div>
              </div>

              <div className="lesson-detail-footer">
                <div className="lesson-progress-wrap">
                  <div className="continue-bar-track">
                    <div
                      className="continue-bar-fill"
                      style={{ width: `${course.progress}%` }}
                      data-gsap-progress={`${course.progress}%`}
                    />
                  </div>
                  <span className="continue-pct">{course.progress}%</span>
                </div>

                <div className="lesson-actions">
                  <button
                    type="button"
                    className="lesson-secondary-btn"
                    onClick={() => advanceCourse(course.id)}
                  >
                    <PlayCircle size={15} aria-hidden="true" />
                    <span>+5% Progress</span>
                  </button>
                  <button
                    type="button"
                    className="lesson-primary-btn"
                    onClick={() => {
                      sendMessage(`Practice ${course.title}: ${course.lesson}`, {
                        focusChatOnMobile: true,
                      });
                      navigateScreen('chat');
                      showToast(`Started ${course.title} in Smart Chat`);
                    }}
                  >
                    <span>Practice</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
