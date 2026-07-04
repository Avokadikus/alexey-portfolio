import { HeroFocusCard } from "./hero-focus-card";
import { heroData } from "./hero.data";
import { SmoothScrollLink } from "@/components/ui/smooth-scroll-link";

export function HeroSection() {
  return (
    <section className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
          {heroData.eyebrow}
        </p>

        <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-white md:text-6xl lg:text-7xl">
          {heroData.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
          {heroData.description}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <SmoothScrollLink
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-emerald-300 px-7 py-4 text-sm font-black text-black transition hover:-translate-y-0.5 hover:bg-emerald-200"
          >
            {heroData.primaryAction.label}
          </SmoothScrollLink>

          <SmoothScrollLink
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/3 px-7 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/6"
          >
            {heroData.secondaryAction.label}
          </SmoothScrollLink>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {heroData.stack.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-sm font-semibold text-white/60"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      <HeroFocusCard focus={heroData.focus} />
    </section>
  );
}
