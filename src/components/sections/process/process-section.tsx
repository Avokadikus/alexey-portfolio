import { ProcessStepCard } from "./process-step-card";
import { processSteps } from "./process.data";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-6 py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Process
          </p>

          <h2
            id="process-title"
            className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-white lg:text-5xl"
          >
            Как я прохожу путь от задачи до готового решения
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Я стараюсь не просто писать код, а понимать задачу, проектировать
            структуру, собирать рабочее решение и доводить детали до аккуратного
            состояния.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/4.5 px-5 py-4 shadow-xl shadow-black/20 backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
            Workflow
          </p>

          <p className="mt-2 max-w-56 text-sm font-medium leading-6 text-white/70">
            Understand, design, build, polish
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {processSteps.map((step, index) => (
          <ProcessStepCard key={step.id} step={step} index={index} />
        ))}
      </div>
    </section>
  );
}