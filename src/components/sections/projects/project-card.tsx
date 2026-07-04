import type { Project } from "./projects.types";

type ProjectCardProps = {
  readonly project: Project;
  readonly index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const projectNumber = String(index + 2).padStart(2, "0");
  const visibleFeatures = project.features.slice(0, 3);

  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className="group relative overflow-hidden rounded-4xl border border-white/10 bg-white/4.5 p-6 shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/35 hover:bg-white/6.5"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-300/12 blur-[90px] transition duration-500 group-hover:bg-emerald-300/20" />

      <div className="relative">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              {project.category}
            </p>

            <h3
              id={`${project.id}-title`}
              className="mt-4 text-2xl font-black tracking-tight text-white"
            >
              {project.title}
            </h3>

            <p className="mt-2 text-sm font-semibold text-white/45">
              {project.subtitle}
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-bold text-white/45">
            {projectNumber}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-bold text-white/65">
            {project.role}
          </span>

          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-bold text-white/65">
            {project.year}
          </span>
        </div>

        <p className="mt-6 text-base leading-7 text-white/65">
          {project.description}
        </p>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">
            Key points
          </p>

          <ul className="mt-4 grid gap-3">
            {visibleFeatures.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 rounded-2xl border border-white/10 bg-white/4.5 px-4 py-3 text-sm font-medium leading-6 text-white/68"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.9)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-sm font-semibold text-emerald-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}