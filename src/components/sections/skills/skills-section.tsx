import { SkillCard } from "./skill-card";
import { skillGroups } from "./skills.data";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-6 py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Skills
          </p>

          <h2
            id="skills-title"
            className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-white lg:text-5xl"
          >
            Навыки, которые помогают строить реальные продукты
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Я развиваюсь не только в технологиях, но и в подходе к разработке:
            архитектура, читаемость, UI, состояние приложения, данные и
            рабочий процесс.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/4.5 px-5 py-4 shadow-xl shadow-black/20 backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
            Mindset
          </p>

          <p className="mt-2 max-w-56 text-sm font-medium leading-6 text-white/70">
            Build clearly, improve step by step, keep code maintainable
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, index) => (
          <SkillCard key={group.id} group={group} index={index} />
        ))}
      </div>
    </section>
  );
}