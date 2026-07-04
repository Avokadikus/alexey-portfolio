import type { ProcessStep } from "./process.types";

type ProcessStepCardProps = {
  readonly step: ProcessStep;
  readonly index: number;
};

export function ProcessStepCard({ step, index }: ProcessStepCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative overflow-hidden rounded-4xl border border-white/10 bg-white/4.5 p-6 shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/35 hover:bg-white/6.5">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-300/12 blur-[90px] transition duration-500 group-hover:bg-emerald-300/20" />

      <div className="relative">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              {step.phase}
            </p>

            <h3 className="mt-4 text-2xl font-black tracking-tight text-white">
              {step.title}
            </h3>
          </div>

          <span className="shrink-0 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-bold text-white/45">
            {number}
          </span>
        </div>

        <p className="mt-5 text-base leading-7 text-white/65">
          {step.description}
        </p>

        <ul className="mt-6 grid gap-3">
          {step.points.map((point) => (
            <li
              key={point}
              className="flex gap-3 rounded-2xl border border-white/10 bg-white/4.5 px-4 py-3 text-sm font-medium leading-6 text-white/68"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.9)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}