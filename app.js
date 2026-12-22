/**
 * ============================================================================
 * EchoCare · 粵語長者照護指令助手（演示版 V3）
 * Pure Frontend Interactive Demo — Zero Backend / Zero External Runtime Deps
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
   1. I18N DICTIONARY (Proofread English / Tagalog / Bahasa Indonesia + HK ZH)
   ---------------------------------------------------------------------------- */
const I18N = {
  en: {
    guideBtn: 'Guide',
    guideModalTitle: 'Quick Guide for Helpers',
    guideModalSubtitle: 'Follow the 3 colors below to manage Grandma\'s tasks safely:',
    guideStep1Title: 'Tap checkbox when finished',
    guideStep1Desc: 'Green means Done. Made a mistake? Tap the box again or press Undo anytime.',
    guideStep2Title: 'Not sure? Tap "Ask Grandma"',
    guideStep2Desc: 'Yellow means Waiting. The task moves to the top and notifies Grandma directly.',
    guideStep3Title: 'Watch the notification bell',
    guideStep3Desc: 'Blue means In Progress. When Grandma replies, her answer appears in green.',
    guideCta: 'Got it, Start Working',
    legendProceeding: 'In Progress',
    legendWaiting: 'Ask / Waiting',
    legendDone: 'Done / Replied',
    tasksHeading: "Today's Tasks",
    progressFmt: (done, total) => `${done} / ${total} Done`,
    askBtn: 'Ask Grandma',
    askedBtn: 'Waiting…',
    waitingBadge: "Waiting for Grandma's reply",
    undoChip: 'Undo',
    toastDone: 'Marked as done',
    toastUndone: 'Undone · Back to In Progress',
    toastUndoBtn: 'Undo',
    unclearHeader: 'Unclear Instruction Alert',
    unclearBody: 'Grandma said "buy that one" without saying which item. Tap below to confirm with her first.',
    unclearQuickBtn: 'Ask Grandma Now',
    tabMain: "Today's Care",
    tabHistory: 'History',
    tabSpace: 'Family Space',
    historyTitle: 'Care History',
    filterAll: 'All',
    filterProceeding: 'In Progress',
    filterCompleted: 'Completed',
    emptyFilter: 'No records in this filter yet.',
    statusProceeding: 'In Progress',
    statusWaiting: 'Waiting Reply',
    statusDone: 'Completed',
    statusTodayDone: 'Done Today',
    liveTag: 'Live Task',
    spaceTitle: 'Family Space',
    spaceSubtitle: "Today's Care is the core feature. These reserved modules support future family care tools.",
    notifTitle: 'Notifications',
    notifUnreadFmt: (n) => `${n} unread`,
    notifMarkAll: 'Mark all read',
    notifEmpty: 'No notifications yet.',
    askModalTitle: 'Ask Grandma',
    askInputLabel: 'Type your specific question for Grandma',
    askInputPlaceholder: 'Type your question here (e.g. Which brand or where is it?)',
    askEmptyError: 'Please type your question before sending.',
    askTranslateNote: 'AI will translate your question into Cantonese and read it aloud to Grandma.',
    askCancelBtn: 'Cancel',
    askSendBtn: 'Send to Grandma',
    youAskedPrefix: 'You asked:'
  },
  tl: {
    guideBtn: 'Gabay',
    guideModalTitle: 'Mabilisang Gabay para sa Helper',
    guideModalSubtitle: 'Sundin po ang 3 kulay sa ibaba para sa ligtas na pag-aalaga kay Lola:',
    guideStep1Title: 'Pindutin ang kahon kapag tapos na',
    guideStep1Desc: 'Berde = Tapos na. Nagkamali po? Pindutin ulit o i-tap ang "I-undo" kahit kailan.',
    guideStep2Title: 'Hindi sigurado? Pindutin ang "Tanungin si Lola"',
    guideStep2Desc: 'Dilaw = Naghihintay. Aakyat ito sa pinakataas at aabisuhan agad si Lola.',
    guideStep3Title: 'Tingnan ang bell ng abiso',
    guideStep3Desc: 'Asul = Ginagawa pa. Kapag sumagot si Lola, lilitaw sa berde ang kanyang sagot.',
    guideCta: 'Naintindihan ko po',
    legendProceeding: 'Ginagawa pa',
    legendWaiting: 'Naghihintay',
    legendDone: 'Tapos / May sagot',
    tasksHeading: 'Mga Gawain Ngayon',
    progressFmt: (done, total) => `${done} / ${total} Tapos`,
    askBtn: 'Tanungin si Lola',
    askedBtn: 'Naghihintay…',
    waitingBadge: 'Naghihintay ng sagot ni Lola',
    undoChip: 'I-undo',
    toastDone: 'Minarkahan bilang tapos na',
    toastUndone: 'Na-undo · Balik sa Ginagawa pa',
    toastUndoBtn: 'I-undo',
    unclearHeader: 'Paalala: Hindi Malinaw na Utos',
    unclearBody: 'Sinabi ni Lola na "bilhin iyon" pero hindi malinaw kung alin po. Kumpirmahin muna kay Lola.',
    unclearQuickBtn: 'Tanungin si Lola Ngayon',
    tabMain: 'Alaga Ngayon',
    tabHistory: 'Kasaysayan',
    tabSpace: 'Pamilya',
    historyTitle: 'Kasaysayan ng Pag-aalaga',
    filterAll: 'Lahat',
    filterProceeding: 'Ginagawa pa',
    filterCompleted: 'Tapos na',
    emptyFilter: 'Wala pang tala dito.',
    statusProceeding: 'Ginagawa pa',
    statusWaiting: 'Naghihintay ng sagot',
    statusDone: 'Tapos na',
    statusTodayDone: 'Tapos Ngayon',
    liveTag: 'Live na Gawain',
    spaceTitle: 'Espasyo ng Pamilya',
    spaceSubtitle: 'Ang Alaga Ngayon ang pangunahing gamit. Nakalaan ang mga modyul na ito para sa hinaharap.',
    notifTitle: 'Mga Abiso',
    notifUnreadFmt: (n) => `${n} hindi pa nababasa`,
    notifMarkAll: 'Markahan lahat',
    notifEmpty: 'Wala pang abiso.',
    askModalTitle: 'Tanungin si Lola',
    askInputLabel: 'Isulat po ang iyong tanong para kay Lola',
    askInputPlaceholder: 'I-type po dito ang tanong (hal. Alin po o saan nakalagay?)',
    askEmptyError: 'Pakisulat po muna ang iyong tanong bago ipadala.',
    askTranslateNote: 'Isasalin ng AI sa Cantonese ang iyong tanong at babasahin nang malakas kay Lola.',
    askCancelBtn: 'Kanselahin',
    askSendBtn: 'Ipadala kay Lola',
    youAskedPrefix: 'Tanong mo:'
  },
  id: {
    guideBtn: 'Panduan',
    guideModalTitle: 'Panduan Singkat untuk Helper',
    guideModalSubtitle: 'Ikuti 3 warna di bawah agar tugas dari Nenek selalu jelas:',
    guideStep1Title: 'Centang kotak jika sudah selesai',
    guideStep1Desc: 'Hijau = Selesai. Salah tekan? Ketuk lagi atau tekan "Batal" kapan saja.',
    guideStep2Title: 'Kurang jelas? Ketuk "Tanya Nenek"',
    guideStep2Desc: 'Kuning = Menunggu. Tugas naik ke atas dan langsung mengirim pertanyaan ke Nenek.',
    guideStep3Title: 'Perhatikan lonceng notifikasi',
    guideStep3Desc: 'Biru = Sedang berjalan. Saat Nenek membalas, jawabannya tampil berwarna hijau.',
    guideCta: 'Mengerti, Mulai',
    legendProceeding: 'Berjalan',
    legendWaiting: 'Menunggu',
    legendDone: 'Selesai / Dijawab',
    tasksHeading: 'Tugas Hari Ini',
    progressFmt: (done, total) => `${done} / ${total} Selesai`,
    askBtn: 'Tanya Nenek',
    askedBtn: 'Menunggu…',
    waitingBadge: 'Menunggu jawaban Nenek',
    undoChip: 'Batal',
    toastDone: 'Ditandai selesai',
    toastUndone: 'Dibatalkan · Kembali ke Berjalan',
    toastUndoBtn: 'Batal',
    unclearHeader: 'Peringatan: Instruksi Kurang Jelas',
    unclearBody: 'Nenek berkata "beli yang itu" tanpa menyebut barangnya. Pastikan dulu dengan Nenek.',
    unclearQuickBtn: 'Tanya Nenek Sekarang',
    tabMain: 'Perawatan',
    tabHistory: 'Riwayat',
    tabSpace: 'Keluarga',
    historyTitle: 'Riwayat Perawatan',
    filterAll: 'Semua',
    filterProceeding: 'Sedang berjalan',
    filterCompleted: 'Selesai',
    emptyFilter: 'Belum ada catatan di sini.',
    statusProceeding: 'Sedang berjalan',
    statusWaiting: 'Menunggu jawaban',
    statusDone: 'Selesai',
    statusTodayDone: 'Selesai Hari Ini',
    liveTag: 'Tugas Aktif',
    spaceTitle: 'Ruang Keluarga',
    spaceSubtitle: 'Menu Perawatan adalah fitur utama. Modul di bawah disiapkan untuk pengembangan berikutnya.',
    notifTitle: 'Notifikasi',
    notifUnreadFmt: (n) => `${n} belum dibaca`,
    notifMarkAll: 'Tandai semua dibaca',
    notifEmpty: 'Belum ada notifikasi.',
    askModalTitle: 'Tanya Nenek',
    askInputLabel: 'Ketik pertanyaan spesifik untuk Nenek',
    askInputPlaceholder: 'Ketik pertanyaan di sini (mis. Merek yang mana atau di mana?)',
    askEmptyError: 'Silakan ketik pertanyaan Anda terlebih dahulu.',
    askTranslateNote: 'AI akan menerjemahkan pertanyaan Anda ke bahasa Kanton dan membacakannya untuk Nenek.',
    askCancelBtn: 'Batal',
    askSendBtn: 'Kirim ke Nenek',
    youAskedPrefix: 'Pertanyaan Anda:'
  }
};

/* ----------------------------------------------------------------------------
   2. SVG ICONS
   ---------------------------------------------------------------------------- */
const ICONS = {
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
    <line x1="8" y1="23" x2="16" y2="23"></line>
  </svg>`,
  stopSquare: `<svg viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="6" width="12" height="12" rx="2.5"></rect>
  </svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>`,
  hospital: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
    <line x1="12" y1="8" x2="12" y2="16"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
  </svg>`,
  umbrella: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"></path>
  </svg>`,
  breakfast: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 11h18v2a8 8 0 0 1-16 0v-2z"></path>
    <line x1="7" y1="6" x2="7" y2="8"></line>
    <line x1="12" y1="5" x2="12" y2="8"></line>
    <line x1="17" y1="6" x2="17" y2="8"></line>
  </svg>`,
  medicine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="4"></rect>
    <line x1="4" y1="12" x2="20" y2="12"></line>
    <circle cx="9" cy="8" r="1"></circle>
    <circle cx="15" cy="16" r="1"></circle>
  </svg>`,
  shopping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>`,
  memory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
  </svg>`,
  photo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>`
};

