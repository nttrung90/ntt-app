export type Lang = "vi" | "en";

export const LANGS: Lang[] = ["vi", "en"];

export function isLang(x: string): x is Lang {
  return x === "vi" || x === "en";
}

export const siteConfig = {
  name: "NTT Apps",
  tagline: "Ứng dụng hữu ích cho mọi người",
  taglineEn: "Useful apps for everyone",
  // Domain thật sau khi deploy (dùng cho sitemap + robots)
  url: "https://nttapp.vercel.app",
  email: "firstntt90@gmail.com",
};

export function siteTagline(lang: Lang): string {
  return lang === "en" ? siteConfig.taglineEn : siteConfig.tagline;
}

export interface AppInfo {
  slug: string;
  name: string;
  packageName: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
  /** Link Google Play; để trống nếu chưa phát hành -> hiển thị "Sắp ra mắt" */
  playStoreUrl: string;
  /** Nhãn trạng thái riêng khi chưa có link (VD: "Tham gia thử nghiệm"); bỏ trống -> dùng "Sắp ra mắt" */
  statusLabel?: string;
  statusLabelEn?: string;
  /** Thông tin chương trình thử nghiệm: nút mở bảng hướng dẫn 3 bước (vào group -> nhận thử nghiệm -> cài đặt) */
  testing?: {
    groupEmail: string;
    groupUrl: string;
    optInUrl: string;
    installUrl: string;
  };
  /** Màu gradient cho icon placeholder, ví dụ "from-emerald-500 to-teal-700" */
  gradient: string;
  /** Tên file icon trong /public/icons/<slug>.png — để trống thì dùng chữ cái đầu */
  iconFile?: string;
  /** URL icon (ưu tiên hơn iconFile) — dùng ảnh từ CDN Google Play */
  iconUrl?: string;
  /** true = đã có nội dung privacy policy trong content/privacy/<slug>.md */
  hasPrivacyPolicy: boolean;
  /** true = đã có trang hướng dẫn xóa tài khoản trong content/delete-account/<slug>.md */
  hasAccountDeletionPage?: boolean;
}

export interface LocalizedApp extends AppInfo {
  lang: Lang;
  lTagline: string;
  lDescription: string;
  lFeatures: string[];
}

export function localizeApp(app: AppInfo, lang: Lang): LocalizedApp {
  return {
    ...app,
    lang,
    lTagline: lang === "en" ? app.taglineEn : app.tagline,
    lDescription: lang === "en" ? app.descriptionEn : app.description,
    lFeatures: lang === "en" ? app.featuresEn : app.features,
  };
}

