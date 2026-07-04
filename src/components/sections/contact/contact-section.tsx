import { ContactLinkCard } from "./contact-link-card";
import { contactLinks } from "./contact.data";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-6 py-24"
    >
      <div className="relative overflow-hidden rounded-[2.75rem] border border-white/10 bg-white/4.5 p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl md:p-10 lg:p-12">
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-emerald-300/18 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-cyan-300/10 blur-[120px]" />

        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Contact
          </p>

          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <h2
                id="contact-title"
                className="max-w-3xl text-4xl font-black tracking-tight text-white lg:text-5xl"
              >
                Готов обсудить проект, задачу или возможность поработать вместе
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
                Если тебе нужен разработчик, который думает не только о коде,
                но и о структуре, UI, качестве и результате — напиши мне.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
                Availability
              </p>

              <p className="mt-3 text-sm font-medium leading-6 text-white/70">
                Открыт к frontend, Android и продуктовым задачам, где важны
                аккуратная реализация и понятная архитектура.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {contactLinks.map((link) => (
              <ContactLinkCard key={link.id} link={link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}