/* ----------------------------------------------------------------------------
   3. DEMO SAMPLES & SHARED IN-MEMORY STATE
   ---------------------------------------------------------------------------- */
const ELDERLY_VOICE_SAMPLES = [
  {
    text: '聽日下晝要去覆診，記得帶張卡同把遮，仲要早啲起身煮早餐，朝早食兩粒藥',
    createsTask: false
  },
  {
    text: '下晝三點幫我量血壓，同埋記得開抽濕機呀',
    createsTask: true,
    task: {
      icon: 'medicine',
      title: {
        zh: '量血壓並開抽濕機',
        en: 'Check blood pressure & turn on dehumidifier',
        tl: 'Sukatin ang blood pressure at buksan ang dehumidifier',
        id: 'Cek tekanan darah & nyalakan dehumidifier'
      },
      time: {
        zh: '今日下午 3:00',
        en: 'Today, 3:00 PM',
        tl: 'Ngayon, 3:00 PM',
        id: 'Hari ini, 15.00'
      },
      cantoneseQ: '工人姐姐問你：想喺房定係喺廳量血壓呀？',
      heardReply: '「喺客廳梳化坐低量就舒服啲啦」',
      replyText: {
        zh: '長者已回覆：「喺客廳梳化坐低量就舒服啲啦」',
        en: 'Grandma replied: "Sitting on the living room sofa is more comfortable"',
        tl: 'Sagot ni Lola: "Mas komportable po sa sofa sa sala"',
        id: 'Jawaban Nenek: "Lebih nyaman duduk di sofa ruang tamu"'
      }
    }
  }
];

const ELDERLY_HANDWRITE_SAMPLES = [
  {
    text: '記得買一斤菜心同半斤瘦肉，今晚煲湯',
    task: {
      icon: 'shopping',
      title: {
        zh: '買菜心一斤及瘦肉半斤（煲湯）',
        en: 'Buy choy sum & lean pork for soup',
        tl: 'Bumili ng choy sum at karneng baboy para sa sabaw',
        id: 'Beli choy sum & daging babi tanpa lemak untuk sup'
      },
      time: {
        zh: '今日晚餐前',
        en: 'Before dinner today',
        tl: 'Bago maghapunan ngayon',
        id: 'Sebelum makan malam'
      },
      cantoneseQ: '工人姐姐問你：今晚煲湯要落幾多陳皮呀？',
      heardReply: '「落一片細細哋嘅陳皮就夠啦」',
      replyText: {
        zh: '長者已回覆：「落一片細細哋嘅陳皮就夠啦」',
        en: 'Grandma replied: "Just one small piece of dried tangerine peel"',
        tl: 'Sagot ni Lola: "Isang maliit na piraso lang po ng pinatuyong balat ng dalandan"',
        id: 'Jawaban Nenek: "Cukup satu potong kecil kulit jeruk kering"'
      }
    }
  }
];

const state = {
  loggedIn: false,
  accountPhone: '+852 9123 4567',
  role: null, // 'elderly' | 'helper' | 'family'
  activeTab: 'main', // 'main' | 'history' | 'space'
  helperLang: 'en', // 'en' | 'tl' | 'id'
  helperGuideSeen: false,
  historyFilter: 'all', // 'all' | 'proceeding' | 'completed'

  // Elderly state
  ttsEnabled: true,
  elderlyInputMode: 'voice', // 'voice' | 'handwrite'
  qInputMode: 'voice',
  questionDeferred: false,
  voiceSampleIdx: 0,
  hwSampleIdx: 0,
  currentRecognizedText: '',
  currentRecognizedSource: 'voice', // 'voice' | 'handwrite'
  currentRecognizedSample: null,
  currentReplyText: '',
  currentReplySource: 'voice',
  pendingQuestion: null, // { taskId, cantoneseQuestion, heardReply }

  // Core synchronized tasks
  tasks: [
    {
      id: 't1',
      icon: 'hospital',
      title: {
        zh: '聽日下晝覆診（記得帶醫療卡）',
        en: 'Doctor follow-up (bring medical card)',
        tl: 'Check-up sa doktor (dalhin ang medical card)',
        id: 'Kontrol ke dokter (bawa kartu berobat)'
      },
      time: {
        zh: '明日下午',
        en: 'Tomorrow afternoon',
        tl: 'Bukas ng hapon',
        id: 'Besok siang'
      },
      cantoneseQ: '工人姐姐問你：聽日下晝覆診，張醫療卡放咗喺邊呀？',
      heardReply: '「放咗喺廳櫃桶第一個格仔」',
      replyText: {
        zh: '長者已回覆：「放咗喺廳櫃桶第一個格仔」',
        en: 'Grandma replied: "In the first drawer of the living room cabinet"',
        tl: 'Sagot ni Lola: "Nasa unang drawer po ng cabinet sa sala"',
        id: 'Jawaban Nenek: "Di laci pertama lemari ruang tamu"'
      },
      completed: false,
      status: 'normal' // 'normal' | 'waiting' | 'replied'
    },
    {
      id: 't2',
      icon: 'umbrella',
      title: {
        zh: '出街記得帶雨遮',
        en: 'Bring an umbrella',
        tl: 'Magdala ng payong',
        id: 'Bawa payung'
      },
      time: {
        zh: '明日',
        en: 'Tomorrow',
        tl: 'Bukas',
        id: 'Besok'
      },
      cantoneseQ: '工人姐姐問你：聽日出街帶邊把遮好呀？',
      heardReply: '「帶門口藍色嗰把摺遮就得啦」',
      replyText: {
        zh: '長者已回覆：「帶門口藍色嗰把摺遮就得啦」',
        en: 'Grandma replied: "Bring the blue folding umbrella by the door"',
        tl: 'Sagot ni Lola: "Dalhin po ang asul na payong malapit sa pinto"',
        id: 'Jawaban Nenek: "Bawa payung lipat biru di dekat pintu"'
      },
      completed: false,
      status: 'normal'
    },
    {
      id: 't3',
      icon: 'breakfast',
      title: {
        zh: '早啲起身準備早餐',
        en: 'Wake up early and cook breakfast',
        tl: 'Gumising nang maaga at magluto ng almusal',
        id: 'Bangun pagi dan masak sarapan'
      },
      time: {
        zh: '明早',
        en: 'Tomorrow morning',
        tl: 'Bukas ng umaga',
        id: 'Besok pagi'
      },
      cantoneseQ: '工人姐姐問你：聽朝早餐想食麥皮定煮麵呀？',
      heardReply: '「煮碗瘦肉麥皮就夠啦」',
      replyText: {
        zh: '長者已回覆：「煮碗瘦肉麥皮就夠啦」',
        en: 'Grandma replied: "A bowl of lean pork oatmeal is enough"',
        tl: 'Sagot ni Lola: "Isang mangkok lang po ng oatmeal na may baboy"',
        id: 'Jawaban Nenek: "Semangkuk oatmeal daging babi tanpa lemak saja"'
      },
      completed: true,
      status: 'normal'
    },
    {
      id: 't4',
      icon: 'medicine',
      title: {
        zh: '提醒長者朝早食藥（2 粒）',
        en: 'Give morning medicine (2 tablets)',
        tl: 'Painumin ng gamot sa umaga (2 tableta)',
        id: 'Berikan obat pagi (2 tablet)'
      },
      time: {
        zh: '早上',
        en: 'Morning',
        tl: 'Umaga',
        id: 'Pagi hari'
      },
      cantoneseQ: '工人姐姐問你：朝早嗰兩粒藥係飯前定飯後食呀？',
      heardReply: '「食完早餐先食嗰兩粒白色藥」',
      replyText: {
        zh: '長者已回覆：「食完早餐先食嗰兩粒白色藥」',
        en: 'Grandma replied: "Take the 2 white tablets after breakfast"',
        tl: 'Sagot ni Lola: "Inumin po ang 2 puting tableta pagkatapos mag-almusal"',
        id: 'Jawaban Nenek: "Minum 2 tablet putih setelah sarapan"'
      },
      completed: true,
      status: 'normal'
    }
  ],

  // Archive / event log (combined with live proceeding tasks in History Tab)
  historyEvents: [
    {
      id: 'h1',
      state: 'completed',
      dateZh: '尋日 · 15:40',
      date: { en: 'Yesterday · 15:40', tl: 'Kahapon · 15:40', id: 'Kemarin · 15.40' },
      statusZh: '已完成並確認',
      status: { en: 'Completed & Verified', tl: 'Tapos at Kumpirmado', id: 'Selesai & Terverifikasi' },
      quoteZh: '長者語音：「今晚唔好煮牛肉，買條鯇魚蒸，記得薑蔥多啲」',
      summaryZh: '提煉任務：晚餐蒸鯇魚（多薑蔥 · 避開牛肉禁忌）→ 外傭已勾選完成',
      summary: {
        en: 'Extracted: Steam grass carp for dinner (extra ginger/scallion · No beef rule applied) → Checked done',
        tl: 'Gawain: Mag-steam ng isda para sa hapunan (maraming luya at sibuyas · walang baka) → Tapos na',
        id: 'Tugas: Kukus ikan untuk makan malam (ekstra jahe/daun bawang · tanpa daging sapi) → Selesai'
      }
    },
    {
      id: 'h2',
      state: 'completed',
      dateZh: '前日 · 10:15',
      date: { en: '2 Days Ago · 10:15', tl: 'Noong Isang Araw · 10:15', id: '2 Hari Lalu · 10.15' },
      statusZh: '已澄清並完成',
      status: { en: 'Clarified & Completed', tl: 'Nilinaw at Tapos', id: 'Diklarifikasi & Selesai' },
      quoteZh: '長者語音：「落街幫我買返支油」 → 澄清回覆：「要低鈉花生油」',
      summaryZh: '歧義阻斷觸發：外傭點擊發問 → 長者語音回覆具體款式 → 已採購確認',
      summary: {
        en: 'Ambiguity Guard triggered: Helper asked → Grandma replied "Low-sodium peanut oil" → Confirmed',
        tl: 'Nagtanong ang Helper → Sumagot si Lola: "Low-sodium peanut oil" → Kumpirmado',
        id: 'Helper bertanya → Nenek menjawab: "Minyak kacang rendah natrium" → Dikonfirmasi'
      }
    }
  ],

  // Cross-role Notifications
  notifications: [
    {
      id: 'n-init-helper',
      targetRole: 'helper',
      tone: 'amber',
      read: false,
      timeZh: '剛剛',
      time: { en: 'Just now', tl: 'Ngayon lang', id: 'Baru saja' },
      titleZh: '系統提示：待確認指令',
      title: {
        en: 'Alert: Unclear Instruction',
        tl: 'Paalala: Hindi Malinaw na Utos',
        id: 'Peringatan: Instruksi Kurang Jelas'
      },
      bodyZh: '長者曾提及「買嗰隻」，請先點擊 Ask Grandma 確認款式。',
      body: {
        en: 'Grandma said "buy that one". Tap "Ask Grandma Now" below to confirm before buying.',
        tl: 'Sinabi ni Lola "bilhin iyon". I-tap po ang "Tanungin si Lola Ngayon" bago bumili.',
        id: 'Nenek berkata "beli yang itu". Ketuk "Tanya Nenek Sekarang" sebelum membeli.'
      }
    },
    {
      id: 'n-init-family',
      targetRole: 'family',
      tone: 'blue',
      read: false,
      timeZh: '今日 09:30',
      time: { en: 'Today 09:30', tl: 'Ngayon 09:30', id: 'Hari ini 09.30' },
      titleZh: '今日照護摘要已更新',
      title: { en: 'Daily summary updated', tl: 'Na-update ang buod', id: 'Ringkasan harian diperbarui' },
      bodyZh: '已有 2 項指令勾選完成，尚有 2 項進行中，另 1 項系統偵測待澄清。',
      body: {
        en: '2 tasks completed, 2 in progress, and 1 unclear item flagged.',
        tl: '2 tapos, 2 ginagawa pa, 1 kailangang linawin.',
        id: '2 selesai, 2 sedang berjalan, 1 perlu klarifikasi.'
      }
    }
  ]
};

