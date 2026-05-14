import { Gallery } from "./gallery";

export function Portfolio() {
  return (
    <section id="work" className="relative px-6 pb-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-hairline text-bone/50">
              <span className="h-px w-10 bg-bone/30" />
              Selected Work — 2023 / 2025
            </p>
            <h2 className="max-w-2xl font-display text-4xl tracking-tight md:text-6xl">
              A studio that prints
              <span className="italic"> faces</span> like records.
            </h2>
            <p className="mt-4 max-w-xl text-sm text-bone/60">
              Tap any frame to open the full image.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-hairline text-bone/60">
            {["All", "Editorial", "Brand", "Concept", "Studio"].map((tag, i) => (
              <span
                key={tag}
                className={
                  i === 0
                    ? "rounded-full bg-bone px-3 py-1 text-ink"
                    : "rounded-full border border-bone/15 px-3 py-1"
                }
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <Gallery />

        <p className="mt-10 text-xs uppercase tracking-hairline text-bone/40">
          Placeholders shown. Replace by adding files to{" "}
          <code className="text-bone/70">/public/portfolio</code> and editing{" "}
          <code className="text-bone/70">src/lib/portfolio.ts</code>.
        </p>
      </div>
    </section>
  );
}
