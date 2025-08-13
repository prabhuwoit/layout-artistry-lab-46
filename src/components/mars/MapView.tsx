export default function MapView() {
  return (
    <section aria-label="Map View" className="relative h-full w-full">
      <div className="absolute inset-0 rounded-lg border border-dashed border-sidebar-border/80 bg-gradient-to-b from-background/10 to-background/0 transition-shadow hover:shadow-[var(--shadow-glow)]" />
      <div className="relative flex h-full min-h-[340px] items-center justify-center">
        <div className="text-center">
          <div className="text-sm text-muted-foreground">[ An interactive map here ]</div>
          <p className="mt-2 text-xs text-muted-foreground">
            Satellite overlay + detections (green/ red dots, lines)
          </p>
        </div>
      </div>
    </section>
  );
}
