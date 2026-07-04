import type { Project } from "./projects.types";

export const projects = [
  {
    id: "avokadochat",
    title: "AvokadoChat",
    subtitle: "Realtime Android Messenger",
    category: "Android / Realtime",
    year: "2026",
    role: "Android Developer",
    description:
      "Мессенджер с приватными чатами, профилями, медиа, локальным кэшем, realtime-синхронизацией и устойчивой доставкой сообщений.",
    impact:
      "Проект показывает работу с архитектурой приложения, состояниями UI, offline-first логикой, базой данных, realtime-событиями и продуктовым UX.",
    features: [
      "Room как локальный source of truth",
      "Realtime-обновления через Supabase",
      "Pending / failed / retry состояния сообщений",
      "Чистое разделение UI, data и domain-логики",
    ],
    stack: ["Kotlin", "Compose", "Room", "Supabase", "MVVM"],
    isFeatured: true,
  },
  {
    id: "biomind-ai",
    title: "BioMind AI",
    subtitle: "AI Wellness Mobile App",
    category: "Flutter / Product",
    year: "2026",
    role: "Flutter Developer",
    description:
      "AI-wellness приложение с наставниками, чатом, прогрессом, профилем, онбордингом и мягким продуктовым UX.",
    impact:
      "Проект показывает работу с feature-first архитектурой, Riverpod, навигацией, локальным хранением и продуманной визуальной системой.",
    features: [
      "Feature-first структура приложения",
      "Riverpod для управления состоянием",
      "GoRouter для навигации",
      "Calm Fantasy Wellness UI",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "GoRouter"],
  },
  {
    id: "alexey-portfolio",
    title: "Alexey Portfolio",
    subtitle: "Frontend Portfolio Website",
    category: "Frontend / Portfolio",
    year: "2026",
    role: "Frontend Developer",
    description:
      "Персональный сайт-портфолио на Next.js с современным UI, адаптивом, компонентной структурой и визуальной системой.",
    impact:
      "Проект показывает умение собирать не просто страницу, а аккуратный интерфейс с архитектурой, данными, секциями и переиспользуемыми компонентами.",
    features: [
      "Feature-based структура секций",
      "Типизированные данные через TypeScript",
      "Адаптивный layout",
      "Cinematic background и glass UI",
    ],
    stack: ["Next.js", "TypeScript", "React", "Tailwind"],
  },
  {
    id: "guideforge",
    title: "GuideForge",
    subtitle: "Gaming Guides Platform",
    category: "Frontend / Platform",
    year: "2026",
    role: "Frontend Developer",
    description:
      "Платформа для гайдов с каталогом, страницами материалов, личным кабинетом автора и редактором Markdown.",
    impact:
      "Проект показывает работу с App Router, структурой страниц, компонентами, данными и пользовательским сценарием автора.",
    features: [
      "Каталог гайдов и страницы материалов",
      "Markdown renderer",
      "Dashboard автора",
      "Live preview редактора",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Zod"],
  },
    {
    id: "travelata-pwa",
    title: "Travelata PWA",
    subtitle: "Travel Office Landing",
    category: "Frontend / PWA",
    year: "2026",
    role: "Frontend Developer",
    description:
      "PWA-лендинг для офиса путешествий с акцентом на понятную структуру, быстрый доступ к контактам и адаптивный интерфейс.",
    impact:
      "Проект показывает работу с лендингом, мобильной подачей, CTA-блоками, структурой страницы и базовым PWA-подходом.",
    features: [
      "Адаптивная структура лендинга",
      "Контактные CTA-блоки",
      "PWA-подход для мобильного доступа",
      "Аккуратная визуальная подача услуги",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "PWA"],
  },
] satisfies Project[];