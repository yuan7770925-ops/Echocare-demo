/**
 * ============================================================================
 * EchoCare V4 — "Warm Editorial Care"
 * Pure frontend interactive demo with complete cross-role sync, multi-question
 * queue, deduplicated timeline history, stroke-tracked Xuan-paper handwriting,
 * Cantonese TTS readback, actionable notifications & pure-text Ask sheet.
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
   1. I18N (Natural, polite English / Tagalog / Bahasa Indonesia)
   ---------------------------------------------------------------------------- */
const I18N = {
  en: {
    headerDate: "Today's Care",
    headerGreeting: 'Good morning',
    guideBtn: 'Guide',
    guideTitle: 'Welcome! How it works',
    guideSubtitle: 'Three simple steps to care for Grandma with confidence:',
    guideStep1Title: 'Tap the circle when done',
    guideStep1Desc: 'Changed your mind? Tap again or press Undo anytime.',
    guideStep2Title: 'Not sure? Tap "Ask Grandma"',
    guideStep2Desc: 'Type your exact question. It appears directly on Grandma’s screen.',
    guideStep3Title: 'Check the bell for replies',
    guideStep3Desc: 'You can ask multiple questions; every reply stays on its task card.',
    guideCta: 'Got it, start caring',
    legendConfirm: 'Needs Check',
    legendToday: 'To Do',
    legendDone: 'Done',
    groupConfirm: 'Needs Confirmation',
    groupToday: 'Today’s Tasks',
    groupDone: 'Completed',
    askBtn: 'Ask Grandma',
    askAgainBtn: 'Ask Again',
    waitingBtn: 'Waiting…',
    undoBtn: 'Undo',
    pillNeedsCheck: 'Needs Check',
    pillWaiting: 'Waiting Reply',
    pillReplied: 'Replied',
    pillProceeding: 'In Progress',
    pillDone: 'Done',
    youAsked: 'You asked:',
    toastDone: 'Marked as done',
    toastUndone: 'Moved back to To Do',
    toastUndoAction: 'Undo',
    tabMain: 'Today',
    tabHistory: 'History',
    tabSpace: 'Family',
    historyTitle: 'Care History',
    filterAll: 'All',
    filterProceeding: 'In Progress',
    filterCompleted: 'Completed',
    emptyFilter: 'No records here yet.',
    liveLabel: 'Today',
    spaceTitle: 'Family Space',
    spaceSubtitle: 'Thoughtful tools prepared for the Chan family.',
    notifTitle: 'Notifications',
    notifUnread: (n) => `${n} unread`,
    notifMarkAll: 'Mark all read',
    notifEmpty: 'You are all caught up.',
    askModalTitle: 'Ask Grandma',
    askInputLabel: 'Type your specific question for Grandma',
    askInputPlaceholder: 'Type your question here...',
    askEmptyError: 'Please type your question before sending.',
    askTranslateNote: 'EchoCare will translate your question into Cantonese and read it aloud to Grandma.',
    askCancel: 'Cancel',
    askSend: 'Send to Grandma'
  },
  tl: {
    headerDate: 'Alaga Ngayon',
    headerGreeting: 'Magandang umaga po',
    guideBtn: 'Gabay',
    guideTitle: 'Maligayang pagdating po',
    guideSubtitle: 'Tatlong simpleng hakbang sa pag-aalaga kay Lola:',
    guideStep1Title: 'Pindutin ang bilog kapag tapos na',
    guideStep1Desc: 'Nagkamali po? Pindutin ulit o i-tap ang "I-undo" kahit kailan.',
    guideStep2Title: 'Hindi sigurado? "Tanungin si Lola"',
    guideStep2Desc: 'I-type po ang tanong. Lalabas agad ito sa screen ni Lola.',
    guideStep3Title: 'Tingnan ang bell para sa sagot',
    guideStep3Desc: 'Puwedeng magtanong nang higit sa isa; lilitaw ang bawat sagot sa card.',
    guideCta: 'Naintindihan ko po',
    legendConfirm: 'Kailangan linawin',
    legendToday: 'Gagawin',
    legendDone: 'Tapos na',
    groupConfirm: 'Kailangang Kumpirmahin',
    groupToday: 'Mga Gawain Ngayon',
    groupDone: 'Tapos Na',
    askBtn: 'Tanungin si Lola',
    askAgainBtn: 'Tanong Ulit',
    waitingBtn: 'Naghihintay…',
    undoBtn: 'I-undo',
    pillNeedsCheck: 'Linawin muna',
    pillWaiting: 'Naghihintay',
    pillReplied: 'May sagot',
    pillProceeding: 'Ginagawa pa',
    pillDone: 'Tapos na',
    youAsked: 'Tanong mo:',
    toastDone: 'Minarkahang tapos na',
    toastUndone: 'Binalik sa Gagawin',
    toastUndoAction: 'I-undo',
    tabMain: 'Ngayon',
    tabHistory: 'Kasaysayan',
    tabSpace: 'Pamilya',
    historyTitle: 'Kasaysayan',
    filterAll: 'Lahat',
    filterProceeding: 'Ginagawa pa',
    filterCompleted: 'Tapos na',
    emptyFilter: 'Wala pang tala dito.',
    liveLabel: 'Ngayon',
    spaceTitle: 'Espasyo ng Pamilya',
    spaceSubtitle: 'Mga dagdag na gamit na nakalaan para sa pamilya.',
    notifTitle: 'Mga Abiso',
    notifUnread: (n) => `${n} hindi pa nababasa`,
    notifMarkAll: 'Markahan lahat',
    notifEmpty: 'Wala pong bagong abiso.',
    askModalTitle: 'Tanungin si Lola',
    askInputLabel: 'Isulat po ang iyong tanong para kay Lola',
    askInputPlaceholder: 'I-type po dito ang tanong...',
    askEmptyError: 'Pakisulat po muna ang tanong bago ipadala.',
    askTranslateNote: 'Isasalin sa Cantonese at babasahin nang malakas kay Lola.',
    askCancel: 'Kanselahin',
    askSend: 'Ipadala kay Lola'
  },
  id: {
    headerDate: 'Perawatan Hari Ini',
    headerGreeting: 'Selamat pagi',
    guideBtn: 'Panduan',
    guideTitle: 'Selamat datang',
    guideSubtitle: 'Tiga langkah sederhana merawat Nenek dengan tenang:',
    guideStep1Title: 'Ketuk lingkaran saat selesai',
    guideStep1Desc: 'Salah tekan? Ketuk lagi atau tekan "Batal" kapan saja.',
    guideStep2Title: 'Kurang jelas? "Tanya Nenek"',
    guideStep2Desc: 'Ketik pertanyaan spesifik; langsung tampil di layar Nenek.',
    guideStep3Title: 'Lihat lonceng untuk balasan',
    guideStep3Desc: 'Bisa kirim lebih dari satu pertanyaan; balasan muncul di kartunya.',
    guideCta: 'Mengerti, mulai',
    legendConfirm: 'Perlu Dicek',
    legendToday: 'Tugas',
    legendDone: 'Selesai',
    groupConfirm: 'Perlu Konfirmasi',
    groupToday: 'Tugas Hari Ini',
    groupDone: 'Selesai',
    askBtn: 'Tanya Nenek',
    askAgainBtn: 'Tanya Lagi',
    waitingBtn: 'Menunggu…',
    undoBtn: 'Batal',
    pillNeedsCheck: 'Belum jelas',
    pillWaiting: 'Menunggu',
    pillReplied: 'Dijawab',
    pillProceeding: 'Berjalan',
    pillDone: 'Selesai',
    youAsked: 'Pertanyaan Anda:',
    toastDone: 'Ditandai selesai',
    toastUndone: 'Dikembalikan ke Tugas',
    toastUndoAction: 'Batal',
    tabMain: 'Hari Ini',
    tabHistory: 'Riwayat',
    tabSpace: 'Keluarga',
    historyTitle: 'Riwayat Perawatan',
    filterAll: 'Semua',
    filterProceeding: 'Berjalan',
    filterCompleted: 'Selesai',
    emptyFilter: 'Belum ada catatan.',
    liveLabel: 'Hari Ini',
    spaceTitle: 'Ruang Keluarga',
    spaceSubtitle: 'Fitur keluarga yang disiapkan untuk pembaruan berikutnya.',
    notifTitle: 'Notifikasi',
    notifUnread: (n) => `${n} belum dibaca`,
    notifMarkAll: 'Tandai dibaca',
    notifEmpty: 'Tidak ada notifikasi baru.',
    askModalTitle: 'Tanya Nenek',
    askInputLabel: 'Ketik pertanyaan spesifik untuk Nenek',
    askInputPlaceholder: 'Ketik pertanyaan Anda di sini...',
    askEmptyError: 'Silakan ketik pertanyaan terlebih dahulu.',
    askTranslateNote: 'EchoCare akan menerjemahkan ke bahasa Kanton dan membacakannya untuk Nenek.',
    askCancel: 'Batal',
    askSend: 'Kirim ke Nenek'
  }
};

/* ----------------------------------------------------------------------------
   2. ICONS
   ---------------------------------------------------------------------------- */