let lastUndoState = null; // { taskId, prevCompleted }
let undoToastTimer = null;
let pushToastTimer = null;
let speakingFallbackTimer = null;
let activeCountdownTimer = null;
let activeProcessingTimer = null;
let activeRecInterval = null;
let audioCtx = null;

/* ----------------------------------------------------------------------------
   4. AUDIO & CANTONESE TTS ENGINE (Soife #9 & #13)
   ---------------------------------------------------------------------------- */
function playChime(type) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const playTone = (freq, startOffset, duration, gainVal = 0.08) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (type === 'start') {
      playTone(520, 0, 0.14);
      playTone(680, 0.09, 0.18);
    } else if (type === 'stop') {
      playTone(620, 0, 0.12);
      playTone(440, 0.09, 0.16);
    } else if (type === 'sent') {
      playTone(523.25, 0, 0.16);
      playTone(659.25, 0.1, 0.18);
      playTone(783.99, 0.2, 0.28, 0.09);
    }
  } catch {
    // Ignore audio context errors on restricted headless browsers
  }
}

function stopSpeaking() {
  if (speakingFallbackTimer) {
    clearTimeout(speakingFallbackTimer);
    speakingFallbackTimer = null;
  }
  const banner = document.getElementById('elderlySpeakingBanner');
  if (banner) banner.classList.add('hidden');
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

function speakCantonese(text, displayLabel = '正在為你讀出內容…') {
  if (!state.ttsEnabled) return;
  stopSpeaking();

  const banner = document.getElementById('elderlySpeakingBanner');
  const label = document.getElementById('elderlySpeakingText');
  if (banner && label) {
    label.textContent = displayLabel;
    banner.classList.remove('hidden');
  }

  // Fallback timer so visual equalizer always clears cleanly even if TTS voices are absent
  const estMs = Math.min(Math.max(text.length * 160, 2200), 7500);
  speakingFallbackTimer = setTimeout(() => {
    if (banner) banner.classList.add('hidden');
    speakingFallbackTimer = null;
  }, estMs);

  try {
    if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices() || [];
      const cantonese =
        voices.find((v) => /zh[-_]HK/i.test(v.lang)) ||
        voices.find((v) => /yue/i.test(v.lang)) ||
        voices.find((v) => /zh[-_]TW/i.test(v.lang)) ||
        voices.find((v) => /^zh/i.test(v.lang));
      if (cantonese) utter.voice = cantonese;
      utter.lang = cantonese ? cantonese.lang : 'zh-HK';
      utter.rate = 0.88;
      utter.pitch = 1.0;
      utter.onend = () => stopSpeaking();
      utter.onerror = () => {
        // Let fallback timer finish gracefully so UI still shows visual feedback
      };
      window.speechSynthesis.speak(utter);
    }
  } catch {
    // Fallback banner remains visible briefly
  }
}

function formatNowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/* ----------------------------------------------------------------------------
   5. TIMER CLEANUP
   ---------------------------------------------------------------------------- */
function clearElderlyTimers() {
  if (activeCountdownTimer) {
    clearInterval(activeCountdownTimer);
    activeCountdownTimer = null;
  }
  if (activeProcessingTimer) {
    clearTimeout(activeProcessingTimer);
    activeProcessingTimer = null;
  }
  if (activeRecInterval) {
    clearInterval(activeRecInterval);
    activeRecInterval = null;
  }
  mainRecController.resetVisual();
  qRecController.resetVisual();
  stopSpeaking();
}

/* ----------------------------------------------------------------------------
   6. NOTIFICATION ENGINE (Soife #3)
   ---------------------------------------------------------------------------- */
function getUnreadCountForRole(role) {
  return state.notifications.filter((n) => n.targetRole === role && !n.read).length;
}

function updateNotificationIndicators() {
  ['elderly', 'helper', 'family'].forEach((r) => {
    const count = getUnreadCountForRole(r);
    const pillDot = document.getElementById(`dot-${r}`);
    const roleBadge = document.getElementById(`roleBadge-${r}`);
    if (pillDot) pillDot.classList.toggle('hidden', count === 0);
    if (roleBadge) {
      roleBadge.textContent = String(count);
      roleBadge.classList.toggle('hidden', count === 0);
    }
  });

  const bellBadge = document.getElementById('notifBadge');
  if (state.role && bellBadge) {
    const currentCount = getUnreadCountForRole(state.role);
    bellBadge.textContent = String(currentCount);
    bellBadge.classList.toggle('hidden', currentCount === 0);
  }
}

function showPushToast(title, body, tone = 'blue') {
  const toast = document.getElementById('pushToast');
  const iconEl = document.getElementById('pushToastIcon');
  const titleEl = document.getElementById('pushToastTitle');
  const bodyEl = document.getElementById('pushToastBody');

  if (pushToastTimer) clearTimeout(pushToastTimer);

  toast.classList.remove('hidden', 'toast-amber', 'toast-green');
  if (tone === 'amber') toast.classList.add('toast-amber');
  if (tone === 'green') toast.classList.add('toast-green');

  iconEl.innerHTML = ICONS.bell;
  titleEl.textContent = title;
  bodyEl.textContent = body;

  pushToastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 4200);
}

function addNotification({ targetRole, tone = 'blue', titleZh, title, bodyZh, body }) {
  const nowStr = formatNowTime();
  const notif = {
    id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    targetRole,
    tone,
    read: false,
    timeZh: `剛剛 ${nowStr}`,
    time: { en: `Just now · ${nowStr}`, tl: `Ngayon lang · ${nowStr}`, id: `Baru saja · ${nowStr}` },
    titleZh,
    title: title || { en: titleZh, tl: titleZh, id: titleZh },
    bodyZh,
    body: body || { en: bodyZh, tl: bodyZh, id: bodyZh }
  };
  state.notifications.unshift(notif);
  updateNotificationIndicators();
  return notif;
}

