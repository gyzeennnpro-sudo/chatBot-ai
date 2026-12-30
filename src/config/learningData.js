export const USER_PROFILE = {
  name: 'Pengguna MediTalk',
  firstName: 'Kane',
  greeting: 'Halo, saya',
  level: 'B1 Menengah',
  streakDays: 14,
  credits: 300,
};

export const INITIAL_DAILY_GOAL = {
  completedMinutes: 15,
  targetMinutes: 20,
  quote: 'Kemajuan kecil setiap hari menghasilkan perubahan besar',
};

export const QUICK_PRACTICE_ITEMS = [
  {
    id: 'speaking',
    title: 'Berbicara',
    duration: '10-15 Min',
    progress: 70,
    color: '#8b6df7',
    bgTint: 'rgba(139, 109, 247, 0.14)',
    promptHint: 'Mari berlatih berbicara secara alami tentang rutinitas sehari-hari dan kejadian masa lalu.',
    samplePrompt: 'Bisakah kita berlatih berbicara tentang akhir pekanku?',
  },
  {
    id: 'listening',
    title: 'Menyimak',
    duration: '10-15 Min',
    progress: 75,
    color: '#46b96d',
    bgTint: 'rgba(70, 185, 109, 0.14)',
    promptHint: 'Simak dialog singkat tentang kafe dan perjalanan, lalu jawab pertanyaan lanjutan.',
    samplePrompt: 'Beri aku latihan pemahaman menyimak singkat.',
  },
  {
    id: 'reading',
    title: 'Membaca',
    duration: '15-20 Min',
    progress: 65,
    color: '#ebb442',
    bgTint: 'rgba(235, 180, 66, 0.16)',
    promptHint: 'Baca cerita pendek yang ringkas dan temukan nuansa tata bahasa serta kosakata penting.',
    samplePrompt: 'Bagikan paragraf bacaan tingkat B1 yang singkat beserta dua pertanyaan.',
  },
  {
    id: 'writing',
    title: 'Menulis',
    duration: '20-25 Min',
    progress: 80,
    color: '#4eb8c7',
    bgTint: 'rgba(78, 184, 199, 0.15)',
    promptHint: 'Tulis paragraf singkat dan dapatkan saran langsung untuk tata bahasa serta pilihan kata.',
    samplePrompt: 'Periksa tata bahasa paragrafku dan buat terdengar lebih alami.',
  },
  {
    id: 'vocabulary',
    title: 'Kosakata',
    duration: '10-12 Min',
    progress: 60,
    color: '#ec6b9e',
    bgTint: 'rgba(236, 107, 158, 0.14)',
    promptHint: 'Pelajari delapan idiom dan kolokasi yang sering digunakan dalam percakapan.',
    samplePrompt: 'Ajari aku lima idiom sehari-hari yang berguna beserta contohnya.',
  },
  {
    id: 'grammar',
    title: 'Laboratorium Tata Bahasa',
    duration: '15 Min',
    progress: 85,
    color: '#6366f1',
    bgTint: 'rgba(99, 102, 241, 0.14)',
    promptHint: 'Pahami perbedaan past tense dan present perfect dalam percakapan sehari-hari.',
    samplePrompt: 'Uji pemahamanku tentang past simple dan present perfect.',
  },
];

export const CONTINUE_LEARNING_COURSES = [
  {
    id: 'french-beginners',
    title: 'Bahasa Prancis untuk Pemula',
    lesson: 'Pelajaran 7 - Di Kafe',
    progress: 80,
    flagCode: 'FR',
    accent: '#7c5dfa',
    summary: 'Pesan kopi, minta tagihan dengan sopan, dan berbasa-basi di kafe Paris.',
  },
  {
    id: 'english-fluency',
    title: 'Kelancaran Percakapan',
    lesson: 'Pelajaran 4 - Cerita Kala Lampau',
    progress: 64,
    flagCode: 'EN',
    accent: '#46b96d',
    summary: 'Ceritakan pengalaman akhir pekan dengan kata kerja lampau tak beraturan secara alami.',
  },
  {
    id: 'spanish-travel',
    title: 'Dasar Bahasa Spanyol untuk Perjalanan',
    lesson: 'Pelajaran 3 - Bepergian',
    progress: 45,
    flagCode: 'ES',
    accent: '#ebb442',
    summary: 'Gunakan transportasi umum, tanyakan arah, dan konfirmasi pemesanan.',
  },
];

export const TUTOR_SUGGESTION_CARDS = [
  {
    id: 'practice-speaking',
    title: 'Latihan Berbicara',
    description: 'Berlatihlah berbicara dengan jelas dan terdengar lebih alami',
    iconType: 'mic',
    accentColor: '#8b6df7',
    bgTint: 'rgba(139, 109, 247, 0.14)',
    starterPrompt: 'Mari berlatih berbicara dengan jelas! Tanyakan sesuatu tentang hariku.',
  },
  {
    id: 'learn-vocabulary',
    title: 'Belajar Kosakata',
    description: 'Perluas kosakatamu dengan kata-kata baru setiap hari',
    iconType: 'book',
    accentColor: '#ebb442',
    bgTint: 'rgba(235, 180, 66, 0.16)',
    starterPrompt: 'Ajari aku tiga kosakata praktis yang bisa kugunakan hari ini.',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: '5 menit lagi untuk mencapai target harian',
    detail: 'Selesaikan satu kartu Berbicara atau Membaca untuk mencapai 20/20 menit hari ini.',
    time: '2 menit lalu',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Pelajaran 7 - Di Kafe terbuka',
    detail: 'Progresmu di Bahasa Prancis untuk Pemula sudah mencapai 80%.',
    time: '1 jam lalu',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Rangkaian 14 hari aktif',
    detail: 'Terus berlatih setiap hari untuk mendapatkan Lencana Emas.',
    time: 'Kemarin',
    unread: false,
  },
];

export const PROMPT_ENHANCE_CHIPS = [
  'Perbaiki tata bahasaku dengan lembut',
  'Ajak aku bermain peran memesan makanan di kafe Prancis',
  'Berikan tiga idiom perjalanan yang alami',
  'Uji pemahamanku tentang kata kerja lampau tak beraturan',
];
