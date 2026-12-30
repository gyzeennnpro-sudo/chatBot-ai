export const LANGUAGE_STORAGE_KEY = 'meditalk-language';

const ENGLISH_TRANSLATIONS = {
  'Selamat pagi': 'Good morning',
  'B1 Menengah': 'B1 Intermediate',
  'Kemajuan kecil setiap hari menghasilkan perubahan besar':
    'Small progress every day creates big change',
  Beranda: 'Home',
  Obrolan: 'Chat',
  Materi: 'Lessons',
  Profil: 'Profile',
  'Navigasi seluler': 'Mobile navigation',
  'Buka Tutor AI MediTalk': 'Open MediTalk AI Tutor',
  'Tutor AI MediTalk': 'MediTalk AI Tutor',
  'Tutor AI': 'AI Tutor',
  'MediTalk AI': 'MediTalk AI',
  'Pengguna MediTalk': 'MediTalk User',
  'Halo, saya': 'Hello, I am',
  hari: 'days',
  'Ganti bahasa ke Inggris': 'Switch language to English',
  'Ganti bahasa ke Indonesia': 'Switch language to Indonesian',
  Dasbor: 'Dashboard',
  'Semua Tampilan': 'All Screens',
  'Obrolan Cerdas': 'Smart Chat',
  'Pilihan tampilan': 'Workspace views',
  'Kembali ke semua tampilan': 'Back to all screens',
  'Konfigurasi API AI (.env)': 'AI API configuration (.env)',
  'Kunci API siap': 'API key ready',
  'Pratinjau .env': '.env preview',
  'Kelola kredit belajar': 'Manage learning credits',
  '{count} kredit': '{count} credits',
  'Beralih ke mode gelap': 'Switch to dark mode',
  'Beralih ke mode terang': 'Switch to light mode',
  'Mode gelap': 'Dark mode',
  'Mode terang': 'Light mode',
  'Mode gelap aktif': 'Dark mode active',
  'Mode terang aktif': 'Light mode active',
  'Beralih ke tema terang': 'Switch to light theme',
  'Beralih ke tema gelap': 'Switch to dark theme',
  Gelap: 'Dark',
  Terang: 'Light',
  'Sedang memuat': 'Working',
  'Target Kesehatan Harian': 'Daily Health Goal',
  menit: 'minutes',
  'Topik Kesehatan': 'Health Topics',
  'Lanjutkan Materi': 'Continue Learning',
  'Lebih Sedikit': 'Show less',
  'Lihat Semua': 'View all',
  'Langkah kecil yang konsisten membantu menjaga kesehatan.':
    'Small, consistent steps help you maintain your health.',
  'Gizi Seimbang': 'Balanced Nutrition',
  '5-10 menit': '5-10 minutes',
  'Pelajari prinsip dasar gizi seimbang, variasi makanan, dan hidrasi. Materi ini untuk edukasi umum, bukan saran diet personal.':
    'Learn the basics of balanced nutrition, food variety, and hydration. This is general education, not personal dietary advice.',
  'Jelaskan prinsip dasar gizi seimbang dan hidrasi untuk edukasi umum. Hindari saran diet individual dan sarankan konsultasi tenaga kesehatan untuk kebutuhan khusus.':
    'Explain the basics of balanced nutrition and hydration for general education. Avoid personalized diet advice and recommend consulting a health professional for individual needs.',
  'Kesehatan Mental': 'Mental Health',
  'Kenali kebiasaan umum yang mendukung kesejahteraan mental dan kapan perlu mencari bantuan profesional.':
    'Learn about common habits that support mental well-being and when to seek professional help.',
  'Jelaskan kebiasaan umum yang mendukung kesehatan mental dan kapan seseorang sebaiknya mencari bantuan profesional. Jangan mendiagnosis.':
    'Explain common habits that support mental health and when someone should seek professional help. Do not diagnose.',
  'Aktivitas Fisik': 'Physical Activity',
  'Kenali manfaat aktivitas fisik dan cara membangun kebiasaan bergerak secara bertahap.':
    'Learn about the benefits of physical activity and how to build a movement habit gradually.',
  'Jelaskan manfaat umum aktivitas fisik dan cara memulai kebiasaan bergerak secara bertahap dan aman.':
    'Explain the general benefits of physical activity and how to start moving gradually and safely.',
  'Tidur Berkualitas': 'Quality Sleep',
  'Pelajari kebiasaan tidur sehat dan faktor yang membantu menjaga kualitas istirahat.':
    'Learn healthy sleep habits and factors that help maintain quality rest.',
  'Berikan edukasi umum tentang kebiasaan tidur sehat dan kapan masalah tidur sebaiknya dikonsultasikan ke tenaga kesehatan.':
    'Provide general education about healthy sleep habits and when sleep issues should be discussed with a health professional.',
  'Kebersihan Diri': 'Personal Hygiene',
  'Pahami kebiasaan kebersihan sehari-hari yang membantu menjaga kesehatan.':
    'Understand daily hygiene habits that help maintain health.',
  'Jelaskan kebiasaan kebersihan diri sehari-hari yang membantu menjaga kesehatan secara umum.':
    'Explain everyday personal hygiene habits that generally help maintain health.',
  'Pencegahan Penyakit': 'Disease Prevention',
  'Pelajari langkah pencegahan umum seperti kebersihan, vaksinasi sesuai anjuran, dan pemeriksaan rutin.':
    'Learn general prevention measures such as hygiene, recommended vaccinations, and routine checkups.',
  'Jelaskan langkah pencegahan penyakit secara umum, tanpa menggantikan anjuran tenaga kesehatan.':
    'Explain general disease prevention measures without replacing guidance from a health professional.',
  'Dasar Gizi Seimbang': 'Balanced Nutrition Basics',
  'Pola makan dan hidrasi': 'Nutrition and hydration',
  'Menjaga Kesehatan Mental': 'Caring for Mental Health',
  'Kesejahteraan emosional': 'Emotional well-being',
  'Aktivitas Fisik Sehari-hari': 'Everyday Physical Activity',
  'Gerak aman dan konsisten': 'Safe, consistent movement',
  'Lanjutkan materi kesehatan di Obrolan Cerdas':
    'Continue this health topic in Smart Chat',
  'Jelaskan materi kesehatan "{title}: {lesson}" sebagai edukasi umum. Jangan mendiagnosis atau memberi saran pengobatan personal.':
    'Explain the health topic "{title}: {lesson}" as general education. Do not diagnose or provide personalized treatment advice.',
  'Melanjutkan materi {title}': 'Continuing {title}',
  'Materi {title} dibuka di Obrolan Cerdas': 'Opened {title} in Smart Chat',
  'Berbicara': 'Speaking',
  '10-15 Min': '10-15 minutes',
  'Mari berlatih berbicara secara alami tentang rutinitas sehari-hari dan kejadian masa lalu.':
    'Let us practice speaking naturally about daily routines and past events.',
  'Bisakah kita berlatih berbicara tentang akhir pekanku?':
    'Can we practice speaking about my weekend?',
  Menyimak: 'Listening',
  'Simak dialog singkat tentang kafe dan perjalanan, lalu jawab pertanyaan lanjutan.':
    'Listen to short café and travel dialogues, then answer follow-up questions.',
  'Beri aku latihan pemahaman menyimak singkat.':
    'Give me a short listening comprehension exercise.',
  Membaca: 'Reading',
  '15-20 Min': '15-20 minutes',
  'Baca cerita pendek yang ringkas dan temukan nuansa tata bahasa serta kosakata penting.':
    'Read short stories and identify important grammar and vocabulary nuances.',
  'Bagikan paragraf bacaan tingkat B1 yang singkat beserta dua pertanyaan.':
    'Share a short B1 reading paragraph with two questions.',
  Menulis: 'Writing',
  '20-25 Min': '20-25 minutes',
  'Tulis paragraf singkat dan dapatkan saran langsung untuk tata bahasa serta pilihan kata.':
    'Write short paragraphs and get instant grammar and phrasing suggestions.',
  'Periksa tata bahasa paragrafku dan buat terdengar lebih alami.':
    'Check my paragraph grammar and make it sound natural.',
  Kosakata: 'Vocabulary',
  '10-12 Min': '10-12 minutes',
  'Pelajari delapan idiom dan kolokasi yang sering digunakan dalam percakapan.':
    'Learn eight high-frequency conversational idioms and collocations.',
  'Ajari aku lima idiom sehari-hari yang berguna beserta contohnya.':
    'Teach me five useful everyday idioms with examples.',
  'Laboratorium Tata Bahasa': 'Grammar Lab',
  '15 Min': '15 minutes',
  'Pahami perbedaan past tense dan present perfect dalam percakapan sehari-hari.':
    'Master past tense versus present perfect in everyday conversation.',
  'Uji pemahamanku tentang past simple dan present perfect.':
    'Quiz me on past simple versus present perfect.',
  'Bahasa Prancis untuk Pemula': 'French for Beginners',
  'Pelajaran 7 - Di Kafe': 'Lesson 7 - At the Café',
  'Pesan kopi, minta tagihan dengan sopan, dan berbasa-basi di kafe Paris.':
    'Order coffee, politely ask for the check, and make small talk at Parisian cafés.',
  'Kelancaran Percakapan': 'Conversational Fluency',
  'Pelajaran 4 - Cerita Kala Lampau': 'Lesson 4 - Past Tense Stories',
  'Ceritakan pengalaman akhir pekan dengan kata kerja lampau tak beraturan secara alami.':
    'Tell engaging weekend stories using natural irregular past tense verbs.',
  'Dasar Bahasa Spanyol untuk Perjalanan': 'Spanish Travel Essentials',
  'Pelajaran 3 - Bepergian': 'Lesson 3 - Getting Around',
  'Gunakan transportasi umum, tanyakan arah, dan konfirmasi pemesanan.':
    'Navigate transit stations, ask for directions, and confirm bookings.',
  'Latihan Berbicara': 'Practice Speaking',
  'Berlatihlah berbicara dengan jelas dan terdengar lebih alami':
    'Practice speaking clearly and sound more natural',
  'Mari berlatih berbicara dengan jelas! Tanyakan sesuatu tentang hariku.':
    'Let us practice speaking clearly! Ask me a question about my day.',
  'Belajar Kosakata': 'Learn Vocabulary',
  'Perluas kosakatamu dengan kata-kata baru setiap hari':
    'Expand your vocabulary with new words every day',
  'Ajari aku tiga kosakata praktis yang bisa kugunakan hari ini.':
    'Teach me three practical new vocabulary words I can use today.',
  '5 menit lagi untuk mencapai target harian': '5 minutes left to reach your daily goal',
  'Selesaikan satu kartu Berbicara atau Membaca untuk mencapai 20/20 menit hari ini.':
    'Complete one Speaking or Reading card to reach 20/20 minutes today.',
  '2 menit lalu': '2 minutes ago',
  'Pelajaran 7 - Di Kafe terbuka': 'Lesson 7 - At the Café unlocked',
  'Progresmu di Bahasa Prancis untuk Pemula sudah mencapai 80%.':
    'You reached 80% progress in French for Beginners.',
  '1 jam lalu': '1 hour ago',
  'Rangkaian 14 hari aktif': '14-day streak active',
  'Terus berlatih setiap hari untuk mendapatkan Lencana Emas.':
    'Keep practicing daily to unlock your Gold Badge.',
  Kemarin: 'Yesterday',
  'Perbaiki tata bahasaku dengan lembut': 'Correct my grammar gently',
  'Ajak aku bermain peran memesan makanan di kafe Prancis':
    'Roleplay ordering at a French café',
  'Berikan tiga idiom perjalanan yang alami': 'Give me three natural idioms for travel',
  'Uji pemahamanku tentang kata kerja lampau tak beraturan':
    'Quiz me on irregular past verbs',
  'Kembali ke dasbor': 'Back to Dashboard',
  'Materi Saya': 'My Lessons',
  'Progres +5%': '+5% Progress',
  Latihan: 'Practice',
  'Latih materi {title}: {lesson}': 'Practice {title}: {lesson}',
  'Hari belajar berturut-turut': 'Study streak',
  'Target hari ini': "Today's goal",
  Kredit: 'Credits',
  'Koneksi API AI (.env)': 'AI API connection (.env)',
  'Penyedia:': 'Provider:',
  'Kunci API sudah diatur': 'API key configured',
  'Mode pratinjau UI': 'UI preview mode',
  Lihat: 'Inspect',
  'Kredit tutor': 'Tutor credits',
  '{count} kredit tersisa untuk sesi suara dan obrolan':
    '{count} credits remaining for voice and chat sessions',
  Tingkatkan: 'Upgrade',
  'Kemajuan Materi': 'Lesson progress',
  'Tandai Selesai (+5%)': 'Mark complete (+5%)',
  'Diskusikan dengan MediTalk': 'Discuss with MediTalk',
  'Paket Pratinjau UI': 'UI preview plan',
  'Tambah Kredit Belajar': 'Add Learning Credits',
  'Tutup jendela latihan': 'Close practice window',
  'Tutup jendela kredit': 'Close credits window',
  'Tutup jendela konfigurasi': 'Close configuration window',
  'Tambahkan kredit pratinjau untuk mencoba percakapan lebih panjang dengan Tutor AI MediTalk dan Obrolan Cerdas.':
    'Top up preview credits to test longer conversations with MediTalk AI Tutor and Smart Chat.',
  'Saat ini proyek berjalan dalam': 'This project is currently running in',
  'mode tampilan saja': 'UI-only mode',
  'Untuk menghubungkan model AI, tambahkan kunci API ke file':
    'To connect a live AI model, add your key to the file',
  'di folder utama proyek.': 'in the project root.',
  '+300 kredit': '+300 credits',
  '+1.000 kredit': '+1,000 credits',
  '{amount} kredit': '{amount} credits',
  'Paket Latihan Standar': 'Standard Practice Pack',
  'Pratinjau Kelancaran Tanpa Batas': 'Unlimited Preview Fluency',
  'Saat ini proyek berjalan dalam mode tampilan saja. Untuk menghubungkan model AI, tambahkan kunci API ke file .env di folder utama proyek.':
    'This project is currently running in UI-only mode. To connect a live AI model, add your key to the .env file in the project root.',
  'Sudah diatur (disembunyikan)': 'Configured (hidden)',
  'Kosong (pratinjau UI)': 'Empty (UI preview)',
  Mengerti: 'Got it',
  'Pesan disalin ke papan klip.': 'Copied message to clipboard',
  'Teks pratinjau disalin.': 'Copied preview text',
  'Opsi obrolan': 'Chat options',
  'Hapus percakapan': 'Reset conversation',
  'Status kunci API (.env)': 'API key (.env) status',
  'Salin pesan': 'Copy message',
  Salin: 'Copy',
  Membantu: 'Helpful',
  'Respons membantu': 'Helpful response',
  'Perlu diperbaiki': 'Needs improvement',
  'Respons perlu diperbaiki': 'Needs improvement',
  'Buat ulang respons': 'Regenerate response',
  'Buat ulang': 'Regenerate',
  'AI sedang mengetik': 'AI is typing',
  'Tanya apa saja': 'Ask anything',
  'Tanya apa saja...': 'Ask anything...',
  'Tanya apa saja ...': 'Ask anything...',
  'Foto dan file': 'Photos & files',
  'Unggah dari perangkat ini': 'Upload from this device',
  'Hanya file gambar yang dapat dilampirkan.': 'Only image files can be attached.',
  'Ukuran gambar terlalu besar (maksimal 15 MB per gambar, total 30 MB).':
    'Image is too large (max 15 MB each, 30 MB total).',
  'Kamu dapat melampirkan maksimal {count} gambar per pesan.':
    'You can attach up to {count} images per message.',
  'Gambar tidak dapat dibaca. Coba pilih ulang.':
    'Could not read that image. Try picking it again.',
  'Hapus {name}': 'Remove {name}',
  'Lampirkan file': 'Attach files',
  'Pilih model AI': 'Select AI model',
  'Hentikan respons': 'Stop response',
  'Kirim pesan': 'Send message',
  'Kembali ke Tutor AI MediTalk': 'Back to MediTalk AI Tutor',
  'Opsi tutor': 'Tutor options',
  'Mulai percakapan baru': 'Start a new conversation',
  'Mulai percakapan baru? Pesan saat ini akan dihapus.':
    'Start a new conversation? Current messages will be deleted.',
  'Halo, ': 'Hello, ',
  'Ada yang bisa saya bantu?': 'How can I help?',
  'Tampilan gelap': 'Dark appearance',
  'Pengenalan suara': 'Speech recognition',
  'Browser ini belum mendukung pengenalan suara.':
    'This browser does not support speech recognition.',
  'Izin mikrofon ditolak. Aktifkan izin mic untuk situs ini.':
    'Microphone permission denied. Allow microphone access for this site.',
  'Layanan pengenalan suara tidak diizinkan browser.':
    'Speech recognition service is not allowed by the browser.',
  'Mikrofon tidak ditemukan atau sedang digunakan aplikasi lain.':
    'Microphone not found or is being used by another app.',
  'Suara tidak terdeteksi. Coba bicara lagi.': 'No speech detected. Please try again.',
  'Pengenalan suara membutuhkan koneksi internet.':
    'Speech recognition requires an internet connection.',
  'Pengenalan suara gagal. Coba lagi.': 'Speech recognition failed. Please try again.',
  'Ucapan tidak dikenali. Coba bicara lebih jelas.':
    'Speech was not recognized. Try speaking more clearly.',
  'Tidak bisa memulai mikrofon. Periksa izin mic browser.':
    'Could not start the microphone. Check your browser permissions.',
  'Lampiran gambar': 'Image attachment',
  'Kredit habis. Tingkatkan kredit untuk melanjutkan latihan.':
    'Credits depleted. Upgrade to continue practicing.',
  'Permintaan AI gagal.': 'AI request failed.',
  'Respons berhasil dibuat ulang.': 'Response regenerated',
  'Percakapan dihapus.': 'Conversation cleared',
  'Tolong buat ulang jawabanmu untuk pesan terakhir pengguna dengan gaya yang tetap ramah, singkat, dan dalam Bahasa Indonesia.':
    'Please regenerate your reply to the user’s last message in a friendly, concise style and in English.',
  'Kemajuan materi +5% & target harian +2 menit!':
    'Lesson progress +5% and daily goal +2 minutes!',
  'Progres materi tersimpan.': 'Lesson progress saved',
  '+{amount} kredit ditambahkan (pratinjau UI).':
    '+{amount} credits added (UI preview).',
  'Kuota AI sedang penuh. Tunggu sebentar lalu coba lagi.':
    'AI quota is full. Wait a moment and try again.',
  'Server AI sedang sibuk. Silakan coba lagi sebentar.':
    'The AI server is busy. Please try again shortly.',
  'Model AI tersebut tidak tersedia. Pilih model lain atau coba lagi sebentar.':
    'That AI model is unavailable. Pick another model or try again shortly.',
  'Kunci API AI tidak valid atau tidak memiliki akses. Periksa file .env.':
    'The AI API key is invalid or has no access. Check your .env file.',
  'Kunci API Gemini tidak valid. Periksa VITE_AI_API_KEY di file .env.':
    'The Gemini API key is invalid. Check VITE_AI_API_KEY in your .env file.',
  'AI menolak permintaan. Periksa pesan atau lampiran lalu coba lagi.':
    'The AI rejected the request. Check the message or attachment and try again.',
  'AI terlalu lama merespons. Silakan coba lagi.':
    'The AI took too long to respond. Please try again.',
  'Tidak dapat terhubung ke AI. Periksa koneksi internet lalu coba lagi.':
    'Could not reach the AI. Check your internet connection and try again.',
  'Gemini gagal memproses permintaan (kode {status}). Silakan coba lagi.':
    'Gemini failed to process the request (code {status}). Please try again.',
  'AI gagal memberikan respons. Silakan coba lagi.':
    'The AI failed to respond. Please try again.',
  'Kunci API belum diatur di file .env (VITE_AI_API_KEY).':
    'API key not configured in .env (VITE_AI_API_KEY).',
  'Penyedia "{provider}" belum didukung. Atur VITE_AI_PROVIDER=gemini.':
    'Provider "{provider}" is not supported. Set VITE_AI_PROVIDER=gemini.',
  'Tulis pesan atau lampirkan gambar terlebih dahulu.':
    'Write a message or attach an image first.',
  'Maaf, gambar atau pesan tersebut tidak dapat diproses karena kebijakan keamanan konten.':
    'Sorry, that image or message cannot be processed due to safety policies.',
  'AI memberikan respons kosong. Silakan coba lagi.':
    'The AI returned an empty reply. Please try again.',
  'Respons dihentikan.': 'Response stopped.',
  'Waktu permintaan habis.': 'Request timed out.',
  'Permintaan ke Gemini gagal.': 'Gemini request failed.',
  'Permintaan ke Gemini gagal ({status}).': 'Gemini request failed ({status}).',
  'Bagian dasbor': 'Dashboard section',
  'Buka halaman obrolan': 'Open chat page',
  'Buka obrolan': 'Open chat',
  'Tutor AI MediTalk | Ruang Belajar Bahasa':
    'MediTalk AI Tutor | Language Learning Workspace',
  'Tutor AI MediTalk — Dasbor pembelajaran interaktif, tutor suara, dan antarmuka obrolan cerdas.':
    'MediTalk AI Tutor — Interactive AI Language Learning Dashboard, Voice Tutor & Smart Chat UI.',
  Cepat: 'Fast',
  Unggulan: 'Flagship',
  Stabil: 'Stable',
  Ringan: 'Light',
  'Gemini Flash Lite (Terbaru)': 'Gemini Flash Lite (Latest)',
};

export function translateText(language, text, values = {}) {
  const template = language === 'en' ? ENGLISH_TRANSLATIONS[text] || text : text;
  return Object.entries(values).reduce(
    (result, [key, value]) => result.split(`{${key}}`).join(String(value)),
    template,
  );
}
