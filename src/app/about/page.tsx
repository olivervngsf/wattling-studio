import Image from "next/image";
import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "About — Wattling Studio",
  description:
    "Wattling Studio is a Brooklyn portrait practice. Meet the people behind the lights, and read how we make a sitting.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden grain">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/3 -z-10 h-[560px] w-[560px] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(91,107,255,0.55), rgba(255,62,160,0.3) 55%, rgba(8,7,10,0) 75%)",
          }}
        />

        <Nav active="about" />

        <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 md:px-10 md:pb-32 md:pt-20">
          <p className="mb-8 flex items-center gap-3 text-xs uppercase tracking-hairline text-bone/50">
            <span className="h-px w-10 bg-bone/30" />
            About — Wattling Studio
          </p>

          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.98] tracking-tight text-balance">
            We make pictures that
            <span className="italic text-bone/90"> look like the person </span>
            on their best, weirdest day.
          </h1>

          <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1400&q=80"
                  alt="Studio interior with a softbox and a stool"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 text-balance text-bone/75 md:col-span-7 md:text-lg">
              <p>
                Wattling Studio opened in a freight elevator in Bushwick in 2019.
                Six years later we&apos;ve moved up one floor and grown a small,
                opinionated crew, but the work is the same: portraits that don&apos;t
                flatten people into a brand-deck headshot.
              </p>
              <p>
                We work with performers, founders, musicians, athletes, and people
                who came in saying &ldquo;I hate having my photo taken.&rdquo; Our
                shoots are slow on purpose. We light loud, we listen first, and we
                edit with intent — every frame leaves the room because someone in
                the room decided it should.
              </p>
              <p>
                When we&apos;re not in the studio we&apos;re on location: hotel
                suites, theatre dressing rooms, a parking lot in New Jersey at
                3am. The lights come with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
          <h2 className="font-display text-3xl tracking-tight md:col-span-4 md:text-5xl">
            How a sitting<br />
            <span className="italic text-bone/80">actually goes.</span>
          </h2>
          <ol className="space-y-10 md:col-span-8">
            {steps.map((step, i) => (
              <li key={step.title} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-[6rem_1fr]">
                <span className="font-display text-3xl text-bone/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="font-display text-2xl tracking-tight">{step.title}</div>
                  <p className="mt-2 max-w-xl text-bone/70">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-bone/10 px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-10 flex items-center gap-3 text-xs uppercase tracking-hairline text-bone/50">
            <span className="h-px w-10 bg-bone/30" />
            The room — the crew
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {crew.map((c) => (
              <div key={c.name} className="rounded-2xl border border-bone/10 bg-bone/[0.02] p-6">
                <div className="font-display text-2xl tracking-tight">{c.name}</div>
                <div className="mt-1 text-xs uppercase tracking-hairline text-bone/50">
                  {c.role}
                </div>
                <p className="mt-4 text-sm text-bone/70">{c.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}

const steps = [
  {
    title: "We meet, or we don't.",
    body: "A 20-minute call or a coffee. We talk through what the pictures are for, who's going to see them, and what you want to feel when you look back at them in five years.",
  },
  {
    title: "We build a treatment.",
    body: "Mood, palette, lighting plan, wardrobe notes, and a short list of references. Short, opinionated, easy to argue with.",
  },
  {
    title: "We shoot.",
    body: "Sessions run 2–4 hours. Two to four looks. Tea, music you picked, and the rule that you can ask for a break at any time without explaining why.",
  },
  {
    title: "We edit, you choose.",
    body: "A web gallery of 30–60 selects within five business days. You favourite what you love; we finish those to print, screen, and social-crop specs.",
  },
];

const crew = [
  {
    name: "Mara Wattling",
    role: "Founder · Photographer",
    bio: "Trained in cinematography, sidestepped into stills in 2017. Shoots with the lights on and the music loud.",
  },
  {
    name: "Jules Okafor",
    role: "Studio Manager · Producer",
    bio: "Runs the calendar, the call sheets, and the negotiations. The reason your shoot starts on time.",
  },
  {
    name: "Nico Park",
    role: "Retoucher · Colourist",
    bio: "Eight years grading commercials before joining the studio. Holds the line on skin tones and shadow density.",
  },
];
