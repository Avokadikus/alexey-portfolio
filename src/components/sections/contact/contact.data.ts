import type { ContactLink } from "./contact.types";

export const contactLinks = [
  {
    id: "telegram",
    label: "Telegram",
    value: "@AlexeyYurev",
    href: "https://t.me/AlexeyYurev",
    description: "Самый быстрый способ связаться и обсудить проект или задачу.",
  },
  {
    id: "email",
    label: "Email",
    value: "avokadikus@gmail.com",
    href: "mailto:avokadikus@gmail.com",
    description: "Подходит для предложений, вакансий и подробного описания задачи.",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Avokadikus",
    href: "https://github.com/Avokadikus",
    description: "Код, проекты и развитие как разработчика.",
  },
] satisfies ContactLink[];