function renderNotifDrawer() {
  const isHelper = state.role === 'helper';
  const dict = I18N[state.helperLang];
  const roleNotifs = state.notifications.filter((n) => n.targetRole === state.role);
  const unread = roleNotifs.filter((n) => !n.read).length;

  document.getElementById('notifModalTitle').textContent = isHelper ? dict.notifTitle : '通知中心';
  document.getElementById('notifSubtitleText').textContent = isHelper
    ? dict.notifUnreadFmt(unread)
    : `${unread} 則未讀`;
  document.getElementById('markAllReadBtn').textContent = isHelper
    ? dict.notifMarkAll
    : '全部標為已讀';

  const list = document.getElementById('notifListContainer');
  list.innerHTML = '';

  if (roleNotifs.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-box';
    empty.textContent = isHelper ? dict.notifEmpty : '暫時未有新通知。';
    list.appendChild(empty);
    return;
  }

  roleNotifs.forEach((n) => {
    const item = document.createElement('div');
    item.className =
      'notif-item' +
      (n.read ? '' : ' unread') +
      (n.tone === 'amber' ? ' tone-amber' : n.tone === 'green' ? ' tone-green' : '');

    const titleText = isHelper ? n.title[state.helperLang] : n.titleZh;
    const bodyText = isHelper ? n.body[state.helperLang] : n.bodyZh;
    const timeText = isHelper ? n.time[state.helperLang] : n.timeZh;

    item.innerHTML = `
      <span class="notif-dot-col" aria-hidden="true"></span>
      <div class="notif-item-body">
        <div class="notif-item-title">${escapeHtml(titleText)}</div>
        <div class="notif-item-text">${escapeHtml(bodyText)}</div>
        <div class="notif-item-time">${escapeHtml(timeText)}</div>
      </div>
    `;
    item.addEventListener('click', () => {
      n.read = true;
      updateNotificationIndicators();
      renderNotifDrawer();
    });
    list.appendChild(item);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ----------------------------------------------------------------------------
   7. LOGIN & TERMS SCREEN (Soife #7)
   ---------------------------------------------------------------------------- */
const screenLogin = document.getElementById('screen-login');
const screenRoles = document.getElementById('screen-roles');
const screenWorkspace = document.getElementById('screen-workspace');
const topBar = document.getElementById('topBar');

const termsModal = document.getElementById('termsModal');
const termsCheckbox = document.getElementById('termsCheckbox');
const termsBox = document.getElementById('termsBox');
const termsErrorMsg = document.getElementById('termsErrorMsg');

document.querySelectorAll('[data-open-terms]').forEach((btn) => {
  btn.addEventListener('click', () => {
    termsModal.classList.remove('hidden');
  });
});

document.getElementById('closeTermsXBtn').addEventListener('click', () => {
  termsModal.classList.add('hidden');
});

document.getElementById('acceptTermsBtn').addEventListener('click', () => {
  termsCheckbox.checked = true;
  termsBox.classList.remove('terms-invalid');
  termsErrorMsg.classList.add('hidden');
  termsModal.classList.add('hidden');
});

termsCheckbox.addEventListener('change', () => {
  if (termsCheckbox.checked) {
    termsBox.classList.remove('terms-invalid');
    termsErrorMsg.classList.add('hidden');
  }
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!termsCheckbox.checked) {
    termsBox.classList.add('terms-invalid');
    termsErrorMsg.classList.remove('hidden');
    return;
  }

  const acc = document.getElementById('loginAccountInput').value.trim();
  state.accountPhone = acc || '+852 9123 4567';
  state.loggedIn = true;
  document.getElementById('familyAccountChip').textContent = `陳氏家庭 · ${state.accountPhone}`;

  screenLogin.classList.add('hidden');
  screenRoles.classList.remove('hidden');
  document.getElementById('appShell').classList.remove('has-topbar');
  updateNotificationIndicators();
  showPushToast('登入成功', '已進入陳氏家庭照護空間（演示模式）', 'green');
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  clearElderlyTimers();
  state.loggedIn = false;
  state.role = null;
  topBar.classList.add('hidden');
  document.getElementById('appShell').classList.remove('has-topbar');
  screenWorkspace.classList.add('hidden');
  screenRoles.classList.add('hidden');
  screenLogin.classList.remove('hidden');
});

/* ----------------------------------------------------------------------------
   8. NAVIGATION (Roles & Bottom Tabs)
   ---------------------------------------------------------------------------- */
const viewElderly = document.getElementById('view-elderly');
const viewHelper = document.getElementById('view-helper');
const viewFamily = document.getElementById('view-family');

function enterRole(role) {
  clearElderlyTimers();
  hideUndoToast();

  state.role = role;
  state.activeTab = 'main';
  if (role === 'elderly' && state.pendingQuestion) {
    state.questionDeferred = false;
  }

  screenRoles.classList.add('hidden');
  screenWorkspace.classList.remove('hidden');
  topBar.classList.remove('hidden');
  document.getElementById('appShell').classList.add('has-topbar');

  document.querySelectorAll('.role-pill-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.role === role);
  });

  switchTab('main');
  updateNotificationIndicators();

  // Trigger push toast preview for unread notifications on entering a role
  const unreadNotif = state.notifications.find((n) => n.targetRole === role && !n.read);
  if (unreadNotif && !(role === 'helper' && !state.helperGuideSeen)) {
    const isH = role === 'helper';
    showPushToast(
      isH ? unreadNotif.title[state.helperLang] : unreadNotif.titleZh,
      isH ? unreadNotif.body[state.helperLang] : unreadNotif.bodyZh,
      unreadNotif.tone
    );
  }

  // First time entering Helper view: show clear instruction guide popup (Soife #2)
  if (role === 'helper' && !state.helperGuideSeen) {
    state.helperGuideSeen = true;
    openHelperGuideModal();
  }
}

function returnToRoleHome() {
  clearElderlyTimers();
  hideUndoToast();
  state.role = null;
  topBar.classList.add('hidden');
  document.getElementById('appShell').classList.remove('has-topbar');
  screenWorkspace.classList.add('hidden');
  screenRoles.classList.remove('hidden');
  updateNotificationIndicators();
}

function switchTab(tabName) {
  clearElderlyTimers();
  state.activeTab = tabName;

  document.querySelectorAll('.bottom-tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });

  updateLocalizedChrome();

  if (tabName === 'main') {
    viewElderly.classList.toggle('hidden', state.role !== 'elderly');
    viewHelper.classList.toggle('hidden', state.role !== 'helper');
    viewFamily.classList.toggle('hidden', state.role !== 'family');

    if (state.role === 'elderly') renderElderlyScreen();
    if (state.role === 'helper') renderHelperScreen();
    if (state.role === 'family') renderFamilyScreen();
  } else if (tabName === 'history') {
    renderHistoryTab();
  } else if (tabName === 'space') {
    renderSpaceTab();
  }
}

function updateLocalizedChrome() {
  const isHelper = state.role === 'helper';
  const dict = I18N[state.helperLang];

  document.getElementById('tabLabelMain').textContent = isHelper ? dict.tabMain : '今日照護';
  document.getElementById('tabLabelHistory').textContent = isHelper ? dict.tabHistory : '歷史紀錄';
  document.getElementById('tabLabelSpace').textContent = isHelper ? dict.tabSpace : '家庭空間';

  const helperPillLabel = document.querySelector('.role-pill-btn[data-role="helper"] span:first-child');
  if (helperPillLabel) {
    helperPillLabel.textContent = state.role === 'family' ? '外傭' : 'Helper';
  }
}

document.querySelectorAll('[data-select-role]').forEach((btn) => {
  btn.addEventListener('click', () => enterRole(btn.dataset.selectRole));
});
document.querySelectorAll('.role-pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => enterRole(btn.dataset.role));
});
document.getElementById('goHomeBtn').addEventListener('click', returnToRoleHome);
document.querySelectorAll('.bottom-tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// Notification Bell & Drawer
document.getElementById('notifBellBtn').addEventListener('click', () => {
  renderNotifDrawer();
  document.getElementById('notifModal').classList.remove('hidden');
});
document.getElementById('closeNotifXBtn').addEventListener('click', () => {
  document.getElementById('notifModal').classList.add('hidden');
});
document.getElementById('markAllReadBtn').addEventListener('click', () => {
  state.notifications.forEach((n) => {
    if (n.targetRole === state.role) n.read = true;
  });
  updateNotificationIndicators();
  renderNotifDrawer();
});
document.getElementById('pushToastClose').addEventListener('click', () => {
  document.getElementById('pushToast').classList.add('hidden');
});

/* ----------------------------------------------------------------------------
   9. HANDWRITING CANVAS ENGINE (Soife #8)
   ---------------------------------------------------------------------------- */
function setupHandwritingPad({ canvasId, wrapId, watermarkId, strokeInfoId, errorId }) {
  const canvas = document.getElementById(canvasId);
  const wrap = document.getElementById(wrapId);
  const watermark = document.getElementById(watermarkId);
  const strokeInfo = document.getElementById(strokeInfoId);
  const errorEl = document.getElementById(errorId);
  const ctx = canvas.getContext('2d');

  let drawing = false;
  let strokeCount = 0;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const w = Math.max(rect.width, 240);
    const h = Math.max(rect.height, 180);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#261D19';
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function onDown(e) {
    e.preventDefault();
    if (canvas.width === 0) resize();
    drawing = true;
    const p = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 0.1, p.y + 0.1);
    ctx.stroke();
    strokeCount += 1;
    watermark.classList.add('hidden');
    errorEl.classList.add('hidden');
    strokeInfo.textContent = `已書寫 ${strokeCount} 筆`;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    }
  }

  function onMove(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = getPoint(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function onUp() {
    if (!drawing) return;
    drawing = false;
    ctx.closePath();
  }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  return {
    prepare() {
      requestAnimationFrame(() => resize());
    },
    clear() {
      resize();
      strokeCount = 0;
      watermark.classList.remove('hidden');
      errorEl.classList.add('hidden');
      strokeInfo.textContent = '未開始書寫';
    },
    hasStrokes() {
      return strokeCount > 0;
    },
    showEmptyError() {
      errorEl.classList.remove('hidden');
    }
  };
}

const mainPad = setupHandwritingPad({
  canvasId: 'mainHandwriteCanvas',
  wrapId: 'mainCanvasWrap',
  watermarkId: 'mainCanvasWatermark',
  strokeInfoId: 'mainStrokeInfo',
  errorId: 'mainHwError'
});

const qPad = setupHandwritingPad({
  canvasId: 'qHandwriteCanvas',
  wrapId: 'qCanvasWrap',
  watermarkId: 'qCanvasWatermark',
  strokeInfoId: 'qStrokeInfo',
  errorId: 'qHwError'
});

/* ----------------------------------------------------------------------------
   10. TAP-TO-START / TAP-TO-STOP RECORD CONTROLLER (Soife #10)
   ---------------------------------------------------------------------------- */
function createTapRecordController({
  btnId,
  ringId,
  iconId,
  labelId,
  hintId,
  timerId,
  waveId,
  promptId,
  idleLabel,
  idleHint,
  idlePrompt,
  onStop
}) {
  const btn = document.getElementById(btnId);
  const ring = document.getElementById(ringId);
  const iconEl = document.getElementById(iconId);
  const labelEl = document.getElementById(labelId);
  const hintEl = document.getElementById(hintId);
  const timerEl = document.getElementById(timerId);
  const waveEl = waveId ? document.getElementById(waveId) : null;
  const promptEl = promptId ? document.getElementById(promptId) : null;

  let isRecording = false;
  let seconds = 0;

  function renderIdle() {
    isRecording = false;
    seconds = 0;
    ring.classList.remove('recording');
    btn.classList.remove('recording');
    btn.setAttribute('aria-pressed', 'false');
    iconEl.innerHTML = ICONS.mic;
    labelEl.textContent = idleLabel;
    hintEl.textContent = idleHint;
    if (timerEl) {
      timerEl.classList.add('hidden');
      timerEl.textContent = '00:00';
    }
    if (waveEl) waveEl.classList.add('hidden');
    if (promptEl && idlePrompt) promptEl.textContent = idlePrompt;
  }

  btn.addEventListener('click', () => {
    if (!isRecording) {
      // First tap: START recording
      stopSpeaking();
      playChime('start');
      isRecording = true;
      seconds = 0;
      ring.classList.add('recording');
      btn.classList.add('recording');
      btn.setAttribute('aria-pressed', 'true');
      iconEl.innerHTML = ICONS.stopSquare;
      labelEl.innerHTML = '再按一下<br />停止';
      hintEl.textContent = '正在錄音… 講完請再按一下中間停止';
      if (promptEl) promptEl.textContent = '我聽緊你講嘢…';
      if (timerEl) {
        timerEl.textContent = '00:00';
        timerEl.classList.remove('hidden');
      }
      if (waveEl) waveEl.classList.remove('hidden');

      if (activeRecInterval) clearInterval(activeRecInterval);
      activeRecInterval = setInterval(() => {
        seconds += 1;
        const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
        const ss = String(seconds % 60).padStart(2, '0');
        if (timerEl) timerEl.textContent = `${mm}:${ss}`;
      }, 1000);
    } else {
      // Second tap: STOP recording
      playChime('stop');
      if (activeRecInterval) {
        clearInterval(activeRecInterval);
        activeRecInterval = null;
      }
      renderIdle();
      onStop();
    }
  });

  renderIdle();

  return {
    resetVisual: renderIdle
  };
}

const mainRecController = createTapRecordController({
  btnId: 'mainRecordBtn',
  ringId: 'mainRecordRing',
  iconId: 'mainRecordIcon',
  labelId: 'mainRecordLabel',
  hintId: 'mainRecordHint',
  timerId: 'mainRecTimer',
  waveId: 'mainWaveBars',
  promptId: 'mainRecPrompt',
  idleLabel: '點一下說話',
  idleHint: '點一下開始錄音',
  idlePrompt: '有咩想交代工人姐姐？',
  onStop: () => beginElderlyRecognition('voice')
});

const qRecController = createTapRecordController({
  btnId: 'qRecordBtn',
  ringId: 'qRecordRing',
  iconId: 'qRecordIcon',
  labelId: 'qRecordLabel',
  hintId: 'qRecordHint',
  timerId: 'qRecTimer',
  waveId: null,
  promptId: null,
  idleLabel: '點一下答覆',
  idleHint: '點一下開始，講完再按停止',
  idlePrompt: null,
  onStop: () => beginQuestionRecognition('voice')
});

/* ----------------------------------------------------------------------------
   11. ELDERLY VIEW LOGIC (Direct Popup + Voice/Handwrite + Readback + 5s Sent)
   ---------------------------------------------------------------------------- */
const elderlyMainMode = document.getElementById('elderlyMainMode');
const elderlyDirectQuestionMode = document.getElementById('elderlyDirectQuestionMode');
const elderlyPendingBanner = document.getElementById('elderlyPendingBanner');

// TTS Toggle & Verbal Guide Button
const ttsToggleBtn = document.getElementById('ttsToggleBtn');
const ttsToggleLabel = document.getElementById('ttsToggleLabel');
ttsToggleBtn.addEventListener('click', () => {
  state.ttsEnabled = !state.ttsEnabled;
  ttsToggleBtn.classList.toggle('active', state.ttsEnabled);
  ttsToggleBtn.setAttribute('aria-pressed', String(state.ttsEnabled));
  ttsToggleLabel.textContent = state.ttsEnabled ? '語音朗讀：開' : '語音朗讀：關';
  if (!state.ttsEnabled) stopSpeaking();
});

document.getElementById('elderlyListenGuideBtn').addEventListener('click', () => {
  if (!state.ttsEnabled) {
    state.ttsEnabled = true;
    ttsToggleBtn.classList.add('active');
    ttsToggleBtn.setAttribute('aria-pressed', 'true');
    ttsToggleLabel.textContent = '語音朗讀：開';
  }
  const msg = state.pendingQuestion && !state.questionDeferred
    ? `${state.pendingQuestion.cantoneseQuestion}。點一下中間大圓掣開始講，講完再按一下停止。`
    : '點一下中間大圓掣開始錄音，講完再按一下停止。你亦可以揀右上角手寫輸入。';
  speakCantonese(msg, '正在播放操作指引…');
});

function renderElderlyScreen() {
  clearElderlyTimers();

  // Direct Full-Screen Popup whenever Helper asked a question (Maggie #5)
  if (state.pendingQuestion && !state.questionDeferred) {
    elderlyMainMode.classList.add('hidden');
    elderlyPendingBanner.classList.add('hidden');
    elderlyDirectQuestionMode.classList.remove('hidden');

    document.getElementById('elderlyDynamicQuestionText').textContent =
      state.pendingQuestion.cantoneseQuestion;
    document.getElementById('elderlyDemoOriginNote').classList.toggle(
      'hidden',
      !state.pendingQuestion.isCustomTyped
    );

    showQuestionInputStage(state.qInputMode);
    // Auto-read question aloud so non-literate elderly hear immediately (Soife #9 & #13)
    speakCantonese(
      `${state.pendingQuestion.cantoneseQuestion}。點一下中間掣開始講，講完再按一下停止。`,
      '正在為你讀出問題…'
    );
    return;
  }

  elderlyDirectQuestionMode.classList.add('hidden');
  elderlyMainMode.classList.remove('hidden');
  elderlyPendingBanner.classList.toggle('hidden', !state.pendingQuestion);

  showElderlyMainInputStage(state.elderlyInputMode);
}

elderlyPendingBanner.addEventListener('click', () => {
  state.questionDeferred = false;
  renderElderlyScreen();
});

document.getElementById('deferQuestionBtn').addEventListener('click', () => {
  state.questionDeferred = true;
  renderElderlyScreen();
});

// Input Mode Switchers (Voice vs Handwriting)
document.querySelectorAll('[data-elderly-input]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.elderlyInputMode = btn.dataset.elderlyInput;
    showElderlyMainInputStage(state.elderlyInputMode);
  });
});

