export function GradientBlobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-aura absolute inset-0" />
      <div className="animate-blob absolute -left-24 top-[-10%] size-[420px] rounded-full bg-primary/25 blur-[110px]" />
      <div
        className="animate-blob absolute right-[-8%] top-[5%] size-[380px] rounded-full bg-accent/35 blur-[120px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="animate-blob absolute bottom-[-15%] left-1/3 size-[440px] rounded-full bg-chart-3/20 blur-[130px]"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}
