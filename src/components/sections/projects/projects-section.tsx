import { FeaturedProjectCard } from "./featured-project-card";
import { ProjectCard } from "./project-card";
import { projects } from "./projects.data";

export function ProjectsSection() {
  const featuredProject = projects.find((project) => project.isFeatured);
  const regularProjects = projects.filter((project) => !project.isFeatured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-6 py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Projects
          </p>

          <h2
            id="projects-title"
            className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-white lg:text-5xl"
          >
            Не просто проекты, а инженерные кейсы
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Каждый проект здесь показывает конкретные решения: архитектуру,
            состояние интерфейса, работу с данными, realtime-логику, адаптив и
            продуктовый подход.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/4.5 px-5 py-4 shadow-xl shadow-black/20 backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
            Approach
          </p>

          <p className="mt-2 max-w-56 text-sm font-medium leading-6 text-white/70">
            From UI to architecture, from idea to working product
          </p>
        </div>
      </div>

      {featuredProject ? (
        <div className="mt-12">
          <FeaturedProjectCard project={featuredProject} />
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {regularProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
