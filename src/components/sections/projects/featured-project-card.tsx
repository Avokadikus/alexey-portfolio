import type { Project } from "./projects.types";

type FeaturedProjectCardProps = {
  readonly project: Project;
};

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className="group relative overflow-hidden rounded-[2.5rem] border border-emerald-300/20 bg-white/5.5 p-6 shadow-2xl shadow-black/40 backdrop-blur-2xl md:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-emerald-300/90 to-transparent" />

      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-emerald-300/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-cyan-300/10 blur-[120px]" />

      <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Featured case
          </p>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
            {project.category}
          </p>

          <h3
            id={`${project.id}-title`}
            className="mt-4 text-4xl font-black tracking-tight text-white lg:text-5xl"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base font-semibold text-white/45">
            {project.subtitle}
          </p>

          <p className="mt-6 text-base leading-8 text-white/68">
            {project.description}
          </p>

          <p className="mt-6 rounded-3xl border border-emerald-300/15 bg-emerald-300/[0.07] px-5 py-4 text-sm font-medium leading-6 text-emerald-100/85">
            {project.impact}
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/35">
                Role
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {project.role}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/35">
                Year
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {project.year}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-sm font-semibold text-emerald-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-black/25 p-5 shadow-inner shadow-black/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.18),transparent_34%)]" />

          <div className="relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">
                  Architecture map
                </p>

                <p className="mt-2 text-sm font-bold text-white">
                  Offline-first realtime flow
                </p>
              </div>

              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-300">
                Stable
              </span>
            </div>

            <div className="mt-5 grid gap-3">
              {project.features.map((feature, index) => (
                <div
                  key={feature}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/4.5 px-4 py-3 text-sm font-medium leading-6 text-white/70"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-300/10 text-xs font-black text-emerald-300">
                    {index + 1}
                  </span>

                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-black/35 p-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-white/40">message_pipeline.ts</span>
                <span className="text-emerald-300">online</span>
              </div>

              <div className="mt-4 space-y-2 text-white/55">
                <p>
                  <span className="text-emerald-300">01</span> Room stores local
                  state
                </p>
                <p>
                  <span className="text-emerald-300">02</span> Supabase pushes
                  realtime events
                </p>
                <p>
                  <span className="text-emerald-300">03</span> UI reacts from
                  single source of truth
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}