document.querySelectorAll('[data-q-input]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.qInputMode = btn.dataset.qInput;
    showQuestionInputStage(state.qInputMode);
  });
});

function showElderlyMainInputStage(mode) {
  clearElderlyTimers();
  document.getElementById('elderlyInputSwitcher').classList.remove('hidden');
  document.querySelectorAll('[data-elderly-input]').forEach((b) => {
    const active = b.dataset.elderlyInput === mode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });

  document.getElementById('elderlyVoiceBox').classList.toggle('hidden', mode !== 'voice');
  document.getElementById('elderlyHandwriteBox').classList.toggle('hidden', mode !== 'handwrite');
  document.getElementById('elderlyProcessingBox').classList.add('hidden');
  document.getElementById('elderlyConfirmBox').classList.add('hidden');
  document.getElementById('elderlySentBox').classList.add('hidden');

  if (mode === 'handwrite') {
    mainPad.prepare();
    mainPad.clear();
  }
}

function showQuestionInputStage(mode) {
  clearElderlyTimers();
  document.getElementById('qInputSwitcher').classList.remove('hidden');
  document.querySelectorAll('[data-q-input]').forEach((b) => {
    const active = b.dataset.qInput === mode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });

  document.getElementById('qVoiceBox').classList.toggle('hidden', mode !== 'voice');
  document.getElementById('qHandwriteBox').classList.toggle('hidden', mode !== 'handwrite');
  document.getElementById('qProcessingBox').classList.add('hidden');
  document.getElementById('qConfirmBox').classList.add('hidden');
  document.getElementById('qSentBox').classList.add('hidden');
  document.getElementById('deferQuestionBtn').classList.remove('hidden');

  if (mode === 'handwrite') {
    qPad.prepare();
    qPad.clear();
  }
}

// Handwriting pad buttons
document.getElementById('mainClearCanvasBtn').addEventListener('click', () => mainPad.clear());
document.getElementById('mainRecognizeCanvasBtn').addEventListener('click', () => {
  if (!mainPad.hasStrokes()) {
    mainPad.showEmptyError();
    speakCantonese('請先喺白格入面寫字呀', '提提你：請先寫字');
    return;
  }
  beginElderlyRecognition('handwrite');
});

document.getElementById('qClearCanvasBtn').addEventListener('click', () => qPad.clear());
document.getElementById('qRecognizeCanvasBtn').addEventListener('click', () => {
  if (!qPad.hasStrokes()) {
    qPad.showEmptyError();
    speakCantonese('請先喺白格入面寫低答覆呀', '提提你：請先寫字');
    return;
  }
  beginQuestionRecognition('handwrite');
});

// Recognition -> Auto Voice Readback Confirmation Card (Soife #13)
function beginElderlyRecognition(source) {
  state.currentRecognizedSource = source;
  document.getElementById('elderlyInputSwitcher').classList.add('hidden');
  document.getElementById('elderlyVoiceBox').classList.add('hidden');
  document.getElementById('elderlyHandwriteBox').classList.add('hidden');
  document.getElementById('elderlyProcessingBox').classList.remove('hidden');
  document.getElementById('elderlyProcessingText').textContent =
    source === 'handwrite' ? '正在辨識你寫嘅字…' : '正在聽清楚你講咩…';

  activeProcessingTimer = setTimeout(() => {
    let sample;
    if (source === 'handwrite') {
      sample = ELDERLY_HANDWRITE_SAMPLES[state.hwSampleIdx % ELDERLY_HANDWRITE_SAMPLES.length];
      state.hwSampleIdx += 1;
    } else {
      sample = ELDERLY_VOICE_SAMPLES[state.voiceSampleIdx % ELDERLY_VOICE_SAMPLES.length];
      state.voiceSampleIdx += 1;
    }
    state.currentRecognizedText = sample.text;
    state.currentRecognizedSample = sample;

    document.getElementById('elderlyProcessingBox').classList.add('hidden');
    document.getElementById('elderlyConfirmBox').classList.remove('hidden');
    document.getElementById('elderlyConfirmHeader').textContent =
      source === 'handwrite' ? '我睇到的手寫指令' : '我聽到的指令';
    document.getElementById('elderlyConfirmText').textContent = `「${sample.text}」`;
    document.getElementById('elderlyRetryBtn').textContent =
      source === 'handwrite' ? '↻ 再寫過' : '↻ 講多次';

    speakCantonese(`我聽到你話：${sample.text}。啱唔啱呀？`, '正在為你讀出識別內容…');
  }, 1300);
}

document.getElementById('elderlyReplayConfirmBtn').addEventListener('click', () => {
  speakCantonese(`我聽到你話：${state.currentRecognizedText}`, '正在重播識別內容…');
});

document.getElementById('elderlyRetryBtn').addEventListener('click', () => {
  showElderlyMainInputStage(state.elderlyInputMode);
});

// Dedicated 5-Second Countdown Confirmation Screen (Soife #12)
function startFiveSecondCountdown({ textElId, barElId, onDone }) {
  const textEl = document.getElementById(textElId);
  const barEl = document.getElementById(barElId);
  let remaining = 5;

  textEl.textContent = `5 秒後自動返回主畫面`;
  barEl.style.transition = 'none';
  barEl.style.width = '100%';
  // Force reflow before starting smooth 5s shrink
  void barEl.offsetWidth;
  barEl.style.transition = 'width 5s linear';
  barEl.style.width = '0%';

  if (activeCountdownTimer) clearInterval(activeCountdownTimer);
  activeCountdownTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(activeCountdownTimer);
      activeCountdownTimer = null;
      onDone();
    } else {
      textEl.textContent = `${remaining} 秒後自動返回主畫面`;
    }
  }, 1000);
}

document.getElementById('elderlyConfirmSendBtn').addEventListener('click', () => {
  playChime('sent');
  const txt = state.currentRecognizedText;
  const srcLabel = state.currentRecognizedSource === 'handwrite' ? '手寫' : '語音';

  // If sample creates a new task, add it live across Helper / Family / History
  if (state.currentRecognizedSample && state.currentRecognizedSample.task) {
    const tDef = state.currentRecognizedSample.task;
    state.tasks.unshift({
      id: `t-live-${Date.now()}`,
      icon: tDef.icon,
      title: tDef.title,
      time: tDef.time,
      cantoneseQ: tDef.cantoneseQ,
      heardReply: tDef.heardReply,
      replyText: tDef.replyText,
      completed: false,
      status: 'normal'
    });
  }

  state.historyEvents.unshift({
    id: `h-${Date.now()}`,
    state: 'proceeding',
    dateZh: `今日 ${formatNowTime()} · ${srcLabel}新指令`,
    date: {
      en: `Today ${formatNowTime()} · New ${state.currentRecognizedSource === 'handwrite' ? 'Handwritten' : 'Voice'}`,
      tl: `Ngayon ${formatNowTime()} · Bagong Utos`,
      id: `Hari ini ${formatNowTime()} · Instruksi Baru`
    },
    statusZh: '已傳送 · 進行中',
    status: { en: 'Sent · In Progress', tl: 'Naipadala · Ginagawa', id: 'Terkirim · Berjalan' },
    quoteZh: `長者${srcLabel}：「${txt}」`,
    summaryZh: '已同步至外傭端及家人端，等待工人姐姐執行。',
    summary: {
      en: 'Synced to Helper & Family screens. Waiting for helper to complete.',
      tl: 'Naipadala na po sa Helper at Pamilya.',
      id: 'Tersinkron ke layar Helper & Keluarga.'
    }
  });

  addNotification({
    targetRole: 'helper',
    tone: 'blue',
    titleZh: '長者發出了新指令',
    title: {
      en: 'New instruction from Grandma',
      tl: 'Bagong utos mula kay Lola',
      id: 'Instruksi baru dari Nenek'
    },
    bodyZh: txt,
    body: {
      en: `Grandma sent a ${state.currentRecognizedSource} instruction: "${txt}"`,
      tl: `Nagpadala si Lola ng bagong utos: "${txt}"`,
      id: `Nenek mengirim instruksi baru: "${txt}"`
    }
  });

  addNotification({
    targetRole: 'family',
    tone: 'blue',
    titleZh: `長者發出新${srcLabel}指令`,
    bodyZh: `內容：「${txt}」，已即時同步給外傭。`
  });

  document.getElementById('elderlyConfirmBox').classList.add('hidden');
  document.getElementById('elderlySentBox').classList.remove('hidden');
  document.getElementById('elderlySentTitle').textContent = '已傳送畀工人姐姐！';
  document.getElementById('elderlySentQuote').textContent = `「${txt}」`;

  speakCantonese('已經幫你傳送畀工人姐姐啦', '已傳送完成');
  startFiveSecondCountdown({
    textElId: 'elderlyCountdownText',
    barElId: 'elderlyCountdownBar',
    onDone: () => renderElderlyScreen()
  });
});

document.getElementById('elderlySentReturnBtn').addEventListener('click', () => {
  renderElderlyScreen();
});

// Direct Question Popup Reply Flow
document.getElementById('qReplayQuestionBtn').addEventListener('click', () => {
  if (state.pendingQuestion) {
    speakCantonese(state.pendingQuestion.cantoneseQuestion, '正在重播工人姐姐的問題…');
  }
});

