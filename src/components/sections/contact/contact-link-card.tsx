import type { ContactLink } from "./contact.types";

type ContactLinkCardProps = {
  readonly link: ContactLink;
};

export function ContactLinkCard({ link }: ContactLinkCardProps) {
  const isExternalLink = link.href.startsWith("http");

  return (
    <a
      href={link.href}
      target={isExternalLink ? "_blank" : undefined}
      rel={isExternalLink ? "noreferrer" : undefined}
      className="group relative overflow-hidden rounded-4xl border border-white/10 bg-white/4.5 p-6 shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/35 hover:bg-white/6.5"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-300/12 blur-[90px] transition duration-500 group-hover:bg-emerald-300/20" />

      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
          {link.label}
        </p>

        <h3 className="mt-4 text-2xl font-black tracking-tight text-white">
          {link.value}
        </h3>

        <p className="mt-4 text-base leading-7 text-white/65">
          {link.description}
        </p>

        <p className="mt-6 text-sm font-bold text-emerald-300 transition group-hover:translate-x-1">
          Открыть →
        </p>
      </div>
    </a>
  );
}