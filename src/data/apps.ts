export interface AppFeature {
  title: string;
  desc: string;
}

export interface AppGalleryItem {
  src: string;
  alt: string;
}

export interface AppItem {
  id: string;
  name: string;
  category: string;
  platform: string;
  status: string;
  isLive: boolean;
  tagline: string;
  description: string;
  accentColor: string;
  highlightColor: string;
  glowColor: string;
  icon: string;
  iconFallback: string;
  shot: string;
  shotFallback: string;
  video: string;
  gallery: AppGalleryItem[];
  features: AppFeature[];
  ctaText: string;
  webUrl: string;
  appStoreUrl?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  privacyUrl: string;
}

export const APPS_DATA: AppItem[] = [
  {
    id: "accrual",
    name: "Accrual",
    category: "Finance",
    platform: "Web & iOS",
    status: "Live on iOS & Web",
    isLive: true,
    tagline: "Where numbers become foresight.",
    description:
      "Private financial intelligence with voice input, receipt OCR, bank-statement parsing, NFC e-money, 10,000-iteration Monte Carlo simulation, and FIRE projections.",
    accentColor: "#454a54",
    highlightColor: "#94a3b8",
    glowColor: "rgba(69, 74, 84, 0.45)",
    icon: "/assets/accrual-icon.webp",
    iconFallback: "/assets/accrual-icon.jpg",
    shot: "/assets/accrual.webp",
    shotFallback: "/assets/accrual.jpg",
    video: "/assets/accrual-preview.mp4",
    gallery: [
      { src: "/assets/accrual.webp", alt: "Accrual balance sheet & liquidity" },
      { src: "/assets/accrual-shot-2.webp", alt: "Accrual unified ledger search" },
      { src: "/assets/accrual-shot-3.webp", alt: "Accrual one-tap receipt scanning" },
    ],
    features: [
      {
        title: "Effortless capture",
        desc: 'Speak a phrase like "kopi 20 ribu" to log a transaction, scan receipts with OCR, parse BCA, Mandiri, and Jenius statements, or read Flazz e-money via NFC.',
      },
      {
        title: "Probabilistic foresight",
        desc: "Run 10,000-iteration Monte Carlo simulations, model Lean, Fat, and Coast FIRE horizons, and trace every rupiah through Sankey cashflow diagrams.",
      },
      {
        title: "Private by design",
        desc: "Built offline-first with AES-256 encryption inside a quiet monochrome glass interface.",
      },
    ],
    ctaText: "Launch Web App",
    webUrl: "https://accrual-dashboard.accrual-project-app.workers.dev/",
    appStoreUrl: "https://apps.apple.com/id/app/accrual-expense-budget-log/id6825272166",
    instagramUrl: "https://www.instagram.com/accrual.app/",
    instagramHandle: "@accrual.app",
    privacyUrl: "/privacy/accrual",
  },
  {
    id: "rimba",
    name: "Rimba",
    category: "Focus",
    platform: "Web & iOS",
    status: "Live on iOS & Web",
    isLive: true,
    tagline: "Where attention becomes a forest.",
    description:
      "Focus timer where a 3D isometric tree grows in real time, with co-op planting and weekly streaks that cultivate your personal sanctuary.",
    accentColor: "#1f7a4a",
    highlightColor: "#34d399",
    glowColor: "rgba(31, 122, 74, 0.45)",
    icon: "/assets/rimba-icon.webp",
    iconFallback: "/assets/rimba-icon.jpg",
    shot: "/assets/rimba.webp",
    shotFallback: "/assets/rimba.jpg",
    video: "/assets/rimba-preview.mp4",
    gallery: [
      { src: "/assets/rimba.webp", alt: "Rimba 3D sanctuary island" },
      { src: "/assets/rimba-shot-1.webp", alt: "Rimba focus session timer" },
      { src: "/assets/rimba-shot-3.webp", alt: "Rimba weekly sanctuary streak" },
    ],
    features: [
      {
        title: "Real-time growth",
        desc: "Start a focus timer and watch a tree grow in real time; leave the app mid-session and the tree withers.",
      },
      {
        title: "Plant together",
        desc: "Join co-op planting sessions with friends to cultivate shared discipline and mutual accountability.",
      },
      {
        title: "Living 3D sanctuary",
        desc: "Build weekly focus streaks that expand and protect your personal 3D voxel forest island.",
      },
    ],
    ctaText: "Visit Website",
    webUrl: "https://rimba-website.jagarimba-tetaplestari.workers.dev/",
    appStoreUrl: "https://apps.apple.com/id/app/rimba-focus-digital-forest/id6825621183",
    instagramUrl: "https://www.instagram.com/rimba.app/",
    instagramHandle: "@rimba.app",
    privacyUrl: "/privacy/rimba",
  },
  {
    id: "tts-bareng",
    name: "TTS Bareng",
    category: "Game",
    platform: "Web & iOS",
    status: "Live on iOS & Web",
    isLive: true,
    tagline: "Kata-kata, dimainkan bareng.",
    description:
      "Permainan teka-teki silang multipemain modern dengan 220 bab, 2.652 kata baku KBBI, papan ko-op langsung via tautan/QR, Arena 1v1, dan tantangan Daily Rush.",
    accentColor: "#9a2238",
    highlightColor: "#fb7185",
    glowColor: "rgba(154, 34, 56, 0.45)",
    icon: "/assets/tts-icon.webp",
    iconFallback: "/assets/tts-icon.jpg",
    shot: "/assets/tts.webp",
    shotFallback: "/assets/tts.jpg",
    video: "/assets/tts-preview.mp4",
    gallery: [
      { src: "/assets/tts.webp", alt: "Papan permainan teka-teki silang TTS Bareng" },
      { src: "/assets/tts-shot-1.webp", alt: "Mode pertarungan Arena 1v1 TTS Bareng" },
      { src: "/assets/tts-shot-2.webp", alt: "Kombo kata dan animasi visual Liquid Glass" },
    ],
    features: [
      {
        title: "220 bab & 2.652 kata KBBI",
        desc: "Jelajahi 12 tema Nusantara dengan 8 tampilan Liquid Glass yang bekerja mulus secara offline-first.",
      },
      {
        title: "Papan ko-op langsung",
        desc: "Mainkan satu papan teka-teki silang bersama teman secara real-time cukup lewat tautan instan atau scan kode QR.",
      },
      {
        title: "Arena 1v1 & Daily Rush",
        desc: "Uji kecepatan di mode Tug-of-War, Speed Race, serta tantangan harian 90 detik dengan papan peringkat nasional setiap 00:00 WIB.",
      },
    ],
    ctaText: "Visit Website",
    webUrl: "https://tts-bareng-web.akashaaa-id.workers.dev/",
    appStoreUrl: "https://apps.apple.com/id/app/tts-bareng-teka-teki-silang/id6825594780",
    instagramUrl: "https://www.instagram.com/mabar.tekatekisilang/",
    instagramHandle: "@mabar.tekatekisilang",
    privacyUrl: "/privacy/tts-bareng",
  },
  {
    id: "noticed",
    name: "Noticed",
    category: "Notes",
    platform: "Web & iOS",
    status: "Live on iOS & Web",
    isLive: true,
    tagline: "Where a passing moment becomes permanent.",
    description:
      "Field notebook and editorial journal with a 3D spatial bookshelf, manuscript stream, tactile highlighters, superscript footnotes, and Zen Reading Mode.",
    accentColor: "#7a4d2a",
    highlightColor: "#fbbf24",
    glowColor: "rgba(122, 77, 42, 0.45)",
    icon: "/assets/noticed-icon.webp",
    iconFallback: "/assets/noticed-icon.jpg",
    shot: "/assets/noticed.webp",
    shotFallback: "/assets/noticed.jpg",
    video: "/assets/noticed-preview.mp4",
    gallery: [
      { src: "/assets/noticed.webp", alt: "Noticed manuscript view & tactile typography" },
      { src: "/assets/noticed-shot-2.webp", alt: "Noticed polaroid strips and field memories" },
      { src: "/assets/noticed-shot-3.webp", alt: "Noticed unhurried Zen Reading Mode" },
    ],
    features: [
      {
        title: "3D spatial bookshelf",
        desc: "Organize field notebooks bound in tactile buckram cloth and foil stamping, blending Penguin Classics, Moleskine, and Apple Liquid Glass.",
      },
      {
        title: "Editorial manuscript stream",
        desc: "Write with inline highlighters in Amber, Sage, and Cobalt, superscript footnotes, and an unhurried Zen Reading Mode.",
      },
      {
        title: "Living memory media",
        desc: "Attach polaroid strips, 30-second muted looping video clips, and tactile voice memos for moments you want to keep forever.",
      },
    ],
    ctaText: "Visit Website",
    webUrl: "https://noticed-web.callipolis-inc.workers.dev/",
    appStoreUrl: "https://apps.apple.com/id/app/noticed-notes-on-noticing/id6825621463",
    instagramUrl: "https://www.instagram.com/noticeed.app/",
    instagramHandle: "@noticeed.app",
    privacyUrl: "/privacy/noticed",
  },
  {
    id: "trouvaille",
    name: "Trouvaille",
    category: "Camera",
    platform: "iOS",
    status: "Live on iOS",
    isLive: true,
    tagline: "In the quiet light.",
    description:
      "A quiet 35mm film camera, darkroom, and editorial composition studio for iPhone with 13 film emulsions, 18 organic optics, Dual Preset layering, 16 print frames, and 100% on-device grading.",
    accentColor: "#4f647d",
    highlightColor: "#9ab7d6",
    glowColor: "rgba(79, 100, 125, 0.45)",
    icon: "/assets/trouvaille-icon.webp",
    iconFallback: "/assets/trouvaille-icon.jpg",
    shot: "/assets/trouvaille-app.webp",
    shotFallback: "/assets/trouvaille-app.jpg",
    video: "",
    gallery: [
      { src: "/assets/trouvaille-app.webp", alt: "Trouvaille live 35mm film viewfinder" },
      { src: "/assets/trouvaille-shot-2.webp", alt: "Trouvaille film settings & darkroom" },
      { src: "/assets/trouvaille-shot-3.webp", alt: "Trouvaille editorial print composition" },
    ],
    features: [
      {
        title: "Live 35mm viewfinder",
        desc: "Preview 13 film emulsions, mood looks, focal tags, and level guides directly before you press the shutter.",
      },
      {
        title: "Darkroom & Dual Preset",
        desc: "Develop photos on-device with Light, Color, Grain, Fade, 18 organic optics, and Dual Preset layering.",
      },
      {
        title: "16 editorial frames",
        desc: "Compose finished prints, film strips, diptychs, and posters on museum paper stocks with up to 2K export.",
      },
    ],
    ctaText: "Visit Website",
    webUrl: "https://trouvaille-web.trouvaillee-app.workers.dev/",
    appStoreUrl: "https://apps.apple.com/id/app/trouvaille-camera-editor/id6837070541",
    instagramUrl: "https://www.instagram.com/trooou.vaille/",
    instagramHandle: "@trooou.vaille",
    privacyUrl: "/privacy/trouvaille",
  },
];