function beginQuestionRecognition(source) {
  state.currentReplySource = source;
  document.getElementById('qInputSwitcher').classList.add('hidden');
  document.getElementById('qVoiceBox').classList.add('hidden');
  document.getElementById('qHandwriteBox').classList.add('hidden');
  document.getElementById('qProcessingBox').classList.remove('hidden');
  document.getElementById('qProcessingText').textContent =
    source === 'handwrite' ? '正在辨識你寫嘅答覆…' : '正在聽清楚你嘅答覆…';

  activeProcessingTimer = setTimeout(() => {
    const reply = state.pendingQuestion ? state.pendingQuestion.heardReply : '「係綠色包裝嗰隻豉油」';
    state.currentReplyText = reply;

    document.getElementById('qProcessingBox').classList.add('hidden');
    document.getElementById('qConfirmBox').classList.remove('hidden');
    document.getElementById('qConfirmHeader').textContent =
      source === 'handwrite' ? '我睇到的手寫答覆' : '我聽到你講';
    document.getElementById('qHeardReplyText').textContent = reply;
    document.getElementById('qRetryBtn').textContent = source === 'handwrite' ? '↻ 再寫過' : '↻ 講多次';

    speakCantonese(`你嘅答覆係：${reply.replace(/[「」]/g, '')}。傳送唔傳送？`, '正在為你讀出答覆…');
  }, 1200);
}

document.getElementById('qReplayReplyBtn').addEventListener('click', () => {
  speakCantonese(`你嘅答覆係：${state.currentReplyText.replace(/[「」]/g, '')}`, '正在重播你的答覆…');
});

document.getElementById('qRetryBtn').addEventListener('click', () => {
  showQuestionInputStage(state.qInputMode);
});

document.getElementById('qSendBtn').addEventListener('click', () => {
  playChime('sent');
  const q = state.pendingQuestion;
  const replyText = state.currentReplyText || (q ? q.heardReply : '「係綠色包裝嗰隻豉油」');

  if (q) {
    const targetTask = state.tasks.find((item) => item.id === q.taskId);
    if (targetTask) {
      targetTask.status = 'replied';
      addNotification({
        targetRole: 'helper',
        tone: 'green',
        titleZh: '長者已回覆你的提問',
        title: {
          en: 'Grandma replied to your question!',
          tl: 'Sumagot na po si Lola!',
          id: 'Nenek sudah membalas!'
        },
        bodyZh: targetTask.replyText.zh,
        body: {
          en: targetTask.replyText.en,
          tl: targetTask.replyText.tl,
          id: targetTask.replyText.id
        }
      });
      addNotification({
        targetRole: 'family',
        tone: 'green',
        titleZh: '外傭提問已獲長者澄清',
        bodyZh: `${targetTask.title.zh} — ${targetTask.replyText.zh}`
      });
    }

    state.historyEvents.unshift({
      id: `h-reply-${Date.now()}`,
      state: 'completed',
      dateZh: `今日 ${formatNowTime()} · 即時澄清`,
      date: {
        en: `Today ${formatNowTime()} · Clarified`,
        tl: `Ngayon ${formatNowTime()} · Nilinaw`,
        id: `Hari ini ${formatNowTime()} · Diklarifikasi`
      },
      statusZh: '已回覆外傭',
      status: { en: 'Replied to Helper', tl: 'Nasagot na po', id: 'Sudah Dijawab' },
      quoteZh: `${q.cantoneseQuestion} → ${replyText}`,
      summaryZh: '已完成語音/手寫澄清，並即時同步到外傭端任務清單。',
      summary: {
        en: 'Clarification completed and synced to the helper checklist.',
        tl: 'Naipadala na po ang sagot sa listahan ng gawain.',
        id: 'Klarifikasi selesai dan tersinkron ke daftar tugas.'
      }
    });
    state.pendingQuestion = null;
    state.questionDeferred = false;
  }

  document.getElementById('qConfirmBox').classList.add('hidden');
  document.getElementById('qSentBox').classList.remove('hidden');
  document.getElementById('deferQuestionBtn').classList.add('hidden');
  document.getElementById('qSentQuote').textContent = replyText;

  speakCantonese('已經幫你回覆工人姐姐啦', '已回覆完成');
  startFiveSecondCountdown({
    textElId: 'qCountdownText',
    barElId: 'qCountdownBar',
    onDone: () => renderElderlyScreen()
  });
});

document.getElementById('qSentReturnBtn').addEventListener('click', () => {
  renderElderlyScreen();
});

/* ----------------------------------------------------------------------------
   12. HELPER VIEW LOGIC (Modal Guide, Proofread i18n, Undoable Checklist)
   ---------------------------------------------------------------------------- */
const helperGuideModal = document.getElementById('helperGuideModal');

function openHelperGuideModal() {
  syncHelperGuideModalText();
  helperGuideModal.classList.remove('hidden');
}

function syncHelperGuideModalText() {
  const dict = I18N[state.helperLang];
  document.getElementById('guideModalTitle').textContent = dict.guideModalTitle;
  document.getElementById('guideModalSubtitle').textContent = dict.guideModalSubtitle;
  document.getElementById('guideStep1Title').textContent = dict.guideStep1Title;
  document.getElementById('guideStep1Desc').textContent = dict.guideStep1Desc;
  document.getElementById('guideStep2Title').textContent = dict.guideStep2Title;
  document.getElementById('guideStep2Desc').textContent = dict.guideStep2Desc;
  document.getElementById('guideStep3Title').textContent = dict.guideStep3Title;
  document.getElementById('guideStep3Desc').textContent = dict.guideStep3Desc;
  document.getElementById('closeHelperGuideBtn').textContent = dict.guideCta;

  document.querySelectorAll('.mini-lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === state.helperLang);
  });
}

function setHelperLanguage(lang) {
  hideUndoToast();
  state.helperLang = lang;
  document.querySelectorAll('.lang-btn, .mini-lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  syncHelperGuideModalText();
  syncAskModalText();
  updateLocalizedChrome();
  if (state.role === 'helper') {
    if (state.activeTab === 'main') renderHelperScreen();
    if (state.activeTab === 'history') renderHistoryTab();
    if (state.activeTab === 'space') renderSpaceTab();
  }
}

document.querySelectorAll('.lang-btn, .mini-lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setHelperLanguage(btn.dataset.lang));
});

document.getElementById('openHelperGuideBtn').addEventListener('click', openHelperGuideModal);
document.getElementById('closeHelperGuideBtn').addEventListener('click', () => {
  helperGuideModal.classList.add('hidden');
});

function hideUndoToast() {
  if (undoToastTimer) {
    clearTimeout(undoToastTimer);
    undoToastTimer = null;
  }
  document.getElementById('undoToast').classList.add('hidden');
}

function showUndoToast(message, showUndoBtn = true) {
  const toast = document.getElementById('undoToast');
  const textEl = document.getElementById('undoToastText');
  const undoBtn = document.getElementById('undoToastBtn');
  const dict = I18N[state.helperLang];

  textEl.textContent = message;
  undoBtn.textContent = dict.toastUndoBtn;
  undoBtn.classList.toggle('hidden', !showUndoBtn);
  toast.classList.remove('hidden');

  if (undoToastTimer) clearTimeout(undoToastTimer);
  undoToastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 5000);
}

document.getElementById('undoToastBtn').addEventListener('click', () => {
  if (!lastUndoState) return;
  const target = state.tasks.find((t) => t.id === lastUndoState.taskId);
  if (target) {
    target.completed = lastUndoState.prevCompleted;
    lastUndoState = null;
    renderHelperScreen();
    showUndoToast(I18N[state.helperLang].toastUndone, false);
  }
});

function toggleTaskCompleted(task, nextState) {
  lastUndoState = { taskId: task.id, prevCompleted: task.completed };
  task.completed = nextState;

  const dict = I18N[state.helperLang];
  showUndoToast(nextState ? dict.toastDone : dict.toastUndone, true);

  state.historyEvents.unshift({
    id: `h-chk-${Date.now()}`,
    state: nextState ? 'completed' : 'proceeding',
    dateZh: `今日 ${formatNowTime()} · 狀態更新`,
    date: {
      en: `Today ${formatNowTime()} · Status Update`,
      tl: `Ngayon ${formatNowTime()} · Update`,
      id: `Hari ini ${formatNowTime()} · Pembaruan`
    },
    statusZh: nextState ? '外傭已勾選完成' : '已撤銷勾選（進行中）',
    status: {
      en: nextState ? 'Checked Done' : 'Undone · In Progress',
      tl: nextState ? 'Minarkahang Tapos' : 'Na-undo · Ginagawa pa',
      id: nextState ? 'Ditandai Selesai' : 'Dibatalkan · Berjalan'
    },
    quoteZh: task.title.zh,
    summaryZh: nextState ? '工人姐姐已完成此項任務。' : '工人姐姐已撤銷勾選，任務返回進行中狀態。',
    summary: {
      en: `${task.title.en} — ${nextState ? 'marked completed' : 'reverted to in progress'}`,
      tl: `${task.title.tl} — ${nextState ? 'tapos na' : 'binalik sa ginagawa pa'}`,
      id: `${task.title.id} — ${nextState ? 'ditandai selesai' : 'dikembalikan ke berjalan'}`
    }
  });

  renderHelperScreen();
}

/* --- Helper "Ask Grandma" Pure Text Input Modal --- */
const askQuestionModal = document.getElementById('askQuestionModal');
const askQuestionInput = document.getElementById('askQuestionInput');
const askInputError = document.getElementById('askInputError');
const askCharCount = document.getElementById('askCharCount');
let activeAskTargetId = null; // task.id or '__unclear__'

function buildUnclearTaskTemplate() {
  return {
    id: 't-unclear',
    icon: 'shopping',
    title: {
      zh: '買豉油（未指定邊隻牌子）',
      en: 'Buy soy sauce (brand unclear)',
      tl: 'Bumili ng toyo (hindi malinaw kung alin)',
      id: 'Beli kecap asin (merek belum jelas)'
    },
    time: {
      zh: '今日 · 買餸',
      en: 'Today · Grocery',
      tl: 'Ngayon · Pamimili',
      id: 'Hari ini · Belanja'
    },
    cantoneseQ: '工人姐姐問你：你想買邊一隻呀？',
    heardReply: '「係綠色包裝嗰隻豉油」',
    replyText: {
      zh: '長者已回覆：「係綠色包裝嗰隻豉油」',
      en: 'Grandma replied: "The soy sauce in the green package"',
      tl: 'Sagot ni Lola: "Ang toyo po na nasa berdeng pakete"',
      id: 'Jawaban Nenek: "Kecap asin dalam kemasan hijau"'
    },
    completed: false,
    status: 'normal',
    askedText: ''
  };
}

function getAskModalTaskPreview(targetId) {
  if (targetId === '__unclear__') {
    return state.tasks.find((t) => t.id === 't-unclear') || buildUnclearTaskTemplate();
  }
  return state.tasks.find((t) => t.id === targetId) || null;
}

