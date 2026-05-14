"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { portraits, type Portrait } from "@/lib/portfolio";

const aspectClass: Record<NonNullable<Portrait["aspect"]>, string> = {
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

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % portraits.length)),
    [],
  );
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? null : (i - 1 + portraits.length) % portraits.length,
      ),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, next, prev]);

  const active = openIndex === null ? null : portraits[openIndex];

  return (
    <>
      <ul className="grid auto-rows-[18rem] grid-cols-1 gap-3 md:auto-rows-[22rem] md:grid-cols-12">
        {portraits.map((p, i) => (
          <li
            key={p.id}
            className={`group relative overflow-hidden rounded-2xl bg-bone/[0.03] ${
              spanClass[i % spanClass.length]
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`View ${p.caption ?? p.alt} full size`}
              className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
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
              <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-bone/20 bg-ink/40 px-2.5 py-1 text-[10px] uppercase tracking-hairline text-bone/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3 14 10" />
                  <path d="M3 21l7-7" />
                </svg>
                View
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption ?? active.alt}
          className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-md"
          onClick={close}
        >
          <div className="flex items-center justify-between px-6 py-5 text-xs uppercase tracking-hairline text-bone/70 md:px-10">
            <span>
              {String(openIndex + 1).padStart(2, "0")} / {String(portraits.length).padStart(2, "0")}
              {active.tag && <span className="ml-4 text-bone/50">— {active.tag}</span>}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              aria-label="Close"
              className="rounded-full border border-bone/20 px-3 py-1.5 transition hover:border-bone/60"
            >
              Close ✕
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-bone/20 p-3 text-bone/80 transition hover:border-bone/60 hover:text-bone md:block"
            >
              ←
            </button>

            <div className="relative h-full max-h-[80vh] w-full max-w-5xl">
              <Image
                key={active.id}
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                priority
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-bone/20 p-3 text-bone/80 transition hover:border-bone/60 hover:text-bone md:block"
            >
              →
            </button>
          </div>

          <div
            className="flex items-center justify-between gap-6 px-6 pb-8 text-xs uppercase tracking-hairline text-bone/70 md:px-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-display text-base normal-case tracking-tight text-bone md:text-lg">
              {active.caption}
            </div>
            <div className="flex gap-2 md:hidden">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous"
                className="rounded-full border border-bone/20 px-3 py-1.5 hover:border-bone/60"
              >
                ←
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next"
                className="rounded-full border border-bone/20 px-3 py-1.5 hover:border-bone/60"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
