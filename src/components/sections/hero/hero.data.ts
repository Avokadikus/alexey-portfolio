import type { HeroData } from "./hero.types";

export const heroData = {
  eyebrow: "Kotlin | React | Next.js",
  title: "Алексей Юрьев — Android и Frontend разработчик",
  description:
    "Создаю мобильные приложения, современные веб-интерфейсы и продукты с чистой архитектурой, продуманным UI и понятной логикой.",
  primaryAction: {
    label: "Смотреть проекты",
    href: "#projects",
  },
  secondaryAction: {
    label: "Связаться",
    href: "#contact",
  },
  stack: ["Kotlin", "Jetpack Compose", "Next.js", "TypeScript", "Tailwind"],
  focus: {
    label: "Developer cockpit",
    title: "Production-grade интерфейсы",
    description:
      "Развиваю проекты так, чтобы они выглядели не как учебные демки, а как реальные продукты: с архитектурой, адаптивом, чистым UI и понятной структурой.",
    items: ["Clean Architecture", "Modern UI", "Realtime logic"],
    stats: [
      {
        label: "Focus",
        value: "Product UI",
      },
      {
        label: "Level",
        value: "Junior+",
      },
      {
        label: "Stack",
        value: "Mobile/Web",
      },
    ],
    terminalLines: [
      "build: portfolio-ui compiled",
      "architecture: feature-first",
      "status: polishing visual system",
    ],
  },
} satisfies HeroData;