export const apps: AppInfo[] = [
  {
    slug: "lich-viet",
    iconUrl: "https://play-lh.googleusercontent.com/VzXpFGaAnU5vHVeS5l-SRBWA375yy8yjYLGw4rVC6NNgYjO1sfi26wErcl_tlr3lb-cA6fPFJN8cv7rmfVzRqA=s512-rw",
    name: "Lịch Việt (Vạn Niên)",
    packageName: "com.lichviet.vannienntt",
    tagline: "Xem lịch âm dương không lo quảng cáo làm phiền bạn",
    taglineEn: "Lunar–solar calendar without annoying ads",
    description:
      "Lịch Việt (Vạn Niên) là ứng dụng xem lịch âm – dương chính xác cho người Việt: tra cứu ngày tốt xấu, đổi ngày âm dương, nhắc sự kiện — với trải nghiệm gọn nhẹ, không bị quảng cáo làm phiền.",
    descriptionEn:
      "Lịch Việt (Vạn Niên) is an accurate lunar–solar calendar app: look up auspicious dates, convert between lunar and solar dates, and get event reminders — a lightweight experience free of annoying ads.",
    features: [
      "Xem lịch âm – dương theo ngày, tháng, năm",
      "Đổi nhanh ngày dương ↔ ngày âm",
      "Tra ngày tốt, giờ hoàng đạo",
      "Nhắc sự kiện: sinh nhật, giỗ chạp, lịch hẹn",
      "Giao diện gọn nhẹ, không quảng cáo gây phiền",
    ],
    featuresEn: [
      "Lunar–solar calendar by day, month, and year",
      "Quick solar ↔ lunar date conversion",
      "Auspicious-day and lucky-hour lookup",
      "Event reminders: birthdays, anniversaries, appointments",
      "Lightweight UI, no annoying ads",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.lichviet.vannienntt",
    gradient: "from-amber-500 to-red-600",
    hasPrivacyPolicy: true,
  },
  {
    slug: "t-scanner",
    iconUrl: "https://play-lh.googleusercontent.com/8UGuwJ5zUTzAlBAml4sijii71YHXRozHGhEmvMuzHique0l3ZPjkUi_Izh6Y2GDBtrDCnz84K0WOvDz6QWCP=s512-rw",
    name: "T-Scanner",
    packageName: "com.tscanner.app",
    tagline: "Quét tài liệu, OCR tiếng Việt ngay trên điện thoại",
    taglineEn: "Scan documents with OCR right on your phone",
    description:
      "T-Scanner biến điện thoại thành máy quét tài liệu bỏ túi: chụp ảnh tài liệu, hóa đơn, giấy tờ rồi trích xuất văn bản (OCR tiếng Việt / tiếng Anh), xuất PDF — toàn bộ xử lý ngay trên thiết bị, không tải tài liệu lên máy chủ.",
    descriptionEn:
      "T-Scanner turns your phone into a pocket document scanner: capture documents, receipts, and papers, then extract text (Vietnamese/English OCR) and export PDFs — everything processed on-device, never uploaded to any server.",
    features: [
      "Quét tài liệu, hóa đơn, giấy tờ bằng camera",
      "OCR tiếng Việt & tiếng Anh (Tesseract + ML Kit)",
      "Xuất PDF, ghép ảnh dài",
      "Xử lý 100% trên thiết bị — riêng tư tối đa",
      "Không cần tài khoản để dùng tính năng quét",
    ],
    featuresEn: [
      "Scan documents, receipts, and papers with your camera",
      "Vietnamese & English OCR (Tesseract + ML Kit)",
      "PDF export and long-image stitching",
      "100% on-device processing — maximum privacy",
      "No account needed for scanning features",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.tscanner.app",
    gradient: "from-sky-500 to-indigo-700",
    hasPrivacyPolicy: true,
  },
  {
    slug: "t-emulator",
    iconUrl: "https://play-lh.googleusercontent.com/w4NVUy6RBtE3jyO56Xi-47_XgNi7-fO-DioSED2hhaUY7ZLU1HjAh2bPCY1XfsUmzvpZvLa_EEjaGU9h0kY4djI=s512-rw",
    name: "T-Emulator",
    packageName: "com.temulator.app",
    tagline: "Giả lập NES, SNES, GBA và các hệ máy game cổ điển — tiếng Việt, chơi offline",
    taglineEn: "NES, SNES, GBA emulator for classic games — offline play",
    description:
      "T-Emulator là trình giả lập các hệ máy game cổ điển của Nintendo trên Android: NES, SNES, Game Boy, Game Boy Color, Game Boy Advance (GBA) và nhiều hệ máy khác. Chọn ROM do bạn tự cung cấp từ máy và chơi ngay với phím cảm ứng tối ưu từng hệ máy, lưu game 10 slot, tua nhanh, cheat Game Genie/Action Replay — hoàn toàn offline, không cần tài khoản.",
    descriptionEn:
      "T-Emulator is an emulator for classic Nintendo game systems on Android: NES, SNES, Game Boy, Game Boy Color, Game Boy Advance (GBA) and more. Pick a self-provided ROM from your device and play instantly with touch controls optimized per system, 10 save slots, fast-forward, Game Genie/Action Replay cheats — fully offline, no account required.",
    features: [
      "Hỗ trợ NES, SNES, Game Boy, Game Boy Color, GBA và nhiều hệ máy khác",
      "Chọn và chạy ROM trực tiếp từ thiết bị",
      "Phím cảm ứng với layout riêng cho từng hệ máy",
      "Lưu/tải game 10 slot + Quick Save/Quick Load",
      "Chế độ Rewind và Turbo Boost",
      "Tùy chỉnh hiển thị: FPS, bộ lọc ảnh, scanline, xoay màn hình",
      "Hỗ trợ cheat Game Genie và Action Replay",
      "Chụp ảnh màn hình khi chơi",
      "Giao diện tiếng Việt và tiếng Anh",
      "Chạy hoàn toàn offline, không cần tài khoản",
    ],
    featuresEn: [
      "Support for NES, SNES, Game Boy, Game Boy Color, GBA and more classic systems",
      "Pick and run ROMs directly from your device",
      "Touch controls with per-system layouts",
      "10 save slots + Quick Save/Quick Load",
      "Rewind mode and Turbo Boost",
      "Display options: FPS, video filters, scanlines, screen rotation",
      "Game Genie and Action Replay cheat support",
      "Screenshot capture while playing",
      "Vietnamese and English interface",
      "Fully offline, no account required",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.temulator.app",
    gradient: "from-violet-500 to-purple-800",
    hasPrivacyPolicy: true,
  },
  {
    slug: "clock-chess",
    iconFile: "clock-chess.svg",
    name: "Clock Chess",
    packageName: "com.ntt.clockchess",
    tagline: "Đồng hồ bấm giờ cho cờ vua, cờ tướng, cờ vây, cờ caro",
    taglineEn: "Chess clock for chess, xiangqi, go and gomoku",
    description:
      "Clock Chess là ứng dụng đồng hồ bấm giờ cho 2 người chơi các môn cờ: cờ vua, cờ tướng, cờ vây, cờ caro. Hỗ trợ 6 chế độ tính giờ (Sudden Death, Fischer, Bronstein, Hourglass, Byo-yomi...), 14 preset có sẵn cho từng môn cờ, tự tạo preset riêng, chạy chính xác ngay cả khi khóa màn hình — hoàn toàn offline, không cần tài khoản.",
    descriptionEn:
      "Clock Chess is a 2-player chess clock for board games: chess, xiangqi, go and gomoku. It supports 6 time controls (Sudden Death, Fischer, Bronstein, Hourglass, Byo-yomi and more), 14 built-in presets per game, custom presets, and accurate timing even with the screen locked — fully offline, no account required.",
    features: [
      "6 chế độ tính giờ: Sudden Death, Fischer, Bronstein, Hourglass, Byo-yomi...",
      "14 preset có sẵn cho cờ vua, cờ tướng, cờ vây",
      "Tự tạo, sửa, xóa preset thời gian riêng",
      "Chạy chính xác khi khóa màn hình (foreground service)",
      "Âm thanh + rung khi chuyển lượt và hết giờ",
      "Tự tạm dừng khi có cuộc gọi đến",
      "Giữ màn hình luôn sáng trong ván đấu",
      "Giao diện tiếng Việt và tiếng Anh",
      "Hoàn toàn offline, không cần tài khoản",
    ],
    featuresEn: [
      "6 time controls: Sudden Death, Fischer, Bronstein, Hourglass, Byo-yomi and more",
      "14 built-in presets for chess, xiangqi and go",
      "Create, edit and delete your own custom presets",
      "Accurate timing with screen locked (foreground service)",
      "Sound + vibration on move switch and time-up",
      "Auto-pause on incoming calls",
      "Keep screen on during games",
      "Vietnamese and English interface",
      "Fully offline, no account required",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ntt.clockchess",
    gradient: "from-red-500 to-orange-600",
    hasPrivacyPolicy: true,
  },
  {
    slug: "12-cross-testers",
    iconFile: "12-cross-testers.svg",
    name: "12 Cross Testers",
    packageName: "com.ntt.crosstest",
    tagline: "Cộng đồng kiểm thử chéo giúp vượt qua yêu cầu 20 tester / 14 ngày của Google Play",
    taglineEn: "Cross-testing community to pass Google Play's 20-tester / 14-day requirement",
    description:
      "12 Cross Testers là nền tảng cộng đồng giúp các nhà phát triển Android kiểm thử chéo ứng dụng để đáp ứng yêu cầu closed testing 14 ngày với 20 tester của Google Play. Đăng chiến dịch kiểm thử cho app của bạn, tham gia kiểm thử app của người khác, check-in hàng ngày, tích điểm Credit và theo dõi tiến độ 14 ngày của từng tester.",
    descriptionEn:
      "12 Cross Testers is a community platform that helps Android developers cross-test their apps to meet Google Play's 14-day closed testing requirement with 20 testers. Publish a testing campaign for your app, join testing for others, check in daily, earn Credit points, and track each tester's 14-day progress.",
    features: [
      "Đăng chiến dịch kiểm thử cho ứng dụng của bạn",
      "Tham gia kiểm thử ứng dụng của cộng đồng",
      "Check-in hàng ngày, theo dõi tiến độ 14 ngày của từng tester",
      "Hệ thống điểm Credit thưởng cho tester tích cực",
      "Bảng xếp hạng tester",
      "Đăng nhập nhanh bằng tài khoản Google",
      "Góp ý và đánh giá 1–5 sao cho từng ứng dụng",
      "Nhắc nhở check-in hàng ngày lúc 20:00",
    ],
    featuresEn: [
      "Publish testing campaigns for your apps",
      "Join testing for community apps",
      "Daily check-ins with per-tester 14-day progress tracking",
      "Credit point system rewarding active testers",
      "Tester leaderboard",
      "Fast sign-in with Google account",
      "Feedback and 1–5 star ratings for each app",
      "Daily check-in reminder at 20:00",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ntt.crosstest",
    gradient: "from-blue-600 to-indigo-900",
    hasPrivacyPolicy: true,
    hasAccountDeletionPage: true,
  },
  {
    slug: "t-note",
    iconFile: "t-note.svg",
    name: "T-Note",
    packageName: "com.ntt.notentt",
    tagline: "Ứng dụng ghi chú ưu tiên ngoại tuyến, đồng bộ đa thiết bị",
    taglineEn: "Offline-first notes app with multi-device sync",
    description:
      "T-Note là ứng dụng ghi chú đa nền tảng (Android, iOS, Windows) hoạt động theo kiến trúc ưu tiên ngoại tuyến: ghi chú được lưu ngay trên thiết bị, đồng bộ qua Firebase khi bạn đăng nhập và sao lưu vào Google Drive cá nhân của bạn. Hỗ trợ checklist việc cần làm, gắn nhãn, ghim và tìm kiếm ghi chú — không quảng cáo, không theo dõi.",
    descriptionEn:
      "T-Note is a cross-platform notes app (Android, iOS, Windows) built offline-first: your notes are stored on your device, synced via Firebase when you sign in, and backed up to your own Google Drive. It supports checklists, tags, pinning and fast search — no ads, no tracking.",
    features: [
      "Ghi chú + checklist việc cần làm",
      "Hoạt động hoàn toàn ngoại tuyến, không cần tài khoản",
      "Đồng bộ ghi chú qua Firebase khi đăng nhập",
      "Sao lưu vào thư mục riêng trên Google Drive của bạn",
      "Gắn nhãn, ghim, lưu trữ và thùng rác",
      "Tìm kiếm ghi chú nhanh",
      "Giao diện Sáng / Tối / theo hệ thống",
      "Không quảng cáo, không SDK theo dõi",
    ],
    featuresEn: [
      "Notes + to-do checklists",
      "Works fully offline, no account required",
      "Sync notes via Firebase when signed in",
      "Back up to a private folder in your own Google Drive",
      "Tags, pin, archive and trash",
      "Fast note search",
      "Light / Dark / system theme",
      "No ads, no tracking SDKs",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ntt.notentt",
    gradient: "from-sky-400 to-blue-600",
    hasPrivacyPolicy: true,
  },
  {
    slug: "t-ebook",
    iconFile: "t-ebook.svg",
    name: "T-Ebook",
    packageName: "com.ntt.tebook",
    tagline: "Ứng dụng đọc sách đa định dạng, ưu tiên cục bộ, không quảng cáo",
    taglineEn: "Multi-format ebook reader, local-first, no ads",
    description:
      "T-Ebook là ứng dụng đọc sách đa nền tảng (Android, Desktop, Web) theo triết lý ưu tiên cục bộ: sách, ghi chú, highlight và tiến trình đọc được lưu ngay trên thiết bị, không cần tài khoản. Hỗ trợ nhiều định dạng EPUB, PDF, MOBI, AZW3, TXT...; đồng bộ qua dịch vụ đám mây cá nhân (Google Drive, OneDrive, WebDAV...) khi bạn chủ động bật; kèm dịch thuật, tra từ điển, đọc TTS và trợ lý AI tùy chọn.",
    descriptionEn:
      "T-Ebook is a cross-platform ebook reader (Android, Desktop, Web) built local-first: your books, notes, highlights and reading progress are stored right on your device, no account required. It supports many formats — EPUB, PDF, MOBI, AZW3, TXT and more — syncs via your personal cloud storage (Google Drive, OneDrive, WebDAV...) when you choose to enable it, and offers translation, dictionary lookup, TTS and optional AI assistance.",
    features: [
      "Đọc nhiều định dạng: EPUB, PDF, MOBI, AZW3, TXT...",
      "Đọc offline hoàn toàn, không cần tài khoản",
      "Ghi chú, highlight, bookmark và thống kê đọc",
      "Đồng bộ qua Google Drive, OneDrive, WebDAV...",
      "Dịch thuật, tra từ điển, đọc TTS, OCR",
      "Tùy chỉnh font chữ, cỡ chữ, theme giao diện",
      "Xuất ghi chú sang Notion, Obsidian, Anki...",
      "Không quảng cáo, không theo dõi",
    ],
    featuresEn: [
      "Read many formats: EPUB, PDF, MOBI, AZW3, TXT and more",
      "Fully offline reading, no account required",
      "Notes, highlights, bookmarks and reading stats",
      "Sync via Google Drive, OneDrive, WebDAV and more",
      "Translation, dictionary lookup, TTS, OCR",
      "Customizable fonts, text size and themes",
      "Export notes to Notion, Obsidian, Anki and more",
      "No ads, no tracking",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ntt.tebook",
    gradient: "from-orange-500 to-amber-500",
    hasPrivacyPolicy: true,
  },
  {
    slug: "t-battery",
    iconFile: "t-battery.svg",
    name: "T-Battery",
    packageName: "com.ntt.tbattery",
    tagline: "Theo dõi pin chi tiết: lịch sử sạc/xả, biểu đồ, cảnh báo — 100% trên thiết bị",
    taglineEn: "Detailed battery tracking: charge history, charts and alarms — 100% on-device",
    description:
      "T-Battery là ứng dụng theo dõi pin chuyên sâu cho Android: xem trực tiếp mức pin, nhiệt độ, điện áp, dòng điện và công suất; ghi lại lịch sử sạc/xả thành biểu đồ theo thời gian; ước tính thời gian sạc đầy hoặc thời gian sử dụng còn lại và cảnh báo pin theo ngưỡng bạn thiết lập. Mọi dữ liệu được xử lý và lưu ngay trên thiết bị — không Internet, không quảng cáo, không theo dõi.",
    descriptionEn:
      "T-Battery is an in-depth battery monitoring app for Android: view live battery level, temperature, voltage, current and power; record charge/discharge history as charts over time; estimate time to full charge or remaining usage time, and get battery alarms at thresholds you set. All data is processed and stored right on your device — no Internet, no ads, no tracking.",
    features: [
      "Xem trực tiếp mức pin, nhiệt độ, điện áp, dòng điện, công suất",
      "Lịch sử sạc/xả dạng biểu đồ theo thời gian",
      "Ước tính thời gian sạc đầy và thời gian sử dụng còn lại",
      "Cảnh báo pin theo ngưỡng: đầy pin, quá nhiệt, mức pin",
      "Thông báo thường trực, widget và Live Updates (Android 16+)",
      "Xuất lịch sử CSV/JSON, sao lưu và khôi phục dữ liệu",
      "Thông số nâng cao qua Root/Shizuku (tùy chọn)",
      "100% trên thiết bị — không Internet, không quảng cáo, không theo dõi",
    ],
    featuresEn: [
      "Live battery level, temperature, voltage, current and power",
      "Charge/discharge history as charts over time",
      "Estimates for time to full charge and remaining usage time",
      "Threshold battery alarms: full charge, overheating, battery level",
      "Persistent notification, widgets and Live Updates (Android 16+)",
      "CSV/JSON history export, backup and restore",
      "Advanced readings via Root/Shizuku (optional)",
      "100% on-device — no Internet, no ads, no tracking",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ntt.tbattery",
    gradient: "from-emerald-500 to-green-700",
    hasPrivacyPolicy: true,
  },
];

export function getApp(slug: string): AppInfo | undefined {
  return apps.find((a) => a.slug === slug);
}
