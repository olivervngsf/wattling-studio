export type Portrait = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
  aspect?: "portrait" | "square" | "tall" | "wide";
};

/**
 * Swap path:
 *   1. Drop your files into /public/portfolio/<slug>.jpg
 *   2. Replace the `src` of each entry with `/portfolio/<slug>.jpg`
 *   3. (or) Delete this whole array and import a JSON manifest at build time.
 *
 * The grid renders whatever this array contains. Unsplash links are used now
 * so the layout looks alive while we wait on the real edits.
 */
export const portraits: Portrait[] = [
  {
    id: "crown",
    src: "https://images.unsplash.com/photo-1492288991661-058aa541ff43?auto=format&fit=crop&w=1400&q=80",
    alt: "Subject in red light with floral crown",
    caption: "Crown of Roses — Editorial",
    tag: "Editorial",
    aspect: "tall",
  },
  {
    id: "iridescent",
    src: "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?auto=format&fit=crop&w=1400&q=80",
    alt: "Iridescent foil portrait under magenta light",
    caption: "Iridescent — Personal",
    tag: "Personal",
    aspect: "portrait",
  },
  {
    id: "varsity",
    src: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1400&q=80",
    alt: "Smiling subject in varsity jacket",
    caption: "Varsity — Brand",
    tag: "Brand",
    aspect: "portrait",
  },
  {
    id: "cowboy",
    src: "https://images.unsplash.com/photo-1542178243-bc20204b769f?auto=format&fit=crop&w=1400&q=80",
    alt: "Subject in cowboy hat under warm key light",
    caption: "Drifter — Editorial",
    tag: "Editorial",
    aspect: "portrait",
  },
  {
    id: "noir",
    src: "https://images.unsplash.com/photo-1545912452-8aea7e25a3d3?auto=format&fit=crop&w=1400&q=80",
    alt: "Black and white portrait under a hard window light",
    caption: "Noir — Studio",
    tag: "Studio",
    aspect: "tall",
  },
  {
    id: "fringe",
    src: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=80",
    alt: "Subject with yellow aviators and feather collar",
    caption: "Fringe — Editorial",
    tag: "Editorial",
    aspect: "portrait",
  },
  {
    id: "blue-room",
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=80",
    alt: "Profile portrait in a deep blue wash",
    caption: "Blue Room — Personal",
    tag: "Personal",
    aspect: "square",
  },
  {
    id: "double",
    src: "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1400&q=80",
    alt: "Double-exposure of subject in magenta and violet",
    caption: "Double — Concept",
    tag: "Concept",
    aspect: "portrait",
  },
  {
    id: "sundress",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=80",
    alt: "Subject in white against a sodium yellow wash",
    caption: "Sun Halo — Editorial",
    tag: "Editorial",
    aspect: "tall",
  },
  {
    id: "leather",
    src: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1400&q=80",
    alt: "Black-and-white portrait in a leather jacket",
    caption: "Leather — Studio",
    tag: "Studio",
    aspect: "portrait",
  },
  {
    id: "neon-red",
    src: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1400&q=80",
    alt: "Subject lit by red and teal gels",
    caption: "Neon Cut — Concept",
    tag: "Concept",
    aspect: "portrait",
  },
  {
    id: "green-spark",
    src: "https://images.unsplash.com/photo-1488207984690-d68b16ed1bcc?auto=format&fit=crop&w=1400&q=80",
    alt: "Subject under sharp green rim light",
    caption: "Spark — Personal",
    tag: "Personal",
    aspect: "tall",
  },
];
