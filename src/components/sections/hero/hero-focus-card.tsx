import type { HeroFocus } from "./hero.types";

type HeroFocusCardProps = {
  readonly focus: HeroFocus;
};

export function HeroFocusCard({ focus }: HeroFocusCardProps) {
  return (
    <aside className="group relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/4.5 p-5 shadow-2xl shadow-black/40 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-emerald-300/80 to-transparent" />

      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-300/20 blur-[90px] transition duration-500 group-hover:bg-emerald-300/30" />

      <div className="pointer-events-none absolute -bottom-28 left-10 h-56 w-56 rounded-full bg-cyan-300/10 blur-[90px]" />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
            {focus.label}
          </p>

          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
          </div>
        </div>

        <h2 className="mt-5 text-3xl font-black tracking-tight text-white">
          {focus.title}
        </h2>

        <p className="mt-4 text-base leading-7 text-white/65">
          {focus.description}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {focus.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-black/20 px-3 py-4"
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/35">
                {stat.label}
              </p>

              <p className="mt-2 text-sm font-black text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-3xl border border-white/10 bg-black/35 p-4 font-mono text-xs shadow-inner shadow-black/40">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
            <p className="text-white/40">system.log</p>
            <p className="text-emerald-300/80">online</p>
          </div>

          <div className="space-y-2">
            {focus.terminalLines.map((line) => (
              <p key={line} className="text-white/55">
                <span className="text-emerald-300">~/</span> {line}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          {focus.items.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/75"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.9)]" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}