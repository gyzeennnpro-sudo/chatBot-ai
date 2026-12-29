export const USER_PROFILE = {
  name: 'Kane Williamson',
  firstName: 'Kane',
  greeting: 'Good Morning',
  level: 'B1 Intermediate',
  streakDays: 14,
  credits: 300,
};

export const INITIAL_DAILY_GOAL = {
  completedMinutes: 15,
  targetMinutes: 20,
  quote: 'Small Progress every day leads to big results',
};

export const QUICK_PRACTICE_ITEMS = [
  {
    id: 'speaking',
    title: 'Speaking',
    duration: '10-15 Min',
    progress: 70,
    color: '#8b6df7',
    bgTint: 'rgba(139, 109, 247, 0.14)',
    promptHint: 'Let us practice speaking naturally about daily routines and past events.',
    samplePrompt: 'Can we practice speaking about my weekend?',
  },
  {
    id: 'listening',
    title: 'Listening',
    duration: '10-15 Min',
    progress: 75,
    color: '#46b96d',
    bgTint: 'rgba(70, 185, 109, 0.14)',
    promptHint: 'Listen carefully to short café and travel dialogues with follow-up questions.',
    samplePrompt: 'Give me a short listening comprehension exercise.',
  },
  {
    id: 'reading',
    title: 'Reading',
    duration: '15-20 Min',
    progress: 65,
    color: '#ebb442',
    bgTint: 'rgba(235, 180, 66, 0.16)',
    promptHint: 'Read concise short stories and pick out key grammar and vocabulary nuances.',
    samplePrompt: 'Share a short B1 reading paragraph with 2 questions.',
  },
  {
    id: 'writing',
    title: 'Writing',
    duration: '20-25 Min',
    progress: 80,
    color: '#4eb8c7',
    bgTint: 'rgba(78, 184, 199, 0.15)',
    promptHint: 'Write short paragraphs and receive instant grammar and phrasing suggestions.',
    samplePrompt: 'Check my paragraph grammar and make it sound natural.',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    duration: '10-12 Min',
    progress: 60,
    color: '#ec6b9e',
    bgTint: 'rgba(236, 107, 158, 0.14)',
    promptHint: 'Learn 8 high-frequency conversational idioms and collocations.',
    samplePrompt: 'Teach me 5 useful everyday idioms with examples.',
  },
  {
    id: 'grammar',
    title: 'Grammar Lab',
    duration: '15 Min',
    progress: 85,
    color: '#6366f1',
    bgTint: 'rgba(99, 102, 241, 0.14)',
    promptHint: 'Master past tense vs. present perfect in real conversation.',
    samplePrompt: 'Quiz me on past simple vs present perfect.',
  },
];

export const CONTINUE_LEARNING_COURSES = [
  {
    id: 'french-beginners',
    title: 'French For Beginners',
    lesson: 'Lesson 7 - At The Café',
    progress: 80,
    flagCode: 'FR',
    accent: '#7c5dfa',
    summary: 'Order coffee, ask politely for the check, and handle small talk at Parisian cafés.',
  },
  {
    id: 'english-fluency',
    title: 'Conversational Fluency',
    lesson: 'Lesson 4 - Past Tense Stories',
    progress: 64,
    flagCode: 'EN',
    accent: '#46b96d',
    summary: 'Tell engaging weekend stories using natural irregular past tense verbs.',
  },
  {
    id: 'spanish-travel',
    title: 'Spanish Travel Essentials',
    lesson: 'Lesson 3 - Getting Around',
    progress: 45,
    flagCode: 'ES',
    accent: '#ebb442',
    summary: 'Navigate transit stations, ask for directions, and confirm bookings.',
  },
];

export const TUTOR_SUGGESTION_CARDS = [
  {
    id: 'practice-speaking',
    title: 'Practice Speaking',
    description: 'Practice speaking clearly and sound more natural',
    iconType: 'mic',
    accentColor: '#8b6df7',
    bgTint: 'rgba(139, 109, 247, 0.14)',
    starterPrompt: 'Let us practice speaking clearly! Ask me a question about my day.',
  },
  {
    id: 'learn-vocabulary',
    title: 'Learn Vocabulary',
    description: 'Expand your vocabulary with new words every day',
    iconType: 'book',
    accentColor: '#ebb442',
    bgTint: 'rgba(235, 180, 66, 0.16)',
    starterPrompt: 'Teach me 3 practical new vocabulary words I can use today.',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: '5 min left to hit your daily goal',
    detail: 'Complete one Speaking or Reading card to reach 20/20 min today.',
    time: '2m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Lesson 7 - At The Café unlocked',
    detail: 'You reached 80% progress in French For Beginners.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: '14-Day Streak Active',
    detail: 'Keep practicing daily to unlock your Gold Badge.',
    time: 'Yesterday',
    unread: false,
  },
];

export const PROMPT_ENHANCE_CHIPS = [
  'Correct my grammar gently',
  'Roleplay ordering at a French café',
  'Give me 3 natural idioms for travel',
  'Quiz me on irregular past verbs',
];
