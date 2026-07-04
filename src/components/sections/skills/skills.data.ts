import type { SkillGroup } from "./skills.types";

export const skillGroups = [
  {
    id: "android",
    title: "Android Development",
    label: "Mobile",
    description:
      "Разработка Android-приложений с продуманной архитектурой, состояниями UI, локальным хранением и realtime-сценариями.",
    skills: [
      "Jetpack Compose UI",
      "MVVM и управление состоянием",
      "Room как локальный источник данных",
      "Realtime-чаты и синхронизация",
    ],
    tools: ["Kotlin", "Compose", "Room", "Supabase", "Git"],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    label: "Web",
    description:
      "Создание современных веб-интерфейсов на Next.js с компонентной структурой, адаптивом и чистой типизацией.",
    skills: [
      "Компонентная архитектура",
      "Адаптивные интерфейсы",
      "Типизированные данные",
      "Работа с визуальной системой",
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    id: "architecture",
    title: "Architecture Thinking",
    label: "System",
    description:
      "Умение разделять ответственность, выносить данные, типы и UI, а также строить код так, чтобы проект можно было расширять.",
    skills: [
      "Feature-based структура",
      "Разделение UI и данных",
      "Переиспользуемые компоненты",
      "Чистые границы ответственности",
    ],
    tools: ["Clean Architecture", "TypeScript", "MVVM", "Modules"],
  },
  {
    id: "workflow",
    title: "Developer Workflow",
    label: "Process",
    description:
      "Практический рабочий процесс: Git, отладка, постепенный рефакторинг, проверка UI и доведение задач до результата.",
    skills: [
      "Git и работа с ветками",
      "Code review мышление",
      "Debugging и исправление ошибок",
      "Пошаговая сборка фич",
    ],
    tools: ["Git", "VS Code", "DevTools", "Terminal"],
  },
] satisfies SkillGroup[];