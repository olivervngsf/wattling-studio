import Image from "next/image";
import { portraits } from "@/lib/portfolio";

const aspectClass: Record<NonNullable<typeof portraits[number]["aspect"]>, string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/5]",
  square: "aspect-square",
  wide: "aspect-[5/4]",
};

const spanClass = [
  "md:col-span-4",
  "md:col-span-4 md:row-span-2",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-3 md:row-span-2",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-6 md:row-span-2",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-3",
];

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

        <ul className="grid auto-rows-[18rem] grid-cols-1 gap-3 md:auto-rows-[22rem] md:grid-cols-12">
          {portraits.map((p, i) => (
            <li
              key={p.id}
              className={`group relative overflow-hidden rounded-2xl bg-bone/[0.03] ${
                spanClass[i % spanClass.length]
              }`}
            >
              <div className={`relative h-full w-full ${aspectClass[p.aspect ?? "portrait"]}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0 opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-xs uppercase tracking-hairline text-bone/80">
                <span>{p.caption}</span>
                {p.tag && (
                  <span className="rounded-full border border-bone/20 bg-ink/40 px-2 py-1 backdrop-blur">
                    {p.tag}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-xs uppercase tracking-hairline text-bone/40">
          Placeholders shown. Replace by adding files to{" "}
          <code className="text-bone/70">/public/portfolio</code> and editing{" "}
          <code className="text-bone/70">src/lib/portfolio.ts</code>.
        </p>
      </div>
    </section>
  );
}