function syncAskModalText() {
  const lang = state.helperLang;
  const dict = I18N[lang];
  document.getElementById('askModalTitle').textContent = dict.askModalTitle;
  document.getElementById('askInputLabel').textContent = dict.askInputLabel;
  askQuestionInput.placeholder = dict.askInputPlaceholder;
  askInputError.textContent = dict.askEmptyError;
  document.getElementById('askTranslateNote').textContent = dict.askTranslateNote;
  document.getElementById('cancelAskModalBtn').textContent = dict.askCancelBtn;
  document.getElementById('confirmAskModalBtn').textContent = dict.askSendBtn;

  if (activeAskTargetId) {
    const previewTask = getAskModalTaskPreview(activeAskTargetId);
    if (previewTask) {
      document.getElementById('askModalTaskIcon').innerHTML = ICONS[previewTask.icon] || ICONS.hospital;
      document.getElementById('askModalTaskTitle').textContent = previewTask.title[lang];
      document.getElementById('askModalTaskTime').textContent = previewTask.time[lang];
    }
  }
}

function openAskModal(targetId) {
  activeAskTargetId = targetId;
  askQuestionInput.value = '';
  askQuestionInput.classList.remove('is-invalid');
  askInputError.classList.add('hidden');
  askCharCount.textContent = '0 / 200';
  syncAskModalText();
  askQuestionModal.classList.remove('hidden');
  setTimeout(() => askQuestionInput.focus(), 50);
}

function closeAskModal() {
  activeAskTargetId = null;
  askQuestionModal.classList.add('hidden');
}

askQuestionInput.addEventListener('input', () => {
  askCharCount.textContent = `${askQuestionInput.value.length} / 200`;
  if (askQuestionInput.value.trim().length > 0) {
    askQuestionInput.classList.remove('is-invalid');
    askInputError.classList.add('hidden');
  }
});

document.getElementById('closeAskModalXBtn').addEventListener('click', closeAskModal);
document.getElementById('cancelAskModalBtn').addEventListener('click', closeAskModal);

document.getElementById('askQuestionForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const questionText = askQuestionInput.value.trim();
  if (!questionText) {
    askQuestionInput.classList.add('is-invalid');
    askInputError.classList.remove('hidden');
    askQuestionInput.focus();
    return;
  }

  let taskId = activeAskTargetId;
  if (taskId === '__unclear__') {
    let unclearTask = state.tasks.find((t) => t.id === 't-unclear');
    if (!unclearTask) {
      unclearTask = buildUnclearTaskTemplate();
      state.tasks.unshift(unclearTask);
    }
    taskId = unclearTask.id;
  }

  closeAskModal();
  triggerAskOnTask(taskId, questionText);
});

function triggerAskOnTask(taskId, customQuestion) {
  const idx = state.tasks.findIndex((t) => t.id === taskId);
  if (idx === -1) return;

  state.tasks.forEach((t) => {
    if (t.status === 'waiting') t.status = 'normal';
  });

  const [task] = state.tasks.splice(idx, 1);
  task.status = 'waiting';
  task.completed = false;
  task.askedText = customQuestion;
  state.tasks.unshift(task);

  const elderlyDisplayQuestion = `工人姐姐問你：「${customQuestion}」`;

  state.pendingQuestion = {
    taskId: task.id,
    rawQuestion: customQuestion,
    cantoneseQuestion: elderlyDisplayQuestion,
    isCustomTyped: true,
    heardReply: task.heardReply
  };
  state.questionDeferred = false;

  state.historyEvents.unshift({
    id: `h-ask-${Date.now()}`,
    state: 'proceeding',
    dateZh: `今日 ${formatNowTime()} · 外傭提問`,
    date: {
      en: `Today ${formatNowTime()} · Helper Asked`,
      tl: `Ngayon ${formatNowTime()} · Nagtanong`,
      id: `Hari ini ${formatNowTime()} · Bertanya`
    },
    statusZh: '等待長者回覆',
    status: {
      en: 'Waiting Reply',
      tl: 'Naghihintay ng sagot',
      id: 'Menunggu jawaban'
    },
    quoteZh: `${task.title.zh} — 外傭提問：「${customQuestion}」`,
    summaryZh: '問題已直送長者端大字彈窗，正等待長者語音或手寫回覆。',
    summary: {
      en: `Question sent: "${customQuestion}" · Waiting for Grandma's reply.`,
      tl: `Tanong na ipinadala: "${customQuestion}" · Naghihintay ng sagot ni Lola.`,
      id: `Pertanyaan dikirim: "${customQuestion}" · Menunggu jawaban Nenek.`
    }
  });

  addNotification({
    targetRole: 'elderly',
    tone: 'amber',
    titleZh: '工人姐姐有嘢問你',
    bodyZh: elderlyDisplayQuestion
  });
  addNotification({
    targetRole: 'family',
    tone: 'amber',
    titleZh: '外傭發起澄清提問',
    bodyZh: `${task.title.zh} — 外傭提問：「${customQuestion}」`
  });

  showPushToast(
    state.helperLang === 'en' ? 'Question sent to Grandma' : state.helperLang === 'tl' ? 'Naipadala na po kay Lola' : 'Pertanyaan dikirim ke Nenek',
    `"${customQuestion}"`,
    'amber'
  );

  renderHelperScreen();
}

document.getElementById('unclearQuickAskBtn').addEventListener('click', () => {
  openAskModal('__unclear__');
});

function renderHelperScreen() {
  const lang = state.helperLang;
  const dict = I18N[lang];
  const doneCount = state.tasks.filter((t) => t.completed).length;

  document.getElementById('helperGuideBtnText').textContent = dict.guideBtn;
  document.getElementById('legendProceeding').textContent = dict.legendProceeding;
  document.getElementById('legendWaiting').textContent = dict.legendWaiting;
  document.getElementById('legendDone').textContent = dict.legendDone;
  document.getElementById('helperTasksHeading').textContent = dict.tasksHeading;
  document.getElementById('helperProgressPill').textContent = dict.progressFmt(doneCount, state.tasks.length);
  document.getElementById('unclearAlertHeader').textContent = dict.unclearHeader;
  document.getElementById('unclearAlertBody').textContent = dict.unclearBody;
  document.getElementById('unclearQuickAskBtn').textContent = dict.unclearQuickBtn;

  const container = document.getElementById('helperTaskContainer');
  container.innerHTML = '';

  state.tasks.forEach((task) => {
    const isWaiting = task.status === 'waiting';
    const isReplied = task.status === 'replied';

    const card = document.createElement('div');
    card.className =
      'task-card' +
      (isWaiting ? ' waiting' : '') +
      (isReplied ? ' replied' : '') +
      (task.completed ? ' completed' : '');

    // Undoable Checkbox (Soife #4)
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.className = 'task-check';
    cb.checked = task.completed;
    cb.disabled = isWaiting;
    cb.setAttribute('aria-label', task.title[lang]);
    cb.addEventListener('change', () => toggleTaskCompleted(task, cb.checked));

    // Icon
    const iconBox = document.createElement('div');
    iconBox.className = 'task-icon-box';
    iconBox.innerHTML = ICONS[task.icon] || ICONS.hospital;

    // Text Info + explicit Undo chip if completed
    const info = document.createElement('div');
    info.className = 'task-info';

    const nameEl = document.createElement('div');
    nameEl.className = 'task-name' + (task.completed ? ' done' : '');
    nameEl.textContent = task.title[lang];

    const metaRow = document.createElement('div');
    metaRow.className = 'task-meta-row';

    const timeEl = document.createElement('span');
    timeEl.className = 'task-time-pill';
    timeEl.textContent = task.time[lang];
    metaRow.appendChild(timeEl);

    if (task.completed && !isWaiting) {
      const undoChip = document.createElement('button');
      undoChip.type = 'button';
      undoChip.className = 'task-undo-chip';
      undoChip.textContent = `↺ ${dict.undoChip}`;
      undoChip.addEventListener('click', () => toggleTaskCompleted(task, false));
      metaRow.appendChild(undoChip);
    }

    info.appendChild(nameEl);
    info.appendChild(metaRow);

    if (task.askedText && (isWaiting || isReplied)) {
      const qQuote = document.createElement('div');
      qQuote.className = 'task-question-quote';
      qQuote.textContent = `${dict.youAskedPrefix} "${task.askedText}"`;
      info.appendChild(qQuote);
    }

    if (isWaiting) {
      const badge = document.createElement('div');
      badge.className = 'task-badge waiting';
      badge.textContent = dict.waitingBadge;
      info.appendChild(badge);
    } else if (isReplied) {
      const badge = document.createElement('div');
      badge.className = 'task-badge replied';
      badge.textContent = task.replyText[lang];
      info.appendChild(badge);
    }

    const askBtn = document.createElement('button');
    askBtn.type = 'button';
    askBtn.className = 'ask-grandma-btn';
    askBtn.textContent = isWaiting ? dict.askedBtn : dict.askBtn;
    askBtn.disabled = isWaiting;
    askBtn.addEventListener('click', () => openAskModal(task.id));

    card.appendChild(cb);
    card.appendChild(iconBox);
    card.appendChild(info);
    card.appendChild(askBtn);
    container.appendChild(card);
  });
}

/* ----------------------------------------------------------------------------
   13. FAMILY VIEW (100% Traditional Chinese — Soife #1)
   ---------------------------------------------------------------------------- */
function renderFamilyScreen() {
  const total = state.tasks.length;
  const completed = state.tasks.filter((t) => t.completed).length;
  const proceeding = total - completed;
  const waitingCount = state.tasks.filter((t) => t.status === 'waiting').length;
  const hasReplied = state.tasks.some((t) => t.status === 'replied');
  const unclearCount = waitingCount > 0 ? waitingCount : hasReplied ? 0 : 1;

  document.getElementById('famCountTotal').textContent = String(total);
  document.getElementById('famCountDone').textContent = String(completed);
  document.getElementById('famCountProceeding').textContent = String(proceeding);
  document.getElementById('famCountUnclear').textContent = String(unclearCount);

  document.getElementById('familySummaryLine').textContent =
    `今日共發出 ${total} 項指令，已完成 ${completed} 項、進行中 ${proceeding} 項，其中 ${unclearCount} 項待確認。`;

  const container = document.getElementById('familyTaskContainer');
  container.innerHTML = '';

  state.tasks.forEach((task) => {
    const isWaiting = task.status === 'waiting';
    const isReplied = task.status === 'replied';

    const card = document.createElement('div');
    card.className =
      'task-card' +
      (isWaiting ? ' waiting' : '') +
      (isReplied ? ' replied' : '') +
      (task.completed ? ' completed' : '');

    const checkVis = document.createElement('div');
    checkVis.className =
      'readonly-check-box' +
      (task.completed ? ' checked' : '') +
      (isWaiting ? ' waiting' : '');
    checkVis.textContent = task.completed ? '✓' : isWaiting ? '?' : '•';

    const iconBox = document.createElement('div');
    iconBox.className = 'task-icon-box';
    iconBox.innerHTML = ICONS[task.icon] || ICONS.hospital;

    const info = document.createElement('div');
    info.className = 'task-info';

    const nameEl = document.createElement('div');
    nameEl.className = 'task-name' + (task.completed ? ' done' : '');
    nameEl.textContent = task.title.zh;

    const timeEl = document.createElement('span');
    timeEl.className = 'task-time-pill';
    timeEl.textContent = task.time.zh;

    info.appendChild(nameEl);
    info.appendChild(timeEl);

    if (task.askedText && (isWaiting || isReplied)) {
      const qQuote = document.createElement('div');
      qQuote.className = 'task-question-quote';
      qQuote.textContent = `外傭提問：「${task.askedText}」`;
      info.appendChild(qQuote);
    }

    if (isWaiting) {
      const badge = document.createElement('div');
      badge.className = 'task-badge waiting';
      badge.textContent = '等待長者語音或手寫回覆';
      info.appendChild(badge);
    } else if (isReplied) {
      const badge = document.createElement('div');
      badge.className = 'task-badge replied';
      badge.textContent = task.replyText.zh;
      info.appendChild(badge);
    }

    const statusTag = document.createElement('span');
    statusTag.className =
      'readonly-status-tag ' +
      (task.completed ? 'done' : isWaiting ? 'waiting' : 'proceeding');
    statusTag.textContent = task.completed
      ? '已完成'
      : isWaiting
      ? '待澄清'
      : isReplied
      ? '已回覆'
      : '進行中';

    card.appendChild(checkVis);
    card.appendChild(iconBox);
    card.appendChild(info);
    card.appendChild(statusTag);
    container.appendChild(card);
  });
}

