import { createContext, useCallback, useContext, useState } from 'react';
import {
  CONTINUE_LEARNING_COURSES,
  INITIAL_DAILY_GOAL,
  INITIAL_NOTIFICATIONS,
  QUICK_PRACTICE_ITEMS,
  USER_PROFILE,
} from '../config/learningData';
import { requestAiTutorReply } from '../lib/aiClient';
import { formatCurrentTime } from '../utils/chatSimulator';

const AppStateContext = createContext();

export function AppStateProvider({ children }) {
  // Desktop mode supports split 'workspace' (all 3 panels) or focused single view
  const [desktopView, setDesktopView] = useState('workspace');
  // Mobile / focused screen tab: 'home' | 'tutor' | 'chat' | 'lessons' | 'profile'
  const [activeMobileTab, setActiveMobileTab] = useState('home');

  const [dailyGoal, setDailyGoal] = useState(INITIAL_DAILY_GOAL);
  const [practiceItems, setPracticeItems] = useState(QUICK_PRACTICE_ITEMS);
  const [courses, setCourses] = useState(CONTINUE_LEARNING_COURSES);
  const [credits, setCredits] = useState(USER_PROFILE.credits);
  const [messages, setMessages] = useState([]);
  const [selectedAiModel, setSelectedAiModel] = useState(
    () => localStorage.getItem('kane-ai-model') || 'gemini-2.5-flash',
  );
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [orbListening, setOrbListening] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState(null);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [activePracticeModal, setActivePracticeModal] = useState(null);
  const [envModalOpen, setEnvModalOpen] = useState(false);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
    window.setTimeout(() => {
      setToast((current) => (current && current.message === message ? null : current));
    }, 2800);
  }, []);

  const updateSelectedAiModel = useCallback((model) => {
    setSelectedAiModel(model);
    localStorage.setItem('kane-ai-model', model);
  }, []);

  const navigateScreen = useCallback((screen) => {
    if (screen === 'workspace') {
      setDesktopView('workspace');
      return;
    }
    setActiveMobileTab(screen);
    if (window.innerWidth >= 1180) {
      setDesktopView((prev) => (prev === 'workspace' ? 'workspace' : screen));
    } else {
      setDesktopView(screen);
    }
  }, []);

  const openFocusedView = useCallback((view) => {
    setDesktopView(view);
    if (view !== 'workspace') {
      setActiveMobileTab(view);
    }
  }, []);

  const sendMessage = useCallback(
    async (rawText, options = {}) => {
      const text = rawText.trim();
      if (!text || isAiTyping) return;

      if (credits <= 0) {
        setUpgradeOpen(true);
        showToast('Credits depleted. Upgrade to continue practicing.');
        return;
      }

      const userMsg = {
        id: `msg-${Date.now()}-u`,
        sender: 'user',
        text,
        timestamp: formatCurrentTime(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setCredits((prev) => Math.max(0, prev - 5));
      setDailyGoal((prev) => ({
        ...prev,
        completedMinutes: Math.min(prev.targetMinutes, prev.completedMinutes + 1),
      }));

      if (options.focusChatOnMobile) {
        setActiveMobileTab('chat');
        if (desktopView === 'tutor') {
          setDesktopView('chat');
        }
      }

      setIsAiTyping(true);
      const history = messages.map((item) => ({
        sender: item.sender,
        text: item.text,
      }));
      const result = await requestAiTutorReply({
        prompt: text,
        mode: options.mode || 'chat',
        history,
        modelOverride: options.modelOverride || selectedAiModel,
        signal: options.signal,
      });

      if (!result.ok) {
        setIsAiTyping(false);
        if (result.aborted) return;
        showToast(result.message || 'AI request failed.');
        return;
      }

      window.setTimeout(() => {
        setMessages((prev) => {
          return [
            ...prev,
            {
              id: `msg-${Date.now()}-ai`,
              sender: 'ai',
              text: result.text,
              timestamp: formatCurrentTime(),
              liked: null,
            },
          ];
        });
        setIsAiTyping(false);
      }, 650);
    },
    [credits, desktopView, isAiTyping, messages, selectedAiModel, showToast],
  );

  const toggleMessageReaction = useCallback((msgId, reaction) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        return { ...m, liked: m.liked === reaction ? null : reaction };
      }),
    );
  }, []);

  const regenerateAiMessage = useCallback(
    async (msgId) => {
      const targetIndex = messages.findIndex((item) => item.id === msgId);
      const target = messages[targetIndex];
      if (!target || target.sender !== 'ai') return;
      const prevUser = [...messages.slice(0, targetIndex)].reverse().find((item) => item.sender === 'user');
      if (!prevUser) return;
      const result = await requestAiTutorReply({
        prompt: `Regenerate your previous answer to this user message: ${prevUser.text}`,
        mode: 'chat',
        history: messages.slice(0, targetIndex),
        modelOverride: selectedAiModel,
      });
      if (!result.ok) {
        showToast(result.message || 'AI request failed.');
        return;
      }
      setMessages((prev) =>
        prev.map((item) =>
          item.id === msgId
            ? { ...item, text: result.text, timestamp: formatCurrentTime() }
            : item,
        ),
      );
      showToast('Response regenerated');
    },
    [messages, selectedAiModel, showToast],
  );

  const resetConversation = useCallback(() => {
    setMessages([]);
    showToast('Conversation cleared');
  }, [showToast]);

  const boostPracticeSkill = useCallback(
    (skillId) => {
      setPracticeItems((prev) =>
        prev.map((item) =>
          item.id === skillId
            ? { ...item, progress: Math.min(100, item.progress + 5) }
            : item,
        ),
      );
      setDailyGoal((prev) => ({
        ...prev,
        completedMinutes: Math.min(prev.targetMinutes, prev.completedMinutes + 2),
      }));
      showToast('+5% skill progress & +2 min daily goal!');
    },
    [showToast],
  );

  const advanceCourse = useCallback(
    (courseId) => {
      setCourses((prev) =>
        prev.map((course) =>
          course.id === courseId
            ? { ...course, progress: Math.min(100, course.progress + 5) }
            : course,
        ),
      );
      showToast('Lesson progress saved');
    },
    [showToast],
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const addCredits = useCallback(
    (amount) => {
      setCredits((prev) => prev + amount);
      setUpgradeOpen(false);
      showToast(`+${amount} Credits added (UI preview)`);
    },
    [showToast],
  );

  return (
    <AppStateContext.Provider
      value={{
        desktopView,
        setDesktopView,
        activeMobileTab,
        setActiveMobileTab,
        navigateScreen,
        openFocusedView,
        dailyGoal,
        practiceItems,
        courses,
        credits,
        messages,
        selectedAiModel,
        updateSelectedAiModel,
        isAiTyping,
        orbListening,
        setOrbListening,
        notifications,
        markAllNotificationsRead,
        sendMessage,
        toggleMessageReaction,
        regenerateAiMessage,
        resetConversation,
        boostPracticeSkill,
        advanceCourse,
        toast,
        showToast,
        upgradeOpen,
        setUpgradeOpen,
        activePracticeModal,
        setActivePracticeModal,
        envModalOpen,
        setEnvModalOpen,
        addCredits,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
