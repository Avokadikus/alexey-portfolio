type SiteBackgroundProps = {
  readonly videoSrc?: string;
  readonly posterSrc?: string;
};

export function SiteBackground({ videoSrc, posterSrc }: SiteBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030405]"
    >
      {videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-35 saturate-150"
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : null}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(16,185,129,0.42),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(34,211,238,0.26),transparent_30%),radial-gradient(circle_at_58%_82%,rgba(99,102,241,0.24),transparent_34%)]" />

      <div className="absolute left-1/2 top--72 h-176 w-176 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[140px]" />

      <div className="absolute -left-40 top-1/4 h-136] w-136 rounded-full bg-cyan-300/15 blur-[130px]" />

      <div className="absolute -right-48 top-24 h-152 w-152 rounded-full bg-emerald-400/16 blur-[140px]" />

      <div className="absolute bottom-64 left-1/2 h-136 w-216 -translate-x-1/2 rounded-full bg-indigo-400/14 blur-[150px]" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-72px_72px] opacity-30" />

      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(16,185,129,0.10)_24%,transparent_42%,rgba(34,211,238,0.08)_62%,transparent_82%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.22)_45%,rgba(0,0,0,0.82)_100%)]" />

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(3,4,5,0.10),rgba(3,4,5,0.55)_62%,#030405_100%)]" />

      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.06]" />
    </div>
  );
}