/* ----------------------------------------------------------------------------
   14. TAB 2: COMPREHENSIVE HISTORY RECORD (Live Proceeding + Archive — Maggie #1 & Soife #11)
   ---------------------------------------------------------------------------- */
document.querySelectorAll('[data-history-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.historyFilter = btn.dataset.historyFilter;
    document.querySelectorAll('[data-history-filter]').forEach((b) => {
      b.classList.toggle('active', b.dataset.historyFilter === state.historyFilter);
    });
    renderHistoryTab();
  });
});

function buildCombinedHistoryRecords() {
  const isHelper = state.role === 'helper';
  const lang = state.helperLang;
  const dict = I18N[lang];

  const liveProceeding = state.tasks
    .filter((t) => !t.completed)
    .map((t) => {
      const isWaiting = t.status === 'waiting';
      return {
        category: 'proceeding',
        cardClass: isWaiting ? 'is-waiting' : 'is-proceeding',
        statusClass: isWaiting ? 'waiting' : 'proceeding',
        date: isHelper ? `${dict.liveTag} · ${t.time[lang]}` : `實時任務 · ${t.time.zh}`,
        status: isHelper
          ? (isWaiting ? dict.statusWaiting : dict.statusProceeding)
          : (isWaiting ? '等待澄清回覆' : '進行中'),
        quote: isHelper ? t.title[lang] : `今日任務：「${t.title.zh}」`,
        summary: isWaiting
          ? (isHelper
            ? `${dict.youAskedPrefix} "${t.askedText || ''}" · ${dict.waitingBadge}`
            : `外傭提問：「${t.askedText || ''}」· 正等待長者回覆確認。`)
          : t.status === 'replied'
          ? (isHelper ? t.replyText[lang] : t.replyText.zh)
          : (isHelper ? 'Task is currently active and waiting to be checked off.' : '任務進行中，工人姐姐完成後可隨時勾選或撤銷。')
      };
    });

  const liveDone = state.tasks
    .filter((t) => t.completed)
    .map((t) => ({
      category: 'completed',
      cardClass: '',
      statusClass: 'done',
      date: isHelper ? `${dict.statusTodayDone} · ${t.time[lang]}` : `今日已完成 · ${t.time.zh}`,
      status: isHelper ? dict.statusDone : '已完成',
      quote: isHelper ? t.title[lang] : `今日任務：「${t.title.zh}」`,
      summary: isHelper
        ? 'Completed by helper (can be undone in Today\'s Care).'
        : '外傭已勾選完成（如需調整，可於「今日照護」隨時撤銷）。'
    }));

  const archive = state.historyEvents.map((e) => ({
    category: e.state === 'proceeding' ? 'proceeding' : 'completed',
    cardClass: e.state === 'proceeding' ? 'is-proceeding' : '',
    statusClass: e.state === 'proceeding' ? 'proceeding' : 'done',
    date: isHelper ? e.date[lang] : e.dateZh,
    status: isHelper ? e.status[lang] : e.statusZh,
    quote: e.quoteZh,
    summary: isHelper ? e.summary[lang] : e.summaryZh
  }));

  return [...liveProceeding, ...liveDone, ...archive];
}

function renderHistoryTab() {
  const isHelper = state.role === 'helper';
  const dict = I18N[state.helperLang];

  document.getElementById('historyPageTitle').textContent = isHelper ? dict.historyTitle : '歷史紀錄';
  document.getElementById('filterAllLabel').textContent = isHelper ? dict.filterAll : '全部';
  document.getElementById('filterProceedingLabel').textContent = isHelper ? dict.filterProceeding : '進行中';
  document.getElementById('filterCompletedLabel').textContent = isHelper ? dict.filterCompleted : '已完成';

  const allItems = buildCombinedHistoryRecords();
  const proceedingItems = allItems.filter((i) => i.category === 'proceeding');
  const completedItems = allItems.filter((i) => i.category === 'completed');

  document.getElementById('filterAllCount').textContent = String(allItems.length);
  document.getElementById('filterProceedingCount').textContent = String(proceedingItems.length);
  document.getElementById('filterCompletedCount').textContent = String(completedItems.length);

  const visible =
    state.historyFilter === 'proceeding'
      ? proceedingItems
      : state.historyFilter === 'completed'
      ? completedItems
      : allItems;

  const container = document.getElementById('historyListContainer');
  container.innerHTML = '';

  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-box';
    empty.textContent = isHelper ? dict.emptyFilter : '此分類暫時未有紀錄。';
    container.appendChild(empty);
    return;
  }

  visible.forEach((rec) => {
    const card = document.createElement('div');
    card.className = `history-card ${rec.cardClass}`.trim();
    card.innerHTML = `
      <div class="history-date-row">
        <span class="history-date">${escapeHtml(rec.date)}</span>
        <span class="history-status ${rec.statusClass}">${escapeHtml(rec.status)}</span>
      </div>
      <div class="history-voice-quote">${escapeHtml(rec.quote)}</div>
      <div class="history-tasks-summary">${escapeHtml(rec.summary)}</div>
    `;
    container.appendChild(card);
  });
}

/* ----------------------------------------------------------------------------
   15. TAB 3: FAMILY SPACE (Reserved Ecosystem Slots — Maggie #2)
   ---------------------------------------------------------------------------- */
function renderSpaceTab() {
  const isHelper = state.role === 'helper';
  const lang = state.helperLang;
  const dict = I18N[lang];

  document.getElementById('spacePageTitle').textContent = isHelper ? dict.spaceTitle : '家庭空間';
  document.getElementById('spacePageSubtitle').textContent = isHelper
    ? dict.spaceSubtitle
    : '主功能專注於「今日照護」溝通；此分頁為未來家庭照護生態預留擴展位置。';

  const modules = [
    {
      icon: ICONS.memory,
      title: isHelper
        ? { en: 'Memory Layer', tl: 'Memory Layer (Mga Paalala)', id: 'Memory Layer (Aturan Rumah)' }[lang]
        : '專屬記憶庫',
      badge: isHelper
        ? { en: 'Reserved Slot', tl: 'Nakalaan', id: 'Disiapkan' }[lang]
        : '預留模組',
      desc: isHelper
        ? {
            en: 'Preset rules for AI translation: preferences, dietary limits (no beef / less sugar), medicine schedule, and clinic details.',
            tl: 'Mga nakatakdang paalala para sa pagsasalin: pagkain na bawal (walang baka / kaunting asukal), oras ng gamot, at klinika.',
            id: 'Aturan tetap untuk terjemahan AI: pantangan makan (tanpa sapi / rendah gula), jadwal obat, dan alamat klinik.'
          }[lang]
        : '供家人預先設定固定照護規則：稱呼習慣、飲食禁忌（唔食牛、少鹽少甜）、固定食藥時間與常去醫院，AI 翻譯會自動讀取。'
    },
    {
      icon: ICONS.photo,
      title: isHelper
        ? { en: 'Shared Photo & Voice Board', tl: 'Larawan at Boses ng Pamilya', id: 'Papan Foto & Pesan Suara' }[lang]
        : '家庭相簿與語音留言板',
      badge: isHelper
        ? { en: 'Coming Soon', tl: 'Malapit na', id: 'Segera Hadir' }[lang]
        : '即將推出',
      desc: isHelper
        ? {
            en: 'Family members can send daily photos and reassuring Cantonese voice notes straight to Grandma.',
            tl: 'Maaaring magpadala ng larawan at mensaheng boses ang pamilya para kay Lola.',
            id: 'Keluarga dapat mengirim foto harian dan pesan suara Kanton untuk Nenek.'
          }[lang]
        : '子女可隨時上載家庭生活照與粵語問候語音，陪伴長者並協助安撫日常情緒。'
    },
    {
      icon: ICONS.phone,
      title: isHelper
        ? { en: 'Emergency Contacts & Medical Card', tl: 'Emergency Contacts at Medical Card', id: 'Kontak Darurat & Kartu Medis' }[lang]
        : '一鍵緊急聯絡人與醫療卡',
      badge: isHelper
        ? { en: 'Reserved Slot', tl: 'Nakalaan', id: 'Disiapkan' }[lang]
        : '預留模組',
      desc: isHelper
        ? {
            en: 'Quick-dial buttons for employer, clinic hotline, and bilingual home address card during check-ups.',
            tl: 'Mabilisang tawag sa employer, klinika, at address card sa Ingles at Tsino.',
            id: 'Tombol panggil cepat ke majikan, klinik, dan kartu alamat rumah dwibahasa.'
          }[lang]
        : '內置雇主緊急電話、常去診所熱線及中英對照住址卡，方便外傭陪同覆診或突發情況使用。'
    },
    {
      icon: ICONS.calendar,
      title: isHelper
        ? { en: 'Daily Care Routine', tl: 'Araw-araw na Iskedyul', id: 'Jadwal Perawatan Harian' }[lang]
        : '日常照護時間表',
      badge: isHelper
        ? { en: 'Coming Soon', tl: 'Malapit na', id: 'Segera Hadir' }[lang]
        : '預留模組',
      desc: isHelper
        ? {
            en: 'Recurring weekly reminders for follow-up appointments, rehabilitation exercises, and medication refills.',
            tl: 'Mga paulit-ulit na paalala para sa check-up, ehersisyo, at pagbili ng gamot.',
            id: 'Pengingat rutin mingguan untuk kontrol dokter, olahraga ringan, dan tebus obat.'
          }[lang]
        : '整合每週覆診、復健運動與配藥提醒，讓長者、外傭與家人同步掌握生活節奏。'
    }
  ];

  const container = document.getElementById('spaceModulesContainer');
  container.innerHTML = '';

  modules.forEach((m) => {
    const card = document.createElement('div');
    card.className = 'space-module-card';
    card.innerHTML = `
      <div class="space-module-icon" aria-hidden="true">${m.icon}</div>
      <div class="space-module-body">
        <div class="space-module-header">
          <span class="space-module-title">${escapeHtml(m.title)}</span>
          <span class="coming-soon-pill">${escapeHtml(m.badge)}</span>
        </div>
        <p class="space-module-desc">${escapeHtml(m.desc)}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// Initialize indicators on boot
updateNotificationIndicators();
