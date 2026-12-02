export default function HeroSkeleton() {
  return (
    <section className="relative h-[85vh] min-h-[540px] w-full animate-pulse overflow-hidden bg-card">
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
      <div className="absolute bottom-28 left-6 w-full max-w-xl space-y-4 md:bottom-24 md:left-14">
        <div className="h-12 w-3/4 rounded-lg bg-foreground/10" />
        <div className="h-4 w-1/3 rounded bg-foreground/10" />
        <div className="h-4 w-2/3 rounded bg-foreground/10" />
        <div className="h-4 w-full rounded bg-foreground/10" />
        <div className="h-12 w-48 rounded-lg bg-foreground/10" />
      </div>
    </section>
  );
}
