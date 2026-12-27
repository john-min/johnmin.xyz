// Single source of truth for the homepage copy.
// TODO: replace any placeholder URLs below when resolved.

export const TODO_URL = "#";

export const hero = {
  name: "John Min",
  tagline:
    "A collection of projects, ideas, and explorations at the intersection of design, technology, and culture.",
  coordinates: "37.7749° N, 122.4194° W",
  place: "SAN FRANCISCO",
};

export type WritingRow = {
  date: string;
  dateISO: string;
  title: string;
  dek: string;
  href: string;
};

export const writing: WritingRow[] = [
  {
    date: "DEC 22, 2026",
    dateISO: "2026-12-22",
    title: "Capital Singularity, Pt II: Great Rewiring",
    dek: "The infrastructure outlives the investment thesis",
    href: "https://johnmin.substack.com/p/capital-singularity-pt-ii-great-rewiring",
  },
  {
    date: "OCT 30, 2026",
    dateISO: "2026-10-30",
    title: "Capital Singularity, Pt I: Machine Economy",
    dek: "We can finance the AI boom. Can we actually build it?",
    href: "https://johnmin.substack.com/p/the-capital-singularity-part-i-one",
  },
  {
    date: "JUL 23, 2026",
    dateISO: "2026-07-23",
    title: "Notes from Nairobi",
    dek: "How Nairobi moves money and builds the show",
    href: "https://johnmin.substack.com/p/notes-from-nairobi",
  },
  {
    date: "MAY 08, 2026",
    dateISO: "2026-05-08",
    title: "Humans browse. Agents execute.",
    dek: "Stripe Sessions 2026: the intention economy turns on. 8 learnings, 1 string quartet",
    href: "https://johnmin.substack.com/p/my-stripe-sessions-2026-debrief",
  },
  {
    date: "NOV 13, 2024",
    dateISO: "2024-11-13",
    title: "From coup to co-op",
    dek: "The humble beginnings of Amul and India's dairy cooperative model",
    href: "https://johnmin.substack.com/p/from-coup-to-co-op",
  },
  {
    date: "SEP 12, 2024",
    dateISO: "2024-09-12",
    title: "Milking the future",
    dek: "Is Nepal ready for a dairy Renaissance?",
    href: "https://johnmin.substack.com/p/nepal-milking-the-future",
  },
];

export const substackUrl = "https://johnmin.substack.com";

export type ProjectRow = {
  date: string;
  dateISO: string;
  title: string;
  description: string;
  href: string;
  srSuffix?: string;
};

export const projects: ProjectRow[] = [
  {
    date: "SEP 02, 2026",
    dateISO: "2026-09-02",
    title: "Crate Dig",
    description:
      "Visual music discovery that maps a DJ's library by sound.",
    href: "https://cratedig.forbiddenfruitsound.com/",
  },
  {
    date: "SEP 01, 2026",
    dateISO: "2026-09-01",
    title: "Life by Design",
    description:
      "An interactive workshop for imagining possible futures and choosing what to try next.",
    href: "https://life-by-design-pearl.vercel.app/",
  },
  {
    date: "AUG 12, 2026",
    dateISO: "2026-08-12",
    title: "Wireframe",
    description:
      "Minimal consumer wallet for sending USDC across Base and Tempo.",
    href: "https://wireframe-stablecoin.vercel.app/sign-in",
    srSuffix: "opens the live prototype; sign-in required",
  },
  {
    date: "JUN 20, 2026",
    dateISO: "2026-06-20",
    title: "StreamEngine",
    description:
      "Stablecoin payout orchestration, treasury operations, and reconciliation for businesses and autonomous agents.",
    href: "https://stream-engine-pi.vercel.app/",
  },
  {
    date: "DEC 29, 2025",
    dateISO: "2025-12-29",
    title: "Synth Matrix",
    description:
      "Synth recommendations based on your favorite electronic artists.",
    href: "https://synth-matrix.vercel.app/",
  },
  {
    date: "JAN 05, 2025",
    dateISO: "2025-01-05",
    title: "Cardiac Beats",
    description: "EKG-inspired drum sequencer and rhythm visualizer.",
    href: "https://cardiac-beats.vercel.app/",
  },
];

export const aboutContent = {
  invitation: "Open to conversations to exchange ideas and collaborate.",
  paragraphs: [
    "I build products and go-to-market systems across fintech, AI, and emerging technology. My work has spanned consumer credit in the U.S., Asia, and Africa, as well as healthcare, media, politics, web3, and social impact.",
    "I studied economics, math, and public policy at Duke, then statistics and machine learning at Columbia. I co-founded Dignifi, an AI-powered platform helping justice-impacted people navigate housing, healthcare, and employment.",
    "By day, I explore emerging technologies powering economic automation—from stablecoin rails to payment and commerce systems built for AI. By night it's house music, tennis, and writing.",
    "If any of this sounds interesting, say hello.",
  ],
  photoCaption: "I'm a serious person.",
  photoAlt:
    "John Min in a tuxedo shirt and bow tie at a party, holding a drink.",
};

export const contactLinks = [
  { label: "Substack", href: "https://johnmin.substack.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/johncmin" },
  { label: "X", href: "https://x.com/heyjohnmin" },
  { label: "GitHub", href: "https://github.com/john-min" },
];

export const navLinks = [
  { label: "WRITING", href: "#writing", id: "writing" as const },
  { label: "PROJECTS", href: "#projects", id: "projects" as const },
  { label: "ABOUT", href: "#about", id: "about" as const },
];

export const footerText = "© 2026 — John Min";