const ICONS = {
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
  stop: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3"></rect></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
  speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`,
  hospital: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`,
  umbrella: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"></path></svg>`,
  breakfast: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18v2a8 8 0 0 1-16 0v-2z"></path><line x1="8" y1="5" x2="8" y2="8"></line><line x1="12" y1="4" x2="12" y2="8"></line><line x1="16" y1="5" x2="16" y2="8"></line></svg>`,
  medicine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="5"></rect><line x1="4" y1="12" x2="20" y2="12"></line></svg>`,
  shopping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`,
  memory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
  photo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`
};

/* ----------------------------------------------------------------------------
   3. DEMO SAMPLES & INITIAL STATE FACTORY (Supports instant Reset!)
   ---------------------------------------------------------------------------- */
const ELDERLY_VOICE_SAMPLES = [
  {
    text: '聽日下晝要去覆診，記得帶張卡同把遮，仲要早啲起身煮早餐，朝早食兩粒藥',
    task: null
  },
  {
    text: '下晝三點幫我量血壓，同埋開抽濕機呀',
    task: {
      icon: 'medicine',
      title: {
        zh: '下午量血壓並開抽濕機',
        en: 'Check blood pressure & turn on dehumidifier',
        tl: 'Sukatin ang BP at buksan ang dehumidifier',
        id: 'Cek tekanan darah & nyalakan dehumidifier'
      },
      time: { zh: '今日 15:00', en: 'Today, 3:00 PM', tl: 'Ngayon, 3:00 PM', id: 'Hari ini, 15.00' },
      heardReply: '「喺客廳梳化坐低量就舒服啲啦」',
      replyText: {
        zh: '「喺客廳梳化坐低量就舒服啲啦」',
        en: 'Grandma replied: "Sitting on the sofa is more comfortable"',
        tl: 'Sagot ni Lola: "Sa sofa po sa sala na lang"',
        id: 'Jawaban Nenek: "Di sofa ruang tamu saja"'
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
        tl: 'Bumili ng choy sum at baboy para sa sabaw',
        id: 'Beli choy sum & daging babi untuk sup'
      },
      time: { zh: '今日晚餐前', en: 'Before dinner', tl: 'Bago maghapunan', id: 'Sebelum makan malam' },
      heardReply: '「落一片細細哋嘅陳皮就夠啦」',
      replyText: {
        zh: '「落一片細細哋嘅陳皮就夠啦」',
        en: 'Grandma replied: "Just one small piece of dried peel"',
        tl: 'Sagot ni Lola: "Isang maliit na piraso lang po"',
        id: 'Jawaban Nenek: "Cukup satu potong kecil kulit jeruk kering"'
      }
    }
  },
  {
    text: '下晝幫我拎乾衣機啲衫出嚟摺好',
    task: {
      icon: 'shopping',
      title: {
        zh: '取出乾衣機衣物並摺好',
        en: 'Take out & fold clothes from the dryer',
        tl: 'Kunin at tiklupin ang mga damit sa dryer',
        id: 'Keluarkan & lipat pakaian dari pengering'
      },
      time: { zh: '今日下午', en: 'This afternoon', tl: 'Ngayong hapon', id: 'Sore ini' },
      heardReply: '「摺好放返喺房張櫈上面就得」',
      replyText: {
        zh: '「摺好放返喺房張櫈上面就得」',
        en: 'Grandma replied: "Leave them folded on the bedroom chair"',
        tl: 'Sagot ni Lola: "Ilagay po sa upuan sa kwarto"',
        id: 'Jawaban Nenek: "Taruh di kursi kamar tidur"'
      }
    }
  },
  {
    text: '今晚煮飯落少啲水，我想食軟熟啲',
    task: {
      icon: 'breakfast',
      title: {
        zh: '今晚煮飯調整水量（稍軟）',
        en: 'Cook softer rice tonight (adjust water)',
        tl: 'Malambot na kanin po ngayong gabi',
        id: 'Masak nasi lebih lunak malam ini'
      },
      time: { zh: '今日晚餐', en: 'Tonight’s dinner', tl: 'Hapunan ngayon', id: 'Makan malam' },
      heardReply: '「大概多平時半格水就可以」',
      replyText: {
        zh: '「大概多平時半格水就可以」',
        en: 'Grandma replied: "About half a line more water than usual"',
        tl: 'Sagot ni Lola: "Kalahating guhit na tubig na dagdag po"',
        id: 'Jawaban Nenek: "Tambahkan sekitar setengah garis air"'
      }
    }
  }
];

function createInitialState() {
  return {
    loggedIn: false,
    accountPhone: '+852 9123 4567',
    role: null, // 'elderly' | 'helper' | 'family'
    activeTab: 'main', // 'main' | 'history' | 'space'
    helperLang: 'en',
    helperGuideSeen: false,
    historyFilter: 'all',

    // Elderly
    ttsEnabled: true,
    elderlyInputMode: 'voice',
    qInputMode: 'voice',
    questionDeferred: false,
    voiceSampleIdx: 0,
    hwSampleIdx: 0,
    currentRecognizedText: '',
    currentRecognizedSource: 'voice',
    currentRecognizedSample: null,
    currentReplyText: '',
    currentReplySource: 'voice',

    // Fix #3: Multi-question queue!
    questionQueue: [],

    // Fix #1 & #2: First-class tasks including unclear soy sauce, each with closed-loop timeline
    tasks: [
      {
        id: 't-unclear',
        icon: 'shopping',
        title: {
          zh: '買豉油（未指定邊隻款式）',
          en: 'Buy soy sauce (brand unclear)',
          tl: 'Bumili ng toyo (hindi malinaw kung alin)',
          id: 'Beli kecap asin (merek belum jelas)'
        },
        time: { zh: '今日 · 買餸', en: 'Today · Grocery', tl: 'Ngayon · Pamimili', id: 'Hari ini · Belanja' },
        needsClarification: true,
        askedText: '',
        heardReply: '「係綠色包裝嗰隻豉油」',
        replyText: {
          zh: '「係綠色包裝嗰隻豉油」',
          en: 'Grandma replied: "The soy sauce in green packaging"',
          tl: 'Sagot ni Lola: "Ang toyo po na nasa berdeng pakete"',
          id: 'Jawaban Nenek: "Kecap asin dalam kemasan hijau"'
        },
        completed: false,
        status: 'normal', // 'normal' | 'waiting' | 'replied'
        timeline: [
          {
            time: '09:15',
            zh: '長者語音提到「買嗰隻」，系統偵測款式未明',
            en: 'Grandma said "buy that one" — brand needs clarification.',
            tl: 'Sinabi ni Lola "bilhin iyon" — kailangan linawin.',
            id: 'Nenek berkata "beli yang itu" — merek belum jelas.'
          }
        ]
      },
      {
        id: 't1',
        icon: 'hospital',
        title: {
          zh: '聽日下晝覆診（記得帶醫療卡）',
          en: 'Doctor follow-up (bring medical card)',
          tl: 'Check-up sa doktor (dalhin ang medical card)',
          id: 'Kontrol ke dokter (bawa kartu berobat)'
        },
        time: { zh: '明日下午', en: 'Tomorrow afternoon', tl: 'Bukas ng hapon', id: 'Besok siang' },
        needsClarification: false,
        askedText: '',
        heardReply: '「放咗喺廳櫃桶第一個格仔」',
        replyText: {
          zh: '「放咗喺廳櫃桶第一個格仔」',
          en: 'Grandma replied: "In the first drawer of the living room cabinet"',
          tl: 'Sagot ni Lola: "Nasa unang drawer po sa sala"',
          id: 'Jawaban Nenek: "Di laci pertama lemari ruang tamu"'
        },
        completed: false,
        status: 'normal',
        timeline: [
          {
            time: '09:10',
            zh: '長者發出語音指令',
            en: 'Sent via Grandma’s voice instruction.',
            tl: 'Mula sa utos ni Lola.',
            id: 'Dari instruksi suara Nenek.'
          }
        ]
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
        time: { zh: '明日', en: 'Tomorrow', tl: 'Bukas', id: 'Besok' },
        needsClarification: false,
        askedText: '',
        heardReply: '「帶門口藍色嗰把摺遮就得啦」',
        replyText: {
          zh: '「帶門口藍色嗰把摺遮就得啦」',
          en: 'Grandma replied: "Bring the blue folding umbrella by the door"',
          tl: 'Sagot ni Lola: "Dalhin po ang asul na payong sa pinto"',
          id: 'Jawaban Nenek: "Bawa payung lipat biru di dekat pintu"'
        },
        completed: false,
        status: 'normal',
        timeline: [
          {
            time: '09:10',
            zh: '長者發出語音指令',
            en: 'Sent via Grandma’s voice instruction.',
            tl: 'Mula sa utos ni Lola.',
            id: 'Dari instruksi suara Nenek.'
          }
        ]
      },
      {
        id: 't3',
        icon: 'breakfast',
        title: {
          zh: '早啲起身準備早餐',
          en: 'Cook breakfast in the morning',
          tl: 'Magluto ng almusal sa umaga',
          id: 'Masak sarapan pagi hari'
        },
        time: { zh: '今早', en: 'This morning', tl: 'Kaninang umaga', id: 'Pagi ini' },
        needsClarification: false,
        askedText: '',
        heardReply: '「煮碗瘦肉麥皮就夠啦」',
        replyText: {
          zh: '「煮碗瘦肉麥皮就夠啦」',
          en: 'Grandma replied: "Lean pork oatmeal is enough"',
          tl: 'Sagot ni Lola: "Oatmeal po na may baboy"',
          id: 'Jawaban Nenek: "Oatmeal daging babi saja"'
        },
        completed: true,
        status: 'normal',
        timeline: [
          {
            time: '07:20',
            zh: '外傭已完成早餐準備',
            en: 'Completed by helper.',
            tl: 'Natapos ng helper.',
            id: 'Diselesaikan oleh helper.'
          }
        ]
      },
      {
        id: 't4',
        icon: 'medicine',
        title: {
          zh: '朝早食藥（2 粒）',
          en: 'Morning medicine (2 tablets)',
          tl: 'Gamot sa umaga (2 tableta)',
          id: 'Obat pagi (2 tablet)'
        },
        time: { zh: '今早 08:30', en: 'Today 8:30 AM', tl: 'Ngayon 8:30 AM', id: 'Hari ini 08.30' },
        needsClarification: false,
        askedText: '',
        heardReply: '「食完早餐先食嗰兩粒白色藥」',
        replyText: {
          zh: '「食完早餐先食嗰兩粒白色藥」',
          en: 'Grandma replied: "Take the 2 white tablets after breakfast"',
          tl: 'Sagot ni Lola: "Inumin pagkatapos mag-almusal"',
          id: 'Jawaban Nenek: "Minum setelah sarapan"'
        },
        completed: true,
        status: 'normal',
        timeline: [
          {
            time: '08:32',
            zh: '已確認飯後服藥完成',
            en: 'Confirmed taken after breakfast.',
            tl: 'Nakainom pagkatapos ng almusal.',
            id: 'Sudah diminum setelah sarapan.'
          }
        ]
      }
    ],

    // Past days archive (separate from live today tasks — zero duplicates!)
    archivedHistory: [
      {
        id: 'arch-1',
        dateZh: '尋日 · 15:40',
        date: { en: 'Yesterday · 15:40', tl: 'Kahapon · 15:40', id: 'Kemarin · 15.40' },
        titleZh: '晚餐蒸鯇魚（多薑蔥 · 不煮牛肉）',
        title: {
          en: 'Dinner: steamed grass carp (no beef)',
          tl: 'Hapunan: steamed isda (walang baka)',
          id: 'Makan malam: ikan kukus (tanpa sapi)'
        },
        timeline: [
          {
            time: '15:40',
            zh: '長者語音：「今晚唔好煮牛肉，買條鯇魚蒸，薑蔥多啲」',
            en: 'Grandma’s voice instruction logged.',
            tl: 'Naitala ang utos ni Lola.',
            id: 'Instruksi suara Nenek tercatat.'
          },
          {
            time: '18:20',
            zh: '外傭勾選完成，已避開牛肉飲食禁忌',
            en: 'Marked done (no-beef rule followed).',
            tl: 'Tapos na (sinunod ang bawal sa baka).',
            id: 'Selesai (aturan tanpa sapi diikuti).'
          }
        ]
      },
      {
        id: 'arch-2',
        dateZh: '前日 · 10:15',
        date: { en: '2 Days Ago · 10:15', tl: 'Noong Isang Araw · 10:15', id: '2 Hari Lalu · 10.15' },
        titleZh: '採購低鈉花生油',
        title: {
          en: 'Buy low-sodium peanut oil',
          tl: 'Bumili ng low-sodium peanut oil',
          id: 'Beli minyak kacang rendah natrium'
        },
        timeline: [
          {
            time: '10:15',
            zh: '外傭發問確認油品款式',
            en: 'Helper asked which oil to buy.',
            tl: 'Nagtanong ang helper kung anong mantika.',
            id: 'Helper bertanya merek minyak.'
          },
          {
            time: '10:22',
            zh: '長者回覆：「要低鈉花生油」→ 已購回完成',
            en: 'Grandma replied "low-sodium peanut oil" → Done.',
            tl: 'Sumagot si Lola → Tapos na.',
            id: 'Nenek menjawab → Selesai.'
          }
        ]
      }
    ],

    // Actionable cross-role notifications (Fix #5)
    notifications: [
      {
        id: 'n-init-helper',
        targetRole: 'helper',
        targetTab: 'main',
        targetTaskId: 't-unclear',
        tone: 'amber',
        read: false,
        timeZh: '09:15',
        time: { en: '09:15', tl: '09:15', id: '09.15' },
        titleZh: '有一項指令待確認',
        title: {
          en: '1 instruction needs checking',
          tl: '1 utos na kailangang linawin',
          id: '1 instruksi perlu dicek'
        },
        bodyZh: '買豉油（未指定邊隻款式）— 點此前往發問。',
        body: {
          en: 'Buy soy sauce (brand unclear) — tap to ask Grandma.',
          tl: 'Bumili ng toyo — i-tap para tanungin si Lola.',
          id: 'Beli kecap asin — ketuk untuk bertanya ke Nenek.'
        }
      },
      {
        id: 'n-init-family',
        targetRole: 'family',
        targetTab: 'main',
        targetTaskId: 't-unclear',
        tone: 'amber',
        read: false,
        timeZh: '09:16',
        time: { en: '09:16', tl: '09:16', id: '09.16' },
        titleZh: '今日照護摘要已更新',
        title: { en: 'Daily summary updated', tl: 'Na-update ang buod', id: 'Ringkasan diperbarui' },
        bodyZh: '目前 2 項已完成、2 項進行中，另「買豉油」待澄清確認。',
        body: {
          en: '2 done, 2 in progress, soy sauce needs clarification.',
          tl: '2 tapos, 2 ginagawa, toyo kailangan linawin.',
          id: '2 selesai, 2 berjalan, kecap perlu dicek.'
        }
      }
    ]
  };
}

let state = createInitialState();

let lastUndoState = null;
let undoToastTimer = null;
let pushToastTimer = null;
let speakingFallbackTimer = null;
let activeCountdownTimer = null;
let activeProcessingTimer = null;
let activeRecInterval = null;
let audioCtx = null;
let activeAskTargetId = null;

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ----------------------------------------------------------------------------
   4. AUDIO & CANTONESE TTS ENGINE
   ---------------------------------------------------------------------------- */
function playChime(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;
    const tone = (freq, offset, dur, vol = 0.07) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + offset);
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.exponentialRampToValueAtTime(vol, now + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    };
    if (type === 'start') { tone(520, 0, 0.14); tone(680, 0.09, 0.16); }
    else if (type === 'stop') { tone(620, 0, 0.12); tone(440, 0.09, 0.16); }
    else if (type === 'sent') { tone(523.25, 0, 0.15); tone(659.25, 0.09, 0.16); tone(783.99, 0.18, 0.28, 0.08); }
  } catch { /* ignore headless restrictions */ }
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
  } catch { /* ignore */ }
}

function speakCantonese(text, displayLabel = '正在為你讀出…') {
  if (!state.ttsEnabled) return;
  stopSpeaking();
  const banner = document.getElementById('elderlySpeakingBanner');
  const label = document.getElementById('elderlySpeakingText');
  if (banner && label && state.role === 'elderly') {
    label.textContent = displayLabel;
    banner.classList.remove('hidden');
  }
  const estMs = Math.min(Math.max(text.length * 150, 2200), 7500);
  speakingFallbackTimer = setTimeout(() => {
    if (banner) banner.classList.add('hidden');
    speakingFallbackTimer = null;
  }, estMs);
  try {
    if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices() || [];
      const voice =
        voices.find((v) => /zh[-_]HK/i.test(v.lang)) ||
        voices.find((v) => /yue/i.test(v.lang)) ||
        voices.find((v) => /zh[-_]TW/i.test(v.lang)) ||
        voices.find((v) => /^zh/i.test(v.lang));
      if (voice) utter.voice = voice;
      utter.lang = voice ? voice.lang : 'zh-HK';
      utter.rate = 0.88;
      utter.onend = () => stopSpeaking();
      window.speechSynthesis.speak(utter);
    }
  } catch { /* fallback banner handles visual cue */ }
}

function clearElderlyTimers() {
  if (activeCountdownTimer) { clearInterval(activeCountdownTimer); activeCountdownTimer = null; }
  if (activeProcessingTimer) { clearTimeout(activeProcessingTimer); activeProcessingTimer = null; }
  if (activeRecInterval) { clearInterval(activeRecInterval); activeRecInterval = null; }
  mainRecController.resetVisual();
  qRecController.resetVisual();
  stopSpeaking();
}

/* ----------------------------------------------------------------------------
   5. NOTIFICATIONS (Fix #5: Actionable click-to-jump & auto-read clearing)
   ---------------------------------------------------------------------------- */
function unreadCount(role) {
  return state.notifications.filter((n) => n.targetRole === role && !n.read).length;
}

function updateBadges() {
  ['elderly', 'helper', 'family'].forEach((r) => {
    const n = unreadCount(r);
    const demoDot = document.getElementById(`demoDot-${r}`);
    const roleBadge = document.getElementById(`roleBadge-${r}`);
    if (demoDot) demoDot.classList.toggle('hidden', n === 0);
    if (roleBadge) {
      roleBadge.textContent = String(n);
      roleBadge.classList.toggle('hidden', n === 0);
    }
  });

  const bellBadge = document.getElementById('notifBadge');
  if (state.role && bellBadge) {
    const n = unreadCount(state.role);
    bellBadge.textContent = String(n);
    bellBadge.classList.toggle('hidden', n === 0);
  }
}

function showPushToast(title, body, tone = 'slate') {
  const el = document.getElementById('pushToast');
  if (pushToastTimer) clearTimeout(pushToastTimer);
  el.classList.remove('hidden', 'toast-amber', 'toast-sage');
  if (tone === 'amber') el.classList.add('toast-amber');
  if (tone === 'sage') el.classList.add('toast-sage');
  document.getElementById('pushToastIcon').innerHTML = ICONS.bell;
  document.getElementById('pushToastTitle').textContent = title;
  document.getElementById('pushToastBody').textContent = body;
  pushToastTimer = setTimeout(() => el.classList.add('hidden'), 3800);
}

function addNotification({ targetRole, targetTab = 'main', targetTaskId = null, tone = 'slate', titleZh, title, bodyZh, body }) {
  const t = nowHHMM();
  state.notifications.unshift({
    id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    targetRole,
    targetTab,
    targetTaskId,
    tone,
    read: false,
    timeZh: t,
    time: { en: t, tl: t, id: t },
    titleZh,
    title: title || { en: titleZh, tl: titleZh, id: titleZh },
    bodyZh,
    body: body || { en: bodyZh, tl: bodyZh, id: bodyZh }
  });
  updateBadges();
}

function renderNotifSheet() {
  const isHelper = state.role === 'helper';
  const dict = I18N[state.helperLang];
  const items = state.notifications.filter((n) => n.targetRole === state.role);
  const unread = items.filter((n) => !n.read).length;

  document.getElementById('notifModalTitle').textContent = isHelper ? dict.notifTitle : '通知中心';
  document.getElementById('notifSubtitleText').textContent = isHelper ? dict.notifUnread(unread) : `${unread} 則未讀`;
  document.getElementById('markAllReadBtn').textContent = isHelper ? dict.notifMarkAll : '全部標為已讀';

  const list = document.getElementById('notifListContainer');
  list.innerHTML = '';

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = isHelper ? dict.notifEmpty : '暫時未有新通知。';
    list.appendChild(empty);
    return;
  }

  items.forEach((n) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'notif-row' + (n.read ? '' : ' unread') + (n.tone === 'amber' ? ' tone-amber' : n.tone === 'sage' ? ' tone-sage' : '');
    const title = isHelper ? n.title[state.helperLang] : n.titleZh;
    const body = isHelper ? n.body[state.helperLang] : n.bodyZh;
    const time = isHelper ? n.time[state.helperLang] : n.timeZh;
    row.innerHTML = `
      <span class="notif-pip" aria-hidden="true"></span>
      <div class="notif-copy">
        <div class="notif-title">${escapeHtml(title)}</div>
        <div class="notif-body">${escapeHtml(body)}</div>
        <div class="notif-time">${escapeHtml(time)}</div>
      </div>
    `;
    row.addEventListener('click', () => {
      n.read = true;
      updateBadges();
      closeSheet('notifModal');
      if (n.targetTab) switchTab(n.targetTab);
      if (n.targetTaskId) {
        setTimeout(() => {
          const card = document.querySelector(`[data-task-id="${n.targetTaskId}"]`);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.remove('highlight-pulse');
            void card.offsetWidth;
            card.classList.add('highlight-pulse');
          }
        }, 80);
      }
    });
    list.appendChild(row);
  });
}

/* ----------------------------------------------------------------------------
   6. BOTTOM SHEETS (Fix #9: Backdrop click + ESC closes any open sheet)
   ---------------------------------------------------------------------------- */
function openSheet(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeSheet(id) {
  document.getElementById(id).classList.add('hidden');
  if (id === 'askQuestionModal') activeAskTargetId = null;
}

document.querySelectorAll('.sheet-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSheet(backdrop.id);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.sheet-backdrop:not(.hidden)').forEach((el) => closeSheet(el.id));
  }
});

/* ----------------------------------------------------------------------------
   7. LOGIN, TERMS, OUTER DEMO BAR & ROLE NAVIGATION
   ---------------------------------------------------------------------------- */
const phoneFrame = document.getElementById('phoneFrame');
const screenLogin = document.getElementById('screen-login');
const screenRoles = document.getElementById('screen-roles');
const screenWorkspace = document.getElementById('screen-workspace');
const termsCheckbox = document.getElementById('termsCheckbox');
const termsBox = document.getElementById('termsBox');
const termsErrorMsg = document.getElementById('termsErrorMsg');

function updateDemoBarState() {
  document.querySelectorAll('[data-demo-role]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.demoRole === state.role);
  });
}

document.querySelectorAll('[data-open-terms]').forEach((btn) => {
  btn.addEventListener('click', () => openSheet('termsModal'));
});
document.getElementById('closeTermsXBtn').addEventListener('click', () => closeSheet('termsModal'));
document.getElementById('acceptTermsBtn').addEventListener('click', () => {
  termsCheckbox.checked = true;
  termsBox.classList.remove('terms-invalid');
  termsErrorMsg.classList.add('hidden');
  closeSheet('termsModal');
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
  phoneFrame.classList.remove('in-workspace');
  updateBadges();
  showPushToast('登入成功', '已進入陳氏家庭', 'sage');
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  clearElderlyTimers();
  hideUndoToast();
  state.loggedIn = false;
  state.role = null;
  phoneFrame.classList.remove('in-workspace');
  screenWorkspace.classList.add('hidden');
  screenRoles.classList.add('hidden');
  screenLogin.classList.remove('hidden');
  updateDemoBarState();
});

// Outer Demo Control Bar actions
document.querySelectorAll('[data-demo-role]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.loggedIn = true;
    termsCheckbox.checked = true;
    enterRole(btn.dataset.demoRole);
  });
});

document.getElementById('demoRolesBtn').addEventListener('click', () => {
  clearElderlyTimers();
  hideUndoToast();
  state.loggedIn = true;
  state.role = null;
  phoneFrame.classList.remove('in-workspace');
  screenLogin.classList.add('hidden');
  screenWorkspace.classList.add('hidden');
  screenRoles.classList.remove('hidden');
  updateDemoBarState();
  updateBadges();
});

document.getElementById('demoResetBtn').addEventListener('click', () => {
  clearElderlyTimers();
  hideUndoToast();
  document.querySelectorAll('.sheet-backdrop').forEach((el) => el.classList.add('hidden'));
  document.getElementById('pushToast').classList.add('hidden');
  state = createInitialState();
  termsCheckbox.checked = false;
  termsBox.classList.remove('terms-invalid');
  termsErrorMsg.classList.add('hidden');
  phoneFrame.classList.remove('in-workspace');
  screenWorkspace.classList.add('hidden');
  screenRoles.classList.add('hidden');
  screenLogin.classList.remove('hidden');
  updateDemoBarState();
  updateBadges();
});

document.querySelectorAll('[data-select-role]').forEach((btn) => {
  btn.addEventListener('click', () => enterRole(btn.dataset.selectRole));
});

function enterRole(role) {
  clearElderlyTimers();
  hideUndoToast();
  document.querySelectorAll('.sheet-backdrop').forEach((el) => el.classList.add('hidden'));

  state.role = role;
  state.activeTab = 'main';
  if (role === 'elderly' && state.questionQueue.length > 0) {
    state.questionDeferred = false;
  }

  screenLogin.classList.add('hidden');
  screenRoles.classList.add('hidden');
  screenWorkspace.classList.remove('hidden');
  phoneFrame.classList.add('in-workspace');

  // Toggle Role-specific Header & Bottom Navigation (Fix #4)
  const isElderly = role === 'elderly';
  document.getElementById('header-elderly').classList.toggle('hidden', !isElderly);
  document.getElementById('header-standard').classList.toggle('hidden', isElderly);
  document.getElementById('mainBottomNav').classList.toggle('hidden', isElderly);
  document.getElementById('elderlyBottomNav').classList.toggle('hidden', !isElderly);

  updateDemoBarState();
  switchTab('main');
  updateBadges();

  const unreadNotif = state.notifications.find((n) => n.targetRole === role && !n.read);
  if (unreadNotif && !isElderly && !(role === 'helper' && !state.helperGuideSeen)) {
    const isH = role === 'helper';
    showPushToast(
      isH ? unreadNotif.title[state.helperLang] : unreadNotif.titleZh,
      isH ? unreadNotif.body[state.helperLang] : unreadNotif.bodyZh,
      unreadNotif.tone
    );
  }

  if (role === 'helper' && !state.helperGuideSeen) {
    state.helperGuideSeen = true;
    openHelperGuideModal();
  }
}

function updateAppChrome() {
  const isHelper = state.role === 'helper';
  const dict = I18N[state.helperLang];

  if (!state.role) return;
  const histTitleEl = document.getElementById('historyPageTitle');
  const spaceTitleEl = document.getElementById('spacePageTitle');
  if (state.role !== 'elderly') {
    const headerDate = isHelper ? dict.headerDate : '陳氏家庭';
    let greetingText = isHelper ? dict.headerGreeting : '早安，陳小姐';
    if (state.activeTab === 'history') {
      greetingText = isHelper ? dict.historyTitle : '歷史紀錄';
    } else if (state.activeTab === 'space') {
      greetingText = isHelper ? dict.spaceTitle : '家庭空間';
    }
    document.getElementById('appHeaderDate').textContent = state.activeTab === 'main'
      ? (isHelper ? dict.headerDate : '陳氏家庭 · 今日照護')
      : headerDate;
    document.getElementById('appHeaderGreeting').textContent = greetingText;
    document.getElementById('tabLabelMain').textContent = isHelper ? dict.tabMain : '今日照護';
    document.getElementById('tabLabelHistory').textContent = isHelper ? dict.tabHistory : '歷史紀錄';
    document.getElementById('tabLabelSpace').textContent = isHelper ? dict.tabSpace : '家庭空間';
    if (histTitleEl) histTitleEl.classList.add('hidden');
    if (spaceTitleEl) spaceTitleEl.classList.add('hidden');
  } else {
    if (histTitleEl) histTitleEl.classList.remove('hidden');
    if (spaceTitleEl) spaceTitleEl.classList.remove('hidden');
  }
}

function switchTab(tabName) {
  clearElderlyTimers();
  if (state.role === 'elderly' && tabName === 'space') tabName = 'main';
  state.activeTab = tabName;

  document.querySelectorAll('.bottom-nav-btn, .elderly-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });

  updateAppChrome();

  if (tabName === 'main') {
    document.getElementById('view-elderly').classList.toggle('hidden', state.role !== 'elderly');
    document.getElementById('view-helper').classList.toggle('hidden', state.role !== 'helper');
    document.getElementById('view-family').classList.toggle('hidden', state.role !== 'family');
    if (state.role === 'elderly') renderElderlyScreen();
    if (state.role === 'helper') renderHelperScreen();
    if (state.role === 'family') renderFamilyScreen();
  } else if (tabName === 'history') {
    renderHistoryTab();
  } else if (tabName === 'space') {
    renderSpaceTab();
  }
}

document.querySelectorAll('.bottom-nav-btn, .elderly-nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.getElementById('notifBellBtn').addEventListener('click', () => {
  renderNotifSheet();
  openSheet('notifModal');
});
document.getElementById('closeNotifXBtn').addEventListener('click', () => closeSheet('notifModal'));
document.getElementById('markAllReadBtn').addEventListener('click', () => {
  state.notifications.forEach((n) => {
    if (n.targetRole === state.role) n.read = true;
  });
  updateBadges();
  renderNotifSheet();
});
document.getElementById('pushToastClose').addEventListener('click', () => {
  document.getElementById('pushToast').classList.add('hidden');
});

/* ----------------------------------------------------------------------------
   8. XUAN PAPER HANDWRITING PAD (Fix #7: Stroke tracking, Undo Stroke, Resize redraw)
   ---------------------------------------------------------------------------- */
function setupHandwritingPad({ canvasId, wrapId, watermarkId, strokeInfoId, errorId }) {
  const canvas = document.getElementById(canvasId);
  const wrap = document.getElementById(wrapId);
  const watermark = document.getElementById(watermarkId);
  const strokeInfo = document.getElementById(strokeInfoId);
  const errorEl = document.getElementById(errorId);
  const ctx = canvas.getContext('2d');

  let drawing = false;
  let strokes = []; // Array of arrays of normalized { x, y }
  let curStroke = null;
  let cssW = 300;
  let cssH = 200;

  function redraw() {
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.strokeStyle = '#0F172A';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    strokes.forEach((s) => {
      if (s.length === 0) return;
      ctx.beginPath();
      ctx.moveTo(s[0].x * cssW, s[0].y * cssH);
      for (let i = 1; i < s.length; i += 1) {
        ctx.lineTo(s[i].x * cssW, s[i].y * cssH);
      }
      if (s.length === 1) {
        ctx.lineTo(s[0].x * cssW + 0.1, s[0].y * cssH + 0.1);
      }
      ctx.stroke();
    });
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    cssW = Math.max(rect.width, 220);
    cssH = Math.max(rect.height, 150);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function updateMeta() {
    const count = strokes.length;
    watermark.classList.toggle('hidden', count > 0);
    strokeInfo.textContent = count === 0 ? '未開始書寫' : `已書寫 ${count} 筆`;
  }

  function getNormPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.min(Math.max((e.clientX - rect.left) / Math.max(rect.width, 1), 0), 1),
      y: Math.min(Math.max((e.clientY - rect.top) / Math.max(rect.height, 1), 0), 1)
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (canvas.width === 0) resize();
    drawing = true;
    const p = getNormPoint(e);
    curStroke = [p];
    strokes.push(curStroke);
    errorEl.classList.add('hidden');
    redraw();
    updateMeta();
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || !curStroke) return;
    e.preventDefault();
    curStroke.push(getNormPoint(e));
    redraw();
  });

  const endDraw = () => {
    drawing = false;
    curStroke = null;
  };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
  window.addEventListener('resize', () => {
    if (wrap.offsetParent !== null) resize();
  });

  return {
    prepare() { requestAnimationFrame(() => resize()); },
    clear() {
      strokes = [];
      resize();
      errorEl.classList.add('hidden');
      updateMeta();
    },
    undoStroke() {
      if (strokes.length === 0) return;
      strokes.pop();
      redraw();
      updateMeta();
    },
    hasStrokes() { return strokes.length > 0; },
    showEmptyError() { errorEl.classList.remove('hidden'); }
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
   9. TAP-TO-START / TAP-TO-STOP RECORDING CONTROLLER
   ---------------------------------------------------------------------------- */
function createTapRecordController({ btnId, ringId, iconId, labelId, hintId, timerId, waveId, promptId, idleLabel, idleHint, idlePrompt, onStop }) {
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
    if (timerEl) { timerEl.classList.add('hidden'); timerEl.textContent = '00:00'; }
    if (waveEl) waveEl.classList.add('hidden');
    if (promptEl && idlePrompt) promptEl.textContent = idlePrompt;
  }

  btn.addEventListener('click', () => {
    if (!isRecording) {
      stopSpeaking();
      playChime('start');
      isRecording = true;
      seconds = 0;
      ring.classList.add('recording');
      btn.classList.add('recording');
      btn.setAttribute('aria-pressed', 'true');
      iconEl.innerHTML = ICONS.stop;
      labelEl.innerHTML = '再按一下<br />停止';
      hintEl.textContent = '正在錄音，講完請再按停';
      if (promptEl) promptEl.textContent = '我聽緊你講嘢…';
      if (timerEl) { timerEl.textContent = '00:00'; timerEl.classList.remove('hidden'); }
      if (waveEl) waveEl.classList.remove('hidden');
      if (activeRecInterval) clearInterval(activeRecInterval);
      activeRecInterval = setInterval(() => {
        seconds += 1;
        timerEl.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
      }, 1000);
    } else {
      playChime('stop');
      if (activeRecInterval) { clearInterval(activeRecInterval); activeRecInterval = null; }
      renderIdle();
      onStop();
    }
  });

  renderIdle();
  return { resetVisual: renderIdle };
}

const mainRecController = createTapRecordController({
  btnId: 'mainRecordBtn', ringId: 'mainRecordRing', iconId: 'mainRecordIcon',
  labelId: 'mainRecordLabel', hintId: 'mainRecordHint', timerId: 'mainRecTimer',
  waveId: 'mainWaveBars', promptId: 'mainRecPrompt',
  idleLabel: '點一下講', idleHint: '點一下開始，講完再按停', idlePrompt: '有咩想交代工人姐姐？',
  onStop: () => beginElderlyRecognition('voice')
});

const qRecController = createTapRecordController({
  btnId: 'qRecordBtn', ringId: 'qRecordRing', iconId: 'qRecordIcon',
  labelId: 'qRecordLabel', hintId: 'qRecordHint', timerId: 'qRecTimer',
  waveId: null, promptId: null,
  idleLabel: '點一下答', idleHint: '點一下開始，講完再按停', idlePrompt: null,
  onStop: () => beginQuestionRecognition('voice')
});

/* ----------------------------------------------------------------------------
   10. ELDERLY VIEW LOGIC (Multi-Question Queue, SVG 5s Countdown, Auto Readback)
   ---------------------------------------------------------------------------- */
const elderlyMainMode = document.getElementById('elderlyMainMode');
const elderlyDirectQuestionMode = document.getElementById('elderlyDirectQuestionMode');
const elderlyPendingBanner = document.getElementById('elderlyPendingBanner');

document.getElementById('ttsToggleBtn').addEventListener('click', () => {
  state.ttsEnabled = !state.ttsEnabled;
  const btn = document.getElementById('ttsToggleBtn');
  btn.classList.toggle('active', state.ttsEnabled);
  btn.setAttribute('aria-pressed', String(state.ttsEnabled));
  document.getElementById('ttsToggleLabel').textContent = state.ttsEnabled ? '語音開' : '語音關';
  if (!state.ttsEnabled) stopSpeaking();
});

document.getElementById('elderlyListenGuideBtn').addEventListener('click', () => {
  if (!state.ttsEnabled) {
    state.ttsEnabled = true;
    document.getElementById('ttsToggleBtn').classList.add('active');
    document.getElementById('ttsToggleLabel').textContent = '語音開';
  }
  const activeQ = state.questionQueue[0];
  const msg = activeQ && !state.questionDeferred
    ? `${activeQ.cantoneseQuestion}。點一下中間掣開始講，講完再按停。`
    : '點一下中間大掣開始錄音，講完再按停；亦可以切換去手寫字。';
  speakCantonese(msg, '正在播放操作指引…');
});

function renderElderlyScreen() {
  clearElderlyTimers();
  const activeQ = state.questionQueue[0];

  if (activeQ && !state.questionDeferred) {
    elderlyMainMode.classList.add('hidden');
    elderlyPendingBanner.classList.add('hidden');
    elderlyDirectQuestionMode.classList.remove('hidden');

    const totalQ = state.questionQueue.length;
    const queuePill = document.getElementById('eQueuePill');
    queuePill.classList.toggle('hidden', totalQ <= 1);
    queuePill.textContent = `第 1 題 / 共 ${totalQ} 題`;

    document.getElementById('elderlyDynamicQuestionText').textContent = activeQ.cantoneseQuestion;
    document.getElementById('elderlyDemoOriginNote').classList.toggle('hidden', !activeQ.isCustomTyped);
    document.getElementById('deferQuestionBtn').classList.remove('hidden');

    showQuestionInputStage(state.qInputMode);
    speakCantonese(`${activeQ.cantoneseQuestion}。點一下開始講，講完再按停。`, '正在為你讀出問題…');
    return;
  }

  elderlyDirectQuestionMode.classList.add('hidden');
  elderlyMainMode.classList.remove('hidden');
  if (state.questionQueue.length > 0) {
    elderlyPendingBanner.classList.remove('hidden');
    document.getElementById('elderlyPendingBannerText').textContent =
      `工人姐姐仲有 ${state.questionQueue.length} 條問題等緊你，點此答覆 →`;
  } else {
    elderlyPendingBanner.classList.add('hidden');
  }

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
  if (mode === 'handwrite') mainPad.prepare();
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
  if (mode === 'handwrite') qPad.prepare();
}

// Handwriting pad controls (Undo stroke + Clear + Recognize)
document.getElementById('mainUndoStrokeBtn').addEventListener('click', () => mainPad.undoStroke());
document.getElementById('mainClearCanvasBtn').addEventListener('click', () => mainPad.clear());
document.getElementById('mainRecognizeCanvasBtn').addEventListener('click', () => {
  if (!mainPad.hasStrokes()) {
    mainPad.showEmptyError();
    speakCantonese('請先喺格仔入面寫字呀', '提提你：請先寫字');
    return;
  }
  beginElderlyRecognition('handwrite');
});

document.getElementById('qUndoStrokeBtn').addEventListener('click', () => qPad.undoStroke());
document.getElementById('qClearCanvasBtn').addEventListener('click', () => qPad.clear());
document.getElementById('qRecognizeCanvasBtn').addEventListener('click', () => {
  if (!qPad.hasStrokes()) {
    qPad.showEmptyError();
    speakCantonese('請先寫低你嘅答覆呀', '提提你：請先寫字');
    return;
  }
  beginQuestionRecognition('handwrite');
});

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
    document.getElementById('elderlyConfirmHeader').textContent = source === 'handwrite' ? '我睇到的手寫指令' : '我聽到的指令';
    document.getElementById('elderlyConfirmText').textContent = `「${sample.text}」`;
    document.getElementById('elderlyRetryBtn').textContent = source === 'handwrite' ? '再寫過' : '講多次';

    speakCantonese(`我聽到你話：${sample.text}。啱唔啱呀？`, '正在為你讀出內容…');
  }, 1150);
}

document.getElementById('elderlyReplayConfirmBtn').addEventListener('click', () => {
  speakCantonese(`我聽到你話：${state.currentRecognizedText}`, '正在重播內容…');
});
document.getElementById('elderlyRetryBtn').addEventListener('click', () => {
  if (state.elderlyInputMode === 'handwrite') mainPad.clear();
  showElderlyMainInputStage(state.elderlyInputMode);
});

function startRingCountdown({ ringElId, textElId, onDone }) {
  const ringEl = document.getElementById(ringElId);
  const textEl = document.getElementById(textElId);
  const circ = 264; // 2 * pi * 42
  let remaining = 5;

  textEl.textContent = '5 秒後自動返回';
  ringEl.style.transition = 'none';
  ringEl.style.strokeDashoffset = '0';
  void ringEl.getBoundingClientRect();
  ringEl.style.transition = 'stroke-dashoffset 5s linear';
  ringEl.style.strokeDashoffset = String(circ);

  if (activeCountdownTimer) clearInterval(activeCountdownTimer);
  activeCountdownTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(activeCountdownTimer);
      activeCountdownTimer = null;
      onDone();
    } else {
      textEl.textContent = `${remaining} 秒後自動返回`;
    }
  }, 1000);
}

document.getElementById('elderlyConfirmSendBtn').addEventListener('click', () => {
  playChime('sent');
  const txt = state.currentRecognizedText;
  const srcZh = state.currentRecognizedSource === 'handwrite' ? '手寫' : '語音';
  const t = nowHHMM();

  if (state.currentRecognizedSample && state.currentRecognizedSample.task) {
    const def = state.currentRecognizedSample.task;
    const newId = `t-live-${Date.now()}`;
    state.tasks.unshift({
      id: newId,
      icon: def.icon,
      title: def.title,
      time: def.time,
      needsClarification: false,
      askedText: '',
      heardReply: def.heardReply,
      replyText: def.replyText,
      completed: false,
      status: 'normal',
      timeline: [{
        time: t,
        zh: `長者以${srcZh}發出：「${txt}」`,
        en: `Grandma sent via ${state.currentRecognizedSource}: "${txt}"`,
        tl: `Ipinadala ni Lola: "${txt}"`,
        id: `Dikirim Nenek: "${txt}"`
      }]
    });
    addNotification({
      targetRole: 'helper', targetTab: 'main', targetTaskId: newId, tone: 'slate',
      titleZh: '長者發出了新指令',
      title: { en: 'New instruction from Grandma', tl: 'Bagong utos mula kay Lola', id: 'Instruksi baru dari Nenek' },
      bodyZh: txt,
      body: { en: def.title.en, tl: def.title.tl, id: def.title.id }
    });
    addNotification({
      targetRole: 'family', targetTab: 'main', targetTaskId: newId, tone: 'slate',
      titleZh: `長者發出新${srcZh}指令`,
      bodyZh: `「${txt}」已同步至外傭清單。`
    });
  } else {
    addNotification({
      targetRole: 'helper', targetTab: 'main', targetTaskId: 't1', tone: 'slate',
      titleZh: '長者重新確認了今日指令',
      title: { en: 'Grandma re-sent today’s instructions', tl: 'Inulit ni Lola ang mga utos', id: 'Nenek mengirim ulang instruksi' },
      bodyZh: txt,
      body: { en: 'Please check Today’s Tasks list.', tl: 'Pakitingnan ang Mga Gawain Ngayon.', id: 'Silakan cek Tugas Hari Ini.' }
    });
    addNotification({
      targetRole: 'family', targetTab: 'main', targetTaskId: 't1', tone: 'slate',
      titleZh: `長者發出${srcZh}指令`,
      bodyZh: `「${txt}」`
    });
  }

  if (state.elderlyInputMode === 'handwrite') mainPad.clear();
  document.getElementById('elderlyConfirmBox').classList.add('hidden');
  document.getElementById('elderlySentBox').classList.remove('hidden');
  document.getElementById('elderlySentQuote').textContent = `「${txt}」`;

  speakCantonese('已經幫你傳送畀工人姐姐啦', '已傳送完成');
  startRingCountdown({
    ringElId: 'elderlyRingProgress',
    textElId: 'elderlyCountdownText',
    onDone: () => renderElderlyScreen()
  });
});

document.getElementById('elderlySentReturnBtn').addEventListener('click', () => renderElderlyScreen());

// Question Reply Flow (Queue-aware!)
document.getElementById('qReplayQuestionBtn').addEventListener('click', () => {
  const q = state.questionQueue[0];
  if (q) speakCantonese(q.cantoneseQuestion, '正在重播問題…');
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
    const q = state.questionQueue[0];
    const reply = q ? q.heardReply : '「係綠色包裝嗰隻豉油」';
    state.currentReplyText = reply;

    document.getElementById('qProcessingBox').classList.add('hidden');
    document.getElementById('qConfirmBox').classList.remove('hidden');
    document.getElementById('qConfirmHeader').textContent = source === 'handwrite' ? '我睇到的手寫答覆' : '我聽到你講';
    document.getElementById('qHeardReplyText').textContent = reply;
    document.getElementById('qRetryBtn').textContent = source === 'handwrite' ? '再寫過' : '講多次';

    speakCantonese(`你嘅答覆係：${reply.replace(/[「」]/g, '')}。傳送唔傳送？`, '正在為你讀出答覆…');
  }, 1100);
}

document.getElementById('qReplayReplyBtn').addEventListener('click', () => {
  speakCantonese(`你嘅答覆係：${state.currentReplyText.replace(/[「」]/g, '')}`, '正在重播答覆…');
});
document.getElementById('qRetryBtn').addEventListener('click', () => {
  if (state.qInputMode === 'handwrite') qPad.clear();
  showQuestionInputStage(state.qInputMode);
});

document.getElementById('qSendBtn').addEventListener('click', () => {
  playChime('sent');
  const q = state.questionQueue.shift();
  const replyText = state.currentReplyText || (q ? q.heardReply : '「係綠色包裝嗰隻豉油」');
  const t = nowHHMM();

  if (q) {
    const task = state.tasks.find((item) => item.id === q.taskId);
    if (task) {
      task.status = 'replied';
      task.needsClarification = false; // Fix #1: Clear soy sauce unclear flag once replied!
      task.timeline.push({
        time: t,
        zh: `長者回覆：${replyText}`,
        en: task.replyText.en,
        tl: task.replyText.tl,
        id: task.replyText.id
      });

      // Fix #5: Automatically mark Elderly unread notifications for this task as read!
      state.notifications.forEach((n) => {
        if (n.targetRole === 'elderly' && n.targetTaskId === task.id) n.read = true;
      });
      updateBadges();

      addNotification({
        targetRole: 'helper', targetTab: 'main', targetTaskId: task.id, tone: 'sage',
        titleZh: '長者已回覆你的提問',
        title: { en: 'Grandma replied!', tl: 'Sumagot na po si Lola!', id: 'Nenek sudah membalas!' },
        bodyZh: task.replyText.zh,
        body: { en: task.replyText.en, tl: task.replyText.tl, id: task.replyText.id }
      });
      addNotification({
        targetRole: 'family', targetTab: 'main', targetTaskId: task.id, tone: 'sage',
        titleZh: '外傭提問已獲長者澄清',
        bodyZh: `${task.title.zh} — 長者回覆：${replyText}`
      });
    }
  }

  if (state.qInputMode === 'handwrite') qPad.clear();
  document.getElementById('qConfirmBox').classList.add('hidden');
  document.getElementById('qSentBox').classList.remove('hidden');
  document.getElementById('deferQuestionBtn').classList.add('hidden');
  document.getElementById('qSentQuote').textContent = replyText;

  speakCantonese('已經幫你回覆工人姐姐啦', '已回覆完成');
  startRingCountdown({
    ringElId: 'qRingProgress',
    textElId: 'qCountdownText',
    onDone: () => renderElderlyScreen()
  });
});

document.getElementById('qSentReturnBtn').addEventListener('click', () => renderElderlyScreen());

/* ----------------------------------------------------------------------------
   11. HELPER VIEW (Things 3 Groups, Custom Circular Checks, Pure-Text Ask Sheet)
   ---------------------------------------------------------------------------- */
function openHelperGuideModal() {
  syncHelperGuideText();
  openSheet('helperGuideModal');
}

function syncHelperGuideText() {
  const dict = I18N[state.helperLang];
  document.getElementById('guideModalTitle').textContent = dict.guideTitle;
  document.getElementById('guideModalSubtitle').textContent = dict.guideSubtitle;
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
  document.querySelectorAll('.lang-seg-btn, .mini-lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  syncHelperGuideText();
  syncAskSheetText();
  updateAppChrome();
  if (state.role === 'helper') {
    if (state.activeTab === 'main') renderHelperScreen();
    if (state.activeTab === 'history') renderHistoryTab();
    if (state.activeTab === 'space') renderSpaceTab();
  }
}

document.querySelectorAll('.lang-seg-btn, .mini-lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setHelperLanguage(btn.dataset.lang));
});
document.getElementById('openHelperGuideBtn').addEventListener('click', openHelperGuideModal);
document.getElementById('closeHelperGuideBtn').addEventListener('click', () => closeSheet('helperGuideModal'));

// Fix #6: Unified Undoable Completion Function
function hideUndoToast() {
  if (undoToastTimer) { clearTimeout(undoToastTimer); undoToastTimer = null; }
  document.getElementById('undoToast').classList.add('hidden');
}

function showUndoToast(msg, withUndo = true) {
  const dict = I18N[state.helperLang];
  document.getElementById('undoToastText').textContent = msg;
  const undoBtn = document.getElementById('undoToastBtn');
  undoBtn.textContent = dict.toastUndoAction;
  undoBtn.classList.toggle('hidden', !withUndo);
  document.getElementById('undoToast').classList.remove('hidden');
  if (undoToastTimer) clearTimeout(undoToastTimer);
  undoToastTimer = setTimeout(() => hideUndoToast(), 4800);
}

function setTaskCompleted(task, nextState, { fromUndo = false } = {}) {
  lastUndoState = fromUndo ? null : { taskId: task.id, prevCompleted: task.completed };
  task.completed = nextState;
  const t = nowHHMM();
  task.timeline.push({
    time: t,
    zh: nextState ? '外傭已勾選完成' : '已復原至進行中',
    en: nextState ? 'Helper marked done.' : 'Reverted to To Do.',
    tl: nextState ? 'Minarkahang tapos ng helper.' : 'Binalik sa Gagawin.',
    id: nextState ? 'Ditandai selesai oleh helper.' : 'Dikembalikan ke Tugas.'
  });

  const dict = I18N[state.helperLang];
  showUndoToast(nextState ? dict.toastDone : dict.toastUndone, !fromUndo);
  renderHelperScreen();
}

document.getElementById('undoToastBtn').addEventListener('click', () => {
  if (!lastUndoState) return;
  const task = state.tasks.find((t) => t.id === lastUndoState.taskId);
  if (task) setTaskCompleted(task, lastUndoState.prevCompleted, { fromUndo: true });
});

// Pure-Text Ask Grandma Bottom Sheet (Option A — NO quick chips)
const askQuestionInput = document.getElementById('askQuestionInput');
const askInputError = document.getElementById('askInputError');
const askCharCount = document.getElementById('askCharCount');

function syncAskSheetText() {
  const lang = state.helperLang;
  const dict = I18N[lang];
  document.getElementById('askModalTitle').textContent = dict.askModalTitle;
  document.getElementById('askInputLabel').textContent = dict.askInputLabel;
  askQuestionInput.placeholder = dict.askInputPlaceholder;
  askInputError.textContent = dict.askEmptyError;
  document.getElementById('askTranslateNote').textContent = dict.askTranslateNote;
  document.getElementById('cancelAskModalBtn').textContent = dict.askCancel;
  document.getElementById('confirmAskModalBtn').textContent = dict.askSend;

  if (activeAskTargetId) {
    const task = state.tasks.find((t) => t.id === activeAskTargetId);
    if (task) {
      document.getElementById('askModalTaskIcon').innerHTML = ICONS[task.icon] || ICONS.shopping;
      document.getElementById('askModalTaskTitle').textContent = task.title[lang];
      document.getElementById('askModalTaskTime').textContent = task.time[lang];
    }
  }
}

function openAskModal(taskId) {
  activeAskTargetId = taskId;
  askQuestionInput.value = '';
  askQuestionInput.classList.remove('is-invalid');
  askInputError.classList.add('hidden');
  askCharCount.textContent = '0 / 200';
  syncAskSheetText();
  openSheet('askQuestionModal');
  setTimeout(() => askQuestionInput.focus(), 80);
}

askQuestionInput.addEventListener('input', () => {
  askCharCount.textContent = `${askQuestionInput.value.length} / 200`;
  if (askQuestionInput.value.trim()) {
    askQuestionInput.classList.remove('is-invalid');
    askInputError.classList.add('hidden');
  }
});

document.getElementById('closeAskModalXBtn').addEventListener('click', () => closeSheet('askQuestionModal'));
document.getElementById('cancelAskModalBtn').addEventListener('click', () => closeSheet('askQuestionModal'));

document.getElementById('askQuestionForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const questionText = askQuestionInput.value.trim();
  if (!questionText) {
    askQuestionInput.classList.add('is-invalid');
    askInputError.classList.remove('hidden');
    askQuestionInput.focus();
    return;
  }
  const targetId = activeAskTargetId;
  closeSheet('askQuestionModal');
  enqueueHelperQuestion(targetId, questionText);
});

// Fix #3: Multi-Question Queue (Never drops previous unanswered questions!)
function enqueueHelperQuestion(taskId, customQuestion) {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) return;

  task.status = 'waiting';
  task.completed = false;
  task.askedText = customQuestion;
  const t = nowHHMM();

  task.timeline.push({
    time: t,
    zh: `外傭提問：「${customQuestion}」`,
    en: `Helper asked: "${customQuestion}"`,
    tl: `Tanong ng helper: "${customQuestion}"`,
    id: `Helper bertanya: "${customQuestion}"`
  });

  const displayQ = `工人姐姐問你：「${customQuestion}」`;
  const existing = state.questionQueue.find((q) => q.taskId === task.id);
  if (existing) {
    existing.rawQuestion = customQuestion;
    existing.cantoneseQuestion = displayQ;
  } else {
    state.questionQueue.push({
      taskId: task.id,
      rawQuestion: customQuestion,
      cantoneseQuestion: displayQ,
      isCustomTyped: true,
      heardReply: task.heardReply
    });
  }
  state.questionDeferred = false;

  addNotification({
    targetRole: 'elderly', targetTab: 'main', targetTaskId: task.id, tone: 'amber',
    titleZh: '工人姐姐有嘢問你',
    bodyZh: displayQ
  });
  addNotification({
    targetRole: 'family', targetTab: 'main', targetTaskId: task.id, tone: 'amber',
    titleZh: '外傭發起澄清提問',
    bodyZh: `${task.title.zh} — 「${customQuestion}」`
  });

  showPushToast(
    state.helperLang === 'en' ? 'Question sent to Grandma' : state.helperLang === 'tl' ? 'Naipadala kay Lola' : 'Terkirim ke Nenek',
    `"${customQuestion}"`,
    'amber'
  );
  renderHelperScreen();
}

function buildHelperTaskCard(task, lang, dict) {
  const isWaiting = task.status === 'waiting';
  const isReplied = task.status === 'replied';
  const isAmber = isWaiting || (task.needsClarification && !task.completed);

  const card = document.createElement('div');
  card.dataset.taskId = task.id;
  card.className = 't-card' + (isAmber ? ' is-amber' : '') + (isReplied && !task.completed ? ' is-replied' : '') + (task.completed ? ' is-done' : '');

  // Custom circular check button
  const checkBtn = document.createElement('button');
  checkBtn.type = 'button';
  checkBtn.className = 'circle-check-btn' + (task.completed ? ' checked' : '') + (isWaiting ? ' waiting' : '');
  checkBtn.disabled = isWaiting;
  checkBtn.setAttribute('aria-label', task.title[lang]);
  checkBtn.setAttribute('aria-pressed', String(task.completed));
  checkBtn.innerHTML = `<span class="circle-visual">${ICONS.check}</span>`;
  checkBtn.addEventListener('click', () => setTaskCompleted(task, !task.completed));

  const body = document.createElement('div');
  body.className = 'task-body';

  const titleEl = document.createElement('div');
  titleEl.className = 't-title' + (task.completed ? ' done' : '');
  titleEl.textContent = task.title[lang];

  const meta = document.createElement('div');
  meta.className = 't-meta-row';
  const timeEl = document.createElement('span');
  timeEl.className = 't-time';
  timeEl.textContent = task.time[lang];
  meta.appendChild(timeEl);

  if (isWaiting) {
    const p = document.createElement('span');
    p.className = 't-status-pill amber';
    p.textContent = dict.pillWaiting;
    meta.appendChild(p);
  } else if (task.needsClarification && !task.completed) {
    const p = document.createElement('span');
    p.className = 't-status-pill amber';
    p.textContent = dict.pillNeedsCheck;
    meta.appendChild(p);
  } else if (isReplied && !task.completed) {
    const p = document.createElement('span');
    p.className = 't-status-pill sage';
    p.textContent = dict.pillReplied;
    meta.appendChild(p);
  }

  body.appendChild(titleEl);
  body.appendChild(meta);

  if (task.askedText && (isWaiting || isReplied)) {
    const qNote = document.createElement('div');
    qNote.className = 't-quote-note ' + (isWaiting ? 'amber' : 'neutral');
    qNote.textContent = `${dict.youAsked} "${task.askedText}"`;
    body.appendChild(qNote);
  }

  if (isReplied && !task.completed) {
    const rNote = document.createElement('div');
    rNote.className = 't-quote-note sage';
    rNote.textContent = task.replyText[lang];
    body.appendChild(rNote);
  }

  // Right-side smart action (Fix #6: Completed hides Ask, Replied offers Ask Again)
  const actBtn = document.createElement('button');
  actBtn.type = 'button';
  if (task.completed) {
    actBtn.className = 't-action-btn undo';
    actBtn.textContent = `↺ ${dict.undoBtn}`;
    actBtn.addEventListener('click', () => setTaskCompleted(task, false));
  } else if (isWaiting) {
    actBtn.className = 't-action-btn waiting';
    actBtn.textContent = dict.waitingBtn;
    actBtn.disabled = true;
  } else {
    actBtn.className = 't-action-btn ' + (task.needsClarification ? 'ask-amber' : 'ask');
    actBtn.textContent = isReplied ? dict.askAgainBtn : dict.askBtn;
    actBtn.addEventListener('click', () => openAskModal(task.id));
  }

  card.appendChild(checkBtn);
  card.appendChild(body);
  card.appendChild(actBtn);
  return card;
}

function renderHelperScreen() {
  const lang = state.helperLang;
  const dict = I18N[lang];
  document.getElementById('helperGuideBtnText').textContent = dict.guideBtn;
  document.getElementById('legendConfirm').textContent = dict.legendConfirm;
  document.getElementById('legendToday').textContent = dict.legendToday;
  document.getElementById('legendDone').textContent = dict.legendDone;

  const confirmTasks = state.tasks.filter((t) => !t.completed && (t.status === 'waiting' || t.needsClarification));
  const todayTasks = state.tasks.filter((t) => !t.completed && t.status !== 'waiting' && !t.needsClarification);
  const doneTasks = state.tasks.filter((t) => t.completed);

  const container = document.getElementById('helperGroupsContainer');
  container.innerHTML = '';

  const appendGroup = (label, items, isAmber = false) => {
    if (items.length === 0) return;
    const grp = document.createElement('div');
    grp.className = 'group-block';
    const head = document.createElement('div');
    head.className = 'group-title' + (isAmber ? ' amber' : '');
    head.innerHTML = `<span>${escapeHtml(label)}</span><span>${items.length}</span>`;
    const list = document.createElement('div');
    list.className = 'editorial-task-list';
    items.forEach((t) => list.appendChild(buildHelperTaskCard(t, lang, dict)));
    grp.appendChild(head);
    grp.appendChild(list);
    container.appendChild(grp);
  };

  appendGroup(dict.groupConfirm, confirmTasks, true);
  appendGroup(dict.groupToday, todayTasks, false);
  appendGroup(dict.groupDone, doneTasks, false);
}

/* ----------------------------------------------------------------------------
   12. FAMILY VIEW (100% Traditional Chinese + Apple Health Ring — Exact Counts!)
   ---------------------------------------------------------------------------- */
function renderFamilyScreen() {
  const total = state.tasks.length;
  const completed = state.tasks.filter((t) => t.completed).length;
  const unclear = state.tasks.filter((t) => !t.completed && (t.status === 'waiting' || t.needsClarification)).length;
  const proceeding = total - completed - unclear;

  const circ = 289; // 2 * pi * 46
  const ratio = total === 0 ? 0 : completed / total;
  document.getElementById('famProgressRing').style.strokeDashoffset = String(circ * (1 - ratio));
  document.getElementById('famRingNum').textContent = `${completed}/${total}`;
  document.getElementById('famCountDone').textContent = String(completed);
  document.getElementById('famCountProceeding').textContent = String(proceeding);
  document.getElementById('famCountUnclear').textContent = String(unclear);
  document.getElementById('familyTotalLabel').textContent = `共 ${total} 項`;
  document.getElementById('familySummaryLine').textContent = unclear > 0
    ? `今日共 ${total} 項照護指令，已完成 ${completed} 項，尚有 ${unclear} 項待澄清確認。`
    : `今日共 ${total} 項照護指令，全部已清楚同步，已完成 ${completed} 項。`;

  const container = document.getElementById('familyTaskContainer');
  container.innerHTML = '';

  state.tasks.forEach((task) => {
    const isWaiting = task.status === 'waiting';
    const isReplied = task.status === 'replied';
    const isUnclear = !task.completed && (isWaiting || task.needsClarification);

    const card = document.createElement('div');
    card.dataset.taskId = task.id;
    card.className = 't-card' + (isUnclear ? ' is-amber' : '') + (isReplied && !task.completed ? ' is-replied' : '') + (task.completed ? ' is-done' : '');

    const icon = document.createElement('div');
    icon.className = 'ro-icon ' + (task.completed ? 'sage' : isUnclear ? 'amber' : 'slate');
    icon.textContent = task.completed ? '✓' : isUnclear ? '?' : '•';

    const body = document.createElement('div');
    body.className = 'task-body';

    const titleEl = document.createElement('div');
    titleEl.className = 't-title' + (task.completed ? ' done' : '');
    titleEl.textContent = task.title.zh;

    const meta = document.createElement('div');
    meta.className = 't-meta-row';
    const timeEl = document.createElement('span');
    timeEl.className = 't-time';
    timeEl.textContent = task.time.zh;
    const statusPill = document.createElement('span');
    statusPill.className = 't-status-pill ' + (task.completed ? 'sage' : isUnclear ? 'amber' : isReplied ? 'sage' : 'slate');
    statusPill.textContent = task.completed ? '已完成' : isWaiting ? '等待回覆' : task.needsClarification ? '待澄清' : isReplied ? '已回覆' : '進行中';

    meta.appendChild(timeEl);
    meta.appendChild(statusPill);
    body.appendChild(titleEl);
    body.appendChild(meta);

    if (task.askedText && (isWaiting || isReplied)) {
      const qNote = document.createElement('div');
      qNote.className = 't-quote-note ' + (isWaiting ? 'amber' : 'neutral');
      qNote.textContent = `外傭提問：「${task.askedText}」`;
      body.appendChild(qNote);
    }

    if (isReplied && !task.completed) {
      const rNote = document.createElement('div');
      rNote.className = 't-quote-note sage';
      rNote.textContent = `長者已回覆：${task.replyText.zh}`;
      body.appendChild(rNote);
    }

    card.appendChild(icon);
    card.appendChild(body);
    container.appendChild(card);
  });
}

/* ----------------------------------------------------------------------------
   13. TAB 2: DEDUPLICATED CLOSED-LOOP HISTORY + ELDERLY AUDIO LIST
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

function buildHistoryItems() {
  const isHelper = state.role === 'helper';
  const lang = state.helperLang;
  const dict = I18N[lang];

  const liveItems = state.tasks.map((t) => {
    const isWaiting = t.status === 'waiting';
    const isUnclear = !t.completed && (isWaiting || t.needsClarification);
    return {
      category: t.completed ? 'completed' : 'proceeding',
      isAmber: isUnclear,
      pillClass: t.completed ? 'sage' : isUnclear ? 'amber' : 'slate',
      date: isHelper ? `${dict.liveLabel} · ${t.time[lang]}` : `今日 · ${t.time.zh}`,
      status: t.completed
        ? (isHelper ? dict.pillDone : '已完成')
        : isWaiting
        ? (isHelper ? dict.pillWaiting : '等待回覆')
        : t.needsClarification
        ? (isHelper ? dict.pillNeedsCheck : '待澄清')
        : (isHelper ? dict.pillProceeding : '進行中'),
      title: isHelper ? t.title[lang] : t.title.zh,
      speakText: `${t.title.zh}，狀態係${t.completed ? '已完成' : isWaiting ? '等待你回覆' : t.needsClarification ? '待澄清' : '進行中'}`,
      timeline: t.timeline.map((step) => ({
        time: step.time,
        text: isHelper ? step[lang] : step.zh
      }))
    };
  });

  const archived = state.archivedHistory.map((a) => ({
    category: 'completed',
    isAmber: false,
    pillClass: 'sage',
    date: isHelper ? a.date[lang] : a.dateZh,
    status: isHelper ? dict.pillDone : '已完成',
    title: isHelper ? a.title[lang] : a.titleZh,
    speakText: `${a.dateZh}，${a.titleZh}，已經完成。`,
    timeline: a.timeline.map((step) => ({
      time: step.time,
      text: isHelper ? step[lang] : step.zh
    }))
  }));

  return [...liveItems, ...archived];
}

function renderHistoryTab() {
  const isElderly = state.role === 'elderly';
  const isHelper = state.role === 'helper';
  const dict = I18N[state.helperLang];

  document.getElementById('historyPageTitle').textContent = isElderly ? '聽紀錄' : isHelper ? dict.historyTitle : '歷史紀錄';
  document.getElementById('filterAllLabel').textContent = isHelper ? dict.filterAll : '全部';
  document.getElementById('filterProceedingLabel').textContent = isHelper ? dict.filterProceeding : '進行中';
  document.getElementById('filterCompletedLabel').textContent = isHelper ? dict.filterCompleted : '已完成';

  const allItems = buildHistoryItems();
  const proceeding = allItems.filter((i) => i.category === 'proceeding');
  const completed = allItems.filter((i) => i.category === 'completed');

  document.getElementById('filterAllCount').textContent = String(allItems.length);
  document.getElementById('filterProceedingCount').textContent = String(proceeding.length);
  document.getElementById('filterCompletedCount').textContent = String(completed.length);

  const visible = state.historyFilter === 'proceeding' ? proceeding : state.historyFilter === 'completed' ? completed : allItems;
  const container = document.getElementById('historyListContainer');
  container.innerHTML = '';

  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = isHelper ? dict.emptyFilter : '此分類暫時未有紀錄。';
    container.appendChild(empty);
    return;
  }

  visible.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'h-card' + (item.isAmber ? ' is-amber' : '') + (isElderly ? ' h-card-elderly' : '');

    if (isElderly) {
      card.innerHTML = `
        <div class="h-head">
          <span class="h-date">${escapeHtml(item.date)}</span>
          <span class="t-status-pill ${item.pillClass}">${escapeHtml(item.status)}</span>
        </div>
        <div class="h-title">${escapeHtml(item.title)}</div>
      `;
      const listenBtn = document.createElement('button');
      listenBtn.type = 'button';
      listenBtn.className = 'elderly-listen-row-btn';
      listenBtn.innerHTML = `${ICONS.speaker}<span>讀畀我聽</span>`;
      listenBtn.addEventListener('click', () => speakCantonese(item.speakText, '正在為你讀出紀錄…'));
      card.appendChild(listenBtn);
    } else {
      const stepsHtml = item.timeline.map((s) =>
        `<div class="h-step"><span class="h-step-time">${escapeHtml(s.time)}</span>${escapeHtml(s.text)}</div>`
      ).join('');
      card.innerHTML = `
        <div class="h-head">
          <span class="h-date">${escapeHtml(item.date)}</span>
          <span class="t-status-pill ${item.pillClass}">${escapeHtml(item.status)}</span>
        </div>
        <div class="h-title">${escapeHtml(item.title)}</div>
        <div class="h-timeline">${stepsHtml}</div>
      `;
    }
    container.appendChild(card);
  });
}

/* ----------------------------------------------------------------------------
   14. TAB 3: FAMILY SPACE (Refined Editorial Explore Cards)
   ---------------------------------------------------------------------------- */
function renderSpaceTab() {
  const isHelper = state.role === 'helper';
  const lang = state.helperLang;
  const dict = I18N[lang];
  document.getElementById('spacePageTitle').textContent = isHelper ? dict.spaceTitle : '家庭空間';
  document.getElementById('spacePageSubtitle').textContent = isHelper ? dict.spaceSubtitle : '為陳氏家庭預留的貼心照護延伸工具';

  const modules = [
    {
      tone: 'blue',
      icon: ICONS.memory,
      title: isHelper ? { en: 'Memory Layer', tl: 'Memory Layer', id: 'Memory Layer' }[lang] : '專屬記憶庫',
      badge: isHelper ? { en: 'Soon', tl: 'Malapit na', id: 'Segera' }[lang] : '即將推出',
      desc: isHelper
        ? { en: 'Saved care rules: no beef, low sugar, medicine schedules & clinic details.', tl: 'Mga paalala: bawal sa baka, oras ng gamot, at klinika.', id: 'Aturan tetap: tanpa sapi, jadwal obat, dan alamat klinik.' }[lang]
        : '記錄長者稱呼、飲食禁忌（唔食牛／少甜）、食藥時間與常去醫院。'
    },
    {
      tone: 'teal',
      icon: ICONS.photo,
      title: isHelper ? { en: 'Family Moments', tl: 'Mga Larawan ng Pamilya', id: 'Foto & Pesan Keluarga' }[lang] : '相簿與語音問候',
      badge: isHelper ? { en: 'Soon', tl: 'Malapit na', id: 'Segera' }[lang] : '即將推出',
      desc: isHelper
        ? { en: 'Send daily family photos and Cantonese voice notes straight to Grandma.', tl: 'Magpadala ng larawan at mensaheng boses para kay Lola.', id: 'Kirim foto harian dan pesan suara hangat untuk Nenek.' }[lang]
        : '子女隨時分享生活照與粵語問候語音，陪伴長者安心生活。'
    },
    {
      tone: 'rose',
      icon: ICONS.phone,
      title: isHelper ? { en: 'Emergency Card', tl: 'Emergency Card', id: 'Kartu Darurat' }[lang] : '緊急聯絡與住址卡',
      badge: isHelper ? { en: 'Planned', tl: 'Naka-plano', id: 'Direncanakan' }[lang] : '規劃中',
      desc: isHelper
        ? { en: 'One-tap calls for family employer, clinic hotline, and bilingual address.', tl: 'Mabilisang tawag sa employer, klinika, at address card.', id: 'Panggil cepat ke keluarga, klinik, dan kartu alamat dwibahasa.' }[lang]
        : '一鍵撥打雇主與診所熱線，並附中英對照住址卡方便覆診。'
    },
    {
      tone: 'indigo',
      icon: ICONS.calendar,
      title: isHelper ? { en: 'Weekly Routine', tl: 'Lingguhang Iskedyul', id: 'Jadwal Mingguan' }[lang] : '日常照護時間表',
      badge: isHelper ? { en: 'Planned', tl: 'Naka-plano', id: 'Direncanakan' }[lang] : '規劃中',
      desc: isHelper
        ? { en: 'Recurring reminders for check-ups, light walks, and prescription refills.', tl: 'Mga paalala para sa check-up at pagbili ng gamot.', id: 'Pengingat rutin kontrol dokter dan tebus obat.' }[lang]
        : '整合覆診日、散步與配藥提醒，讓全家同步掌握生活節奏。'
    }
  ];

  const container = document.getElementById('spaceModulesContainer');
  container.innerHTML = '';
  modules.forEach((m) => {
    const card = document.createElement('div');
    card.className = 'space-card';
    card.innerHTML = `
      <div class="space-icon-tile ${m.tone}" aria-hidden="true">${m.icon}</div>
      <div class="space-copy">
        <div class="space-title-row">
          <span class="space-title">${escapeHtml(m.title)}</span>
          <span class="space-badge">${escapeHtml(m.badge)}</span>
        </div>
        <p class="space-desc">${escapeHtml(m.desc)}</p>
      </div>
      <svg class="row-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
    `;
    container.appendChild(card);
  });
}

// Boot
updateBadges();
updateDemoBarState();
