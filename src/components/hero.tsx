import { Logo } from "./logo";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden grain">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[640px] w-[640px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(91,107,255,0.55), rgba(255,62,160,0.35) 55%, rgba(8,7,10,0) 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-180px] right-[-120px] -z-10 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,210,74,0.5), rgba(8,7,10,0) 70%)",
        }}
      />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <Logo size={40} />
          <span className="font-display text-lg tracking-tight">
            Wattling <span className="italic text-bone/70">Studio</span>
          </span>
        </a>
        <div className="hidden items-center gap-10 text-xs uppercase tracking-hairline text-bone/70 md:flex">
          <a href="#work" className="transition hover:text-bone">
            Work
          </a>
          <a href="#process" className="transition hover:text-bone">
            Process
          </a>
          <a href="#contact" className="transition hover:text-bone">
            Contact
          </a>
        </div>
        <a
          href="#contact"
          className="rounded-full border border-bone/15 px-4 py-2 text-xs uppercase tracking-hairline text-bone/80 transition hover:border-bone/40 hover:text-bone"
        >
          Book a session
        </a>
      </nav>

      <div id="top" className="mx-auto max-w-7xl px-6 pb-24 pt-12 md:px-10 md:pb-40 md:pt-20">
        <p className="mb-8 flex items-center gap-3 text-xs uppercase tracking-hairline text-bone/50">
          <span className="h-px w-10 bg-bone/30" />
          Portrait Photography — Est. 2019
        </p>

        <h1 className="max-w-5xl font-display text-[clamp(2.75rem,8vw,7rem)] font-medium leading-[0.95] tracking-tight text-balance">
          Portraits made in
          <span className="italic text-bone/90"> light, </span>
          <span
            className="bg-gradient-to-r from-electric via-magenta to-sodium bg-clip-text text-transparent"
          >
            shadow
          </span>
          , and colour.
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <p className="max-w-xl text-balance text-base text-bone/70 md:col-span-6 md:text-lg">
            Wattling Studio is a portrait practice for performers, founders, and
            people who don&apos;t want to look like everyone else. We light loud,
            shoot patient, and edit with intent.
          </p>
          <div className="flex flex-wrap items-end gap-x-10 gap-y-6 md:col-span-6 md:justify-end">
            <Stat value="180+" label="Portrait sittings" />
            <Stat value="14" label="Cities shot" />
            <Stat value="2019" label="Studio founded" />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition hover:bg-bone/90"
          >
            See the work
            <span aria-hidden className="transition group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full border border-bone/20 px-6 py-3 text-sm text-bone transition hover:border-bone/50"
          >
            Start a project
          </a>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl tracking-tight md:text-4xl">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-hairline text-bone/50">{label}</div>
    </div>
  );
}
