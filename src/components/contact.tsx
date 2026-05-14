import { Logo } from "./logo";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-bone/10 px-6 py-24 md:px-10 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-1/4 -z-10 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,62,160,0.5), rgba(8,7,10,0) 70%)",
        }}
      />
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-hairline text-bone/50">
            <span className="h-px w-10 bg-bone/30" />
            Bookings — Open for 2026
          </p>
          <h2 className="font-display text-5xl tracking-tight text-balance md:text-7xl">
            Tell us who you are
            <span className="italic text-bone/80"> — </span>
            we&apos;ll bring the lights.
          </h2>
          <p className="mt-6 max-w-xl text-bone/70">
            Editorial, brand, and personal portraits in Brooklyn and on the road.
            Send a note about the project and we&apos;ll come back with a treatment
            and a quote inside two business days.
          </p>
        </div>

        <div className="space-y-6 md:col-span-5">
          <a
            href="mailto:studio@wattling.studio"
            className="block rounded-2xl border border-bone/15 bg-bone/[0.02] p-6 transition hover:border-bone/40"
          >
            <div className="text-xs uppercase tracking-hairline text-bone/50">
              Email
            </div>
            <div className="mt-2 font-display text-2xl">studio@wattling.studio</div>
          </a>
          <a
            href="https://instagram.com/wattlingstudio"
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border border-bone/15 bg-bone/[0.02] p-6 transition hover:border-bone/40"
          >
            <div className="text-xs uppercase tracking-hairline text-bone/50">
              Instagram
            </div>
            <div className="mt-2 font-display text-2xl">@wattlingstudio</div>
          </a>
          <div className="rounded-2xl border border-bone/15 bg-bone/[0.02] p-6">
            <div className="text-xs uppercase tracking-hairline text-bone/50">
              Studio
            </div>
            <div className="mt-2 text-bone/80">
              312 Meserole St, Brooklyn NY
              <br />
              By appointment
            </div>
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-24 flex max-w-7xl flex-col items-start justify-between gap-6 border-t border-bone/10 pt-10 text-xs uppercase tracking-hairline text-bone/50 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <span>© {new Date().getFullYear()} Wattling Studio</span>
        </div>
        <div className="flex gap-6">
          <a href="#work" className="hover:text-bone">
            Work
          </a>
          <a href="#contact" className="hover:text-bone">
            Contact
          </a>
          <span>All images © their respective subjects &amp; the studio.</span>
        </div>
      </footer>
    </section>
